"use client";

import { useEffect, useRef } from "react";

export interface ParticleFooterTextProps {
  text: string;
  label?: string;
}

const COLOR_STOPS: Array<[number, [number, number, number]]> = [
  [0, [249, 249, 249]],
  [0.22, [194, 89, 20]],
  [0.6, [234, 138, 35]],
  [1, [245, 158, 45]],
];

const DOT_PALETTE = Array.from({ length: 17 }, (_, idx) => {
  const t = idx / 16;
  for (let s = 1; s < COLOR_STOPS.length; s += 1) {
    const [n, c1] = COLOR_STOPS[s];
    const [a, c0] = COLOR_STOPS[s - 1];
    if (t <= n) {
      const k = (t - a) / (n - a);
      const rgb = c0.map((ch, i) => Math.round(ch + (c1[i] - ch) * k));
      return `rgb(${rgb.join(",")})`;
    }
  }
  return "rgb(245, 158, 45)";
});

export function ParticleFooterText({
  text,
  label = "Scorpio Technologies",
}: ParticleFooterTextProps) {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const container = wrapRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    let stopped = false;
    let cleanup: (() => void) | undefined;

    const ioInit = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        ioInit.disconnect();
        if (stopped) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const footerEl = container.closest("footer") ?? container;
        const reduced = window.matchMedia(
          "(prefers-reduced-motion: reduce)"
        ).matches;

        const restCanvas = document.createElement("canvas");
        const restCtx = restCanvas.getContext("2d");
        if (!restCtx) return;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let step = 7;
        let radius = 3.15;
        let ox = new Float32Array(0);
        let oy = new Float32Array(0);
        let dx = new Float32Array(0);
        let dy = new Float32Array(0);
        let vx = new Float32Array(0);
        let vy = new Float32Array(0);
        let count = 0;
        let rafId = 0;
        let running = false;
        let visible = true;

        const ptr = { x: 0, y: 0, vx: 0, vy: 0, t: 0, active: false };
        const fontStr = (px: number) =>
          `700 ${px}px "Geist", "Heebo", "Inter", sans-serif`;

        const renderLoop = () => {
          rafId = 0;
          if (stopped || !visible) {
            running = false;
            return;
          }

          const speed = Math.hypot(ptr.vx, ptr.vy);
          const moved: number[] = [];
          const buckets = new Uint8Array(count);

          for (let i = 0; i < count; i += 1) {
            let fx = 0;
            let fy = 0;

            if (ptr.active) {
              const rx = ox[i] + dx[i] - ptr.x;
              const ry = oy[i] + dy[i] - ptr.y;
              const distSq = rx * rx + ry * ry;
              if (distSq < 19600 && distSq > 0.01) {
                const dist = Math.sqrt(distSq);
                const falloff = 1 - dist / 140;
                const w = falloff * falloff;
                const force = w * (1.6 + 0.22 * Math.min(speed, 40));
                const nx = rx / dist;
                const ny = ry / dist;
                const curl = ptr.vx * ny - ptr.vy * nx > 0 ? 0.35 : -0.35;
                fx += nx * force - ny * force * curl + ptr.vx * w * 0.12;
                fy += ny * force + nx * force * curl + ptr.vy * w * 0.12;
              }
            }

            let nvx = (vx[i] + fx - 0.07 * dx[i]) * 0.78;
            let nvy = (vy[i] + fy - 0.07 * dy[i]) * 0.78;
            let ndx = dx[i] + nvx;
            let ndy = dy[i] + nvy;

            if (
              Math.abs(ndx) < 0.05 &&
              Math.abs(ndy) < 0.05 &&
              Math.abs(nvx) < 0.05 &&
              Math.abs(nvy) < 0.05
            ) {
              ndx = 0;
              ndy = 0;
              nvx = 0;
              nvy = 0;
            }

            vx[i] = nvx;
            vy[i] = nvy;
            dx[i] = ndx;
            dy[i] = ndy;

            if (ndx || ndy) {
              moved.push(i);
              buckets[i] = Math.max(
                1,
                Math.min(16, Math.round((Math.hypot(ndx, ndy) / 36) * 16))
              );
            }
          }

          ptr.vx *= 0.85;
          ptr.vy *= 0.85;

          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(restCanvas, 0, 0);
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          const halfStep = step / 2;
          for (const i of moved) {
            ctx.clearRect(ox[i] - halfStep, oy[i] - halfStep, step, step);
          }

          for (let c = 1; c <= 16; c += 1) {
            ctx.beginPath();
            let hasPath = false;
            for (const i of moved) {
              if (buckets[i] !== c) continue;
              const px = ox[i] + dx[i];
              const py = oy[i] + dy[i];
              ctx.moveTo(px + radius, py);
              ctx.arc(px, py, radius, 0, Math.PI * 2);
              hasPath = true;
            }
            if (hasPath) {
              ctx.fillStyle = DOT_PALETTE[c];
              ctx.fill();
            }
          }

          if (moved.length > 0 || ptr.active) {
            rafId = window.requestAnimationFrame(renderLoop);
          } else {
            running = false;
          }
        };

        const pokePointer = (cx: number, cy: number) => {
          const rect = canvas.getBoundingClientRect();
          const x = cx - rect.left;
          const y = cy - rect.top;
          const now = performance.now();
          if (ptr.active) {
            const scale = 16.7 / Math.max(8, now - ptr.t);
            ptr.vx = 0.5 * ptr.vx + (x - ptr.x) * scale * 0.5;
            ptr.vy = 0.5 * ptr.vy + (y - ptr.y) * scale * 0.5;
          }
          ptr.x = x;
          ptr.y = y;
          ptr.t = now;
          ptr.active = true;
          if (!running && visible && !stopped && !document.hidden) {
            running = true;
            rafId = window.requestAnimationFrame(renderLoop);
          }
        };

        const releasePointer = () => {
          ptr.active = false;
          ptr.vx = 0;
          ptr.vy = 0;
        };

        const onPointerMove = (e: PointerEvent) => {
          if (e.pointerType !== "touch") pokePointer(e.clientX, e.clientY);
        };
        const onTouchMove = (e: TouchEvent) => {
          const touch = e.touches[0];
          if (touch) pokePointer(touch.clientX, touch.clientY);
        };

        let lastSizeKey = "";
        let resizeTimer = 0;

        const rebuild = () => {
          const w = container.clientWidth;
          if (!w) return;
          const sizeKey = `${w}x${container.clientHeight}`;
          if (sizeKey === lastSizeKey) return;
          lastSizeKey = sizeKey;

          width = w;
          dpr = Math.min(1.5, window.devicePixelRatio || 1);
          step = w < 640 ? 5 : 7;
          radius = 0.45 * step;

          const probeCtx = document.createElement("canvas").getContext("2d");
          if (!probeCtx) return;
          probeCtx.font = fontStr(100);
          const m = probeCtx.measureText(text);
          const textW = m.actualBoundingBoxLeft + m.actualBoundingBoxRight;
          const textH =
            m.actualBoundingBoxAscent + Math.max(0, m.actualBoundingBoxDescent);
          if (!textW || !textH) return;

          const padX = w < 640 ? 20 : 12;
          const ratio = Math.max(0.5, (w - padX) / textW);
          if (w < 640) {
            container.style.minHeight = `${Math.ceil(ratio * textH + 12)}px`;
          } else {
            container.style.minHeight = "";
          }

          height = container.clientHeight;
          if (height < 20) return;

          const scale = Math.min(ratio, (height - 12) / textH);
          const descent = Math.max(0, m.actualBoundingBoxDescent * scale);

          const off = document.createElement("canvas");
          off.width = width;
          off.height = height;
          const octx = off.getContext("2d", { willReadFrequently: true });
          if (!octx) return;

          octx.font = fontStr(100 * scale);
          octx.textBaseline = "alphabetic";
          octx.fillStyle = "#000000";
          octx.fillText(
            text,
            (width - textW * scale) / 2 + m.actualBoundingBoxLeft * scale,
            height - descent
          );

          const data = octx.getImageData(0, 0, width, height).data;
          const xs: number[] = [];
          const ys: number[] = [];
          const cols = Math.floor(width / step);
          const startX = (width - cols * step) / 2 + step / 2;

          for (let py = height - step / 2; py > 0; py -= step) {
            for (let c = 0; c < cols; c += 1) {
              const px = startX + c * step;
              const alpha = data[(Math.floor(py) * width + Math.floor(px)) * 4 + 3];
              if (alpha > 110) {
                xs.push(px);
                ys.push(py);
              }
            }
          }

          count = xs.length;
          ox = Float32Array.from(xs);
          oy = Float32Array.from(ys);
          dx = new Float32Array(count);
          dy = new Float32Array(count);
          vx = new Float32Array(count);
          vy = new Float32Array(count);

          [canvas, restCanvas].forEach((c) => {
            c.width = Math.round(width * dpr);
            c.height = Math.round(height * dpr);
          });
          canvas.style.width = `${width}px`;
          canvas.style.height = `${height}px`;

          restCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
          restCtx.fillStyle = DOT_PALETTE[0];
          restCtx.beginPath();
          for (let i = 0; i < count; i += 1) {
            restCtx.moveTo(ox[i] + radius, oy[i]);
            restCtx.arc(ox[i], oy[i], radius, 0, Math.PI * 2);
          }
          restCtx.fill();

          ctx.setTransform(1, 0, 0, 1, 0, 0);
          ctx.clearRect(0, 0, canvas.width, canvas.height);
          ctx.drawImage(restCanvas, 0, 0);
        };

        const ro = new ResizeObserver(() => {
          window.clearTimeout(resizeTimer);
          resizeTimer = window.setTimeout(
            rebuild,
            lastSizeKey ? 150 : 0
          );
        });
        ro.observe(container);

        document.fonts?.load(fontStr(100), text).then(() => {
          if (!stopped) {
            lastSizeKey = "";
            rebuild();
          }
        });

        const visObs = new IntersectionObserver(([e]) => {
          visible = Boolean(e?.isIntersecting);
          if (!visible) releasePointer();
        });

        if (!reduced) {
          visObs.observe(canvas);
          footerEl.addEventListener("pointermove", onPointerMove);
          footerEl.addEventListener("pointerleave", releasePointer);
          footerEl.addEventListener("touchstart", onTouchMove, { passive: true });
          footerEl.addEventListener("touchmove", onTouchMove, { passive: true });
          footerEl.addEventListener("touchend", releasePointer, { passive: true });
          footerEl.addEventListener("touchcancel", releasePointer, { passive: true });
        }

        cleanup = () => {
          window.cancelAnimationFrame(rafId);
          window.clearTimeout(resizeTimer);
          ro.disconnect();
          visObs.disconnect();
          footerEl.removeEventListener("pointermove", onPointerMove);
          footerEl.removeEventListener("pointerleave", releasePointer);
          footerEl.removeEventListener("touchstart", onTouchMove);
          footerEl.removeEventListener("touchmove", onTouchMove);
          footerEl.removeEventListener("touchend", releasePointer);
          footerEl.removeEventListener("touchcancel", releasePointer);
        };
      },
      { rootMargin: "100% 0px" }
    );

    ioInit.observe(container);

    return () => {
      stopped = true;
      ioInit.disconnect();
      cleanup?.();
    };
  }, [text]);

  return (
    <div ref={wrapRef} className="ft-word">
      <canvas ref={canvasRef} aria-hidden="true" className="ft-word-canvas" />
      <span className="visually-hidden">{label}</span>
    </div>
  );
}
