"use client";

import { useEffect, useMemo, useRef } from "react";
import { useReducedMotion } from "framer-motion";

export interface StripCardItem {
  id: string;
  imageSrc: string;
  title?: string;
}

export interface PerspectiveShowcaseStripProps {
  cards: StripCardItem[];
}

const FRAGMENT_SHADER = `
precision highp float;
uniform vec2 uRes;
uniform float uCy;
uniform float uSh;
uniform float uCw;
uniform float uGap;
uniform float uFlat;
uniform float uOff;
uniform float uN;
uniform vec2 uGrid;
uniform sampler2D uTex;

const float STRETCH = 2.2;
const float FLARE = 0.55;
const float BLUR = 0.22;

vec4 card(float s, float v) {
  float pitch = uCw + uGap;
  float p = s - uOff;
  float idx = floor(p / pitch);
  float local = p - idx * pitch;
  if (local > uCw || v < 0.0 || v > 1.0) return vec4(0.0);
  float i = mod(idx, uN);
  float col = mod(i, uGrid.x);
  float row = floor(i / uGrid.x);
  vec2 uv = vec2((col + local / uCw) / uGrid.x, (row + v) / uGrid.y);
  return vec4(texture2D(uTex, uv).rgb, 1.0);
}

void main() {
  vec2 fc = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y);
  float hw = uRes.x * 0.5;
  float dx = fc.x - hw;
  float side = sign(dx);
  float wd = max(hw - uFlat, 1.0);
  float e = max(abs(dx) - uFlat, 0.0);
  float t = clamp(e / wd, 0.0, 1.0);

  float sa = sqrt(STRETCH);
  float s = hw + side * (min(abs(dx), uFlat) + wd / sa * atan(sa * e / wd));

  float sy = 1.0 + FLARE * t * t;
  float v = (fc.y - uCy) / (uSh * sy) + 0.5;

  vec4 acc;
  if (t <= 0.0) {
    acc = card(s, v);
  } else {
    float bl = BLUR * uCw * pow(t, 1.4);
    acc = vec4(0.0);
    float wsum = 0.0;
    for (int k = -4; k <= 4; k++) {
      float fk = float(k);
      float w = 1.0 - abs(fk) / 5.0;
      acc += card(s + fk * bl * 0.25, v) * w;
      wsum += w;
    }
    acc /= wsum;
    float f = 0.002 + 0.07 * t;
    acc *= smoothstep(0.0, f, v) * smoothstep(1.0, 1.0 - f, v);
  }

  float a = acc.a * (1.0 - smoothstep(0.45, 1.0, t));
  gl_FragColor = vec4(acc.rgb * a, a);
}
`;

const VERTEX_SHADER = `
attribute vec2 p;
void main() {
  gl_Position = vec4(p, 0.0, 1.0);
}
`;

const cellForWidth = (cw: number, dpr: number) =>
  Math.min(960, Math.max(320, 16 * Math.ceil((cw * dpr) / 16)));

async function buildAtlasCanvas(
  cards: StripCardItem[],
  cellW: number,
  maxTex: number
) {
  const loaded = await Promise.all(
    cards.map(
      (c) =>
        new Promise<HTMLImageElement | null>((resolve) => {
          const img = new Image();
          img.decoding = "async";
          img.onload = () => resolve(img);
          img.onerror = () => resolve(null);
          img.src = c.imageSrc;
        })
    )
  );

  const cellH = Math.round(0.75 * cellW);
  const cols = Math.max(1, Math.min(4, Math.floor(maxTex / cellW)));
  const rows = Math.ceil(cards.length / cols);
  const atlas = document.createElement("canvas");
  atlas.width = cols * cellW;
  atlas.height = rows * cellH;
  const ctx = atlas.getContext("2d");

  if (ctx) {
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    loaded.forEach((img, idx) => {
      const gx = (idx % cols) * cellW;
      const gy = Math.floor(idx / cols) * cellH;
      ctx.save();
      ctx.beginPath();
      ctx.rect(gx, gy, cellW, cellH);
      ctx.clip();
      ctx.fillStyle = "#e9ebe8";
      ctx.fillRect(gx, gy, cellW, cellH);
      if (img && img.naturalWidth > 0) {
        const scale = Math.max(
          cellW / img.naturalWidth,
          cellH / img.naturalHeight
        );
        const dw = img.naturalWidth * scale;
        const dh = img.naturalHeight * scale;
        ctx.drawImage(
          img,
          gx + (cellW - dw) / 2,
          gy + (cellH - dh) / 2,
          dw,
          dh
        );
      }
      ctx.restore();
    });
  }

  return { canvas: atlas, cols, rows, cell: cellW };
}

interface StripGLController {
  resize: (
    w: number,
    h: number,
    cw: number,
    sh: number,
    gap: number,
    flatCount: number
  ) => void;
  render: (offset: number) => void;
  destroy: () => void;
}

async function createStripGL(
  canvas: HTMLCanvasElement,
  cards: StripCardItem[],
  initialCw: number,
  onTextureUpdated: () => void
): Promise<StripGLController | null> {
  const gl = canvas.getContext("webgl", {
    premultipliedAlpha: true,
    alpha: true,
    antialias: false,
  });
  if (!gl) return null;

  const compile = (type: number, src: string) => {
    const sh = gl.createShader(type);
    if (!sh) return null;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      gl.deleteShader(sh);
      return null;
    }
    return sh;
  };

  const vs = compile(gl.VERTEX_SHADER, VERTEX_SHADER);
  const fs = compile(gl.FRAGMENT_SHADER, FRAGMENT_SHADER);
  const program = gl.createProgram();
  if (!vs || !fs || !program) return null;

  gl.attachShader(program, vs);
  gl.attachShader(program, fs);
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

  gl.useProgram(program);
  const buffer = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
  gl.bufferData(
    gl.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    gl.STATIC_DRAW
  );

  const posLoc = gl.getAttribLocation(program, "p");
  gl.enableVertexAttribArray(posLoc);
  gl.vertexAttribPointer(posLoc, 2, gl.FLOAT, false, 0, 0);

  const maxTex = gl.getParameter(gl.MAX_TEXTURE_SIZE) || 4096;
  const initDpr = Math.min(window.devicePixelRatio || 1, 2);
  const atlasData = await buildAtlasCanvas(
    cards,
    cellForWidth(initialCw, initDpr),
    maxTex
  );

  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, 0);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);

  const uniforms = {
    res: gl.getUniformLocation(program, "uRes"),
    cy: gl.getUniformLocation(program, "uCy"),
    sh: gl.getUniformLocation(program, "uSh"),
    cw: gl.getUniformLocation(program, "uCw"),
    gap: gl.getUniformLocation(program, "uGap"),
    flat: gl.getUniformLocation(program, "uFlat"),
    off: gl.getUniformLocation(program, "uOff"),
    n: gl.getUniformLocation(program, "uN"),
    grid: gl.getUniformLocation(program, "uGrid"),
  };

  gl.uniform1f(uniforms.n, cards.length);

  let currentCell = 0;
  let desiredCell = 0;
  let rebuilding = false;
  let destroyed = false;
  let curDpr = 1;

  const upload = (data: Awaited<ReturnType<typeof buildAtlasCanvas>>) => {
    gl.bindTexture(gl.TEXTURE_2D, tex);
    gl.texImage2D(
      gl.TEXTURE_2D,
      0,
      gl.RGB,
      gl.RGB,
      gl.UNSIGNED_BYTE,
      data.canvas
    );
    gl.uniform2f(uniforms.grid, data.cols, data.rows);
    currentCell = data.cell;
  };

  upload(atlasData);

  const queueRebuild = (targetCell: number) => {
    desiredCell = targetCell;
    if (
      rebuilding ||
      destroyed ||
      (targetCell <= 1.15 * currentCell && targetCell >= 0.75 * currentCell)
    ) {
      return;
    }
    rebuilding = true;
    buildAtlasCanvas(cards, targetCell, maxTex)
      .then((nextData) => {
        if (!destroyed) {
          upload(nextData);
          onTextureUpdated();
        }
      })
      .catch(() => {})
      .finally(() => {
        rebuilding = false;
        if (!destroyed && desiredCell !== targetCell) {
          queueRebuild(desiredCell);
        }
      });
  };

  return {
    resize(w, h, cw, sh, gap, flatCount) {
      curDpr = Math.min(window.devicePixelRatio || 1, 2);
      queueRebuild(cellForWidth(cw, curDpr));
      canvas.width = Math.round(w * curDpr);
      canvas.height = Math.round(h * curDpr);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.uniform2f(uniforms.res, canvas.width, canvas.height);
      gl.uniform1f(uniforms.cy, canvas.height * 0.5);
      gl.uniform1f(uniforms.sh, sh * curDpr);
      gl.uniform1f(uniforms.cw, cw * curDpr);
      gl.uniform1f(uniforms.gap, gap * curDpr);
      gl.uniform1f(
        uniforms.flat,
        ((flatCount / 2) * cw + Math.ceil(flatCount / 2) * gap) * curDpr
      );
    },
    render(offset) {
      gl.uniform1f(uniforms.off, offset * curDpr);
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    },
    destroy() {
      destroyed = true;
      gl.deleteTexture(tex);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      gl.deleteShader(vs);
      gl.deleteShader(fs);
      gl.getExtension("WEBGL_lose_context")?.loseContext();
    },
  };
}

export function PerspectiveShowcaseStrip({
  cards,
}: PerspectiveShowcaseStripProps) {
  const stripRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const prefersReduced = useReducedMotion() ?? false;

  const doubled = useMemo(() => [...cards, ...cards], [cards]);

  useEffect(() => {
    const strip = stripRef.current;
    const track = trackRef.current;
    if (!strip || !track || cards.length === 0) return;

    let glCanvas: HTMLCanvasElement | null = null;
    let glCtrl: StripGLController | null = null;
    let waapiAnim: Animation | null = null;
    let disposed = false;

    const tiles = Array.from(track.children) as HTMLElement[];
    const gap = 12;
    let pitch = 0;
    let loopW = 0;
    let cw = 0;
    let sh = 0;
    let offset = 0;
    let flatHalf = 0;
    let flatCount = 3;
    let mobile = false;
    let rafId = 0;
    let lastTs = 0;
    let scrollBoost = 0;
    let targetBoost = 0;
    let lastScrollY = window.scrollY;
    let lastScrollTime = performance.now();
    let boostTimer = 0;

    const isLowSpec = () => {
      const nav = navigator as Navigator & {
        deviceMemory?: number;
        connection?: { saveData?: boolean };
      };
      return (
        prefersReduced ||
        (navigator.hardwareConcurrency ?? 8) <= 2 ||
        (nav.deviceMemory ?? 8) <= 2 ||
        Boolean(nav.connection?.saveData)
      );
    };

    const drawFrame = () => {
      if (glCtrl) {
        glCtrl.render(offset);
        return;
      }
      track.style.transform = `translate3d(${offset.toFixed(2)}px, 0, 0)`;
      if (prefersReduced) return;

      const halfW = strip.clientWidth / 2;
      const sideSpan = Math.max(1, halfW - flatHalf);
      tiles.forEach((tile, idx) => {
        const x = offset + idx * pitch;
        const cx = x + cw / 2;
        if (x + cw < -cw || x > strip.clientWidth + cw) return;
        const isLeft = cx < halfW;
        const c = Math.min(
          1,
          Math.max(0, (Math.abs(cx - halfW) - flatHalf) / sideSpan)
        );
        tile.style.transformOrigin = isLeft ? "100% 50%" : "0% 50%";
        tile.style.transform = c
          ? `rotateY(${(isLeft ? 50 : -50) * c}deg) scale(${(
              1 +
              0.3 * c
            ).toFixed(3)}, ${(1 + 0.25 * c).toFixed(3)})`
          : "";
      });
    };

    const measure = () => {
      const w = strip.clientWidth || 1200;
      mobile = w < 768;
      const cols = mobile ? 2 : 4;
      cw = (w - cols * gap) / cols;
      sh = Math.min(0.75 * cw, 340);
      flatCount = mobile ? 1 : 3;
      flatHalf = (flatCount / 2) * cw + gap * Math.ceil(flatCount / 2);

      strip.style.setProperty("--cw", `${cw.toFixed(2)}px`);
      strip.style.setProperty(
        "--side",
        `${Math.max(0, w / 2 - flatHalf).toFixed(2)}px`
      );

      const prevPitch = pitch;
      pitch = cw + gap;
      loopW = pitch * cards.length;
      offset = prevPitch ? (offset / prevPitch) * pitch : -cw / 2;

      if (glCtrl && glCanvas) {
        glCtrl.resize(w, glCanvas.clientHeight, cw, sh, gap, flatCount);
      }

      drawFrame();

      if (mobile && !prefersReduced && !glCtrl) {
        const curTime = Number(waapiAnim?.currentTime ?? 0) || 0;
        const wasPaused = waapiAnim?.playState === "paused";
        waapiAnim?.cancel();
        waapiAnim = track.animate(
          [
            { transform: `translate3d(${offset.toFixed(2)}px, 0, 0)` },
            {
              transform: `translate3d(${(offset - loopW).toFixed(2)}px, 0, 0)`,
            },
          ],
          {
            duration: 6.5 * cards.length * 1000,
            iterations: Infinity,
            easing: "linear",
          }
        );
        waapiAnim.currentTime = curTime;
        if (wasPaused) waapiAnim.pause();
      } else if (waapiAnim) {
        waapiAnim.cancel();
        waapiAnim = null;
      }
    };

    measure();
    let measureRaf = 0;
    const ro = new ResizeObserver(() => {
      if (!measureRaf) {
        measureRaf = window.requestAnimationFrame(() => {
          measureRaf = 0;
          measure();
        });
      }
    });
    ro.observe(strip);

    // Mount WebGL shader layer on desktop/non-reduced devices
    const glObserver = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        glObserver.disconnect();
        if (mobile || isLowSpec()) return;

        const canvas = (glCanvas = document.createElement("canvas"));
        canvas.className = "ct-gl";
        strip.prepend(canvas);

        canvas.addEventListener("webglcontextlost", () => {
          glCtrl = null;
          strip.removeAttribute("data-gl");
          drawFrame();
        });

        createStripGL(canvas, cards, cw, drawFrame)
          .then((ctrl) => {
            if (disposed || !ctrl) {
              ctrl?.destroy();
              canvas.remove();
              return;
            }
            glCtrl = ctrl;
            tiles.forEach((tile) => {
              tile.style.transform = "";
            });
            strip.setAttribute("data-gl", "");
            measure();
          })
          .catch(() => {
            canvas.remove();
          });
      },
      { rootMargin: "600px 0px" }
    );
    glObserver.observe(strip);

    if (prefersReduced) {
      return () => {
        disposed = true;
        if (measureRaf) window.cancelAnimationFrame(measureRaf);
        ro.disconnect();
        glObserver.disconnect();
        glCtrl?.destroy();
        glCanvas?.remove();
      };
    }

    const onScroll = () => {
      const now = performance.now();
      const dt = Math.max(16, now - lastScrollTime);
      const speed = Math.abs(window.scrollY - lastScrollY) / dt;
      lastScrollY = window.scrollY;
      lastScrollTime = now;
      targetBoost = Math.min(0.35, 0.25 * speed);
      window.clearTimeout(boostTimer);
      boostTimer = window.setTimeout(() => {
        targetBoost = 0;
      }, 150);
    };

    const tick = (now: number) => {
      const dt = lastTs ? Math.min(0.1, (now - lastTs) / 1000) : 0;
      lastTs = now;
      scrollBoost += (targetBoost - scrollBoost) * (1 - Math.exp(-dt / 0.35));

      if (!mobile || glCtrl) {
        offset -= (pitch / 6.5) * (1 + scrollBoost) * dt;
        if (offset <= -loopW) offset += loopW;
        drawFrame();
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const visObserver = new IntersectionObserver(([entry]) => {
      const visible = Boolean(entry?.isIntersecting);
      if (mobile && !glCtrl) {
        if (visible) waapiAnim?.play();
        else waapiAnim?.pause();
        return;
      }
      window.cancelAnimationFrame(rafId);
      lastTs = 0;
      if (visible) {
        rafId = window.requestAnimationFrame(tick);
      }
    });
    visObserver.observe(strip);

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      disposed = true;
      if (measureRaf) window.cancelAnimationFrame(measureRaf);
      ro.disconnect();
      glObserver.disconnect();
      visObserver.disconnect();
      window.cancelAnimationFrame(rafId);
      window.clearTimeout(boostTimer);
      window.removeEventListener("scroll", onScroll);
      waapiAnim?.cancel();
      glCtrl?.destroy();
      glCanvas?.remove();
    };
  }, [cards, prefersReduced]);

  return (
    <div className="bc-strip">
      <div ref={stripRef} className="ct-strip" aria-hidden="true">
        <div className="ct-viewport">
          <div ref={trackRef} className="ct-track">
            {doubled.map((card, idx) => (
              <div key={`${card.id}-${idx}`} className="ct-tile">
                <img
                  src={card.imageSrc}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="ct-img"
                />
              </div>
            ))}
          </div>
        </div>
        <span className="ct-edge ct-edge-l" />
        <span className="ct-edge ct-edge-r" />
      </div>
    </div>
  );
}
