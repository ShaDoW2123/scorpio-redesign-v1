"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { Pause, Play } from "lucide-react";

export interface ConcaveCarouselProps {
  images: string[];
  altLabels?: string[];
  heightClassName?: string;
  curvature?: number;
  blurStrength?: number;
  speed?: number;
  backgroundColor?: string;
}

const VERTEX_SHADER = `
uniform float uCurvature;
uniform float uHalfWidth;
varying vec2 vUv;
varying float vScreenX;

void main() {
  vUv = uv;
  vec3 pos = position;
  float nx = pos.x / uHalfWidth;
  vScreenX = nx;
  pos.z += pow(abs(nx), 2.35) * uCurvature;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
}
`;

const FRAGMENT_SHADER = `
uniform sampler2D uTexture;
uniform float uOffset;
uniform float uUvScale;
uniform float uBlurStrength;
uniform vec3 uBgColor;
varying vec2 vUv;
varying float vScreenX;

void main() {
  float absX = abs(vScreenX);
  vec2 baseUv = vec2(fract(vUv.x * uUvScale + uOffset), vUv.y);
  float blurMask = smoothstep(0.58, 0.98, absX);
  float spread = blurMask * uBlurStrength * 0.011;

  vec4 col = vec4(0.0);
  if (spread > 0.0001) {
    col += texture2D(uTexture, vec2(fract(baseUv.x - 4.0 * spread), baseUv.y)) * 0.05;
    col += texture2D(uTexture, vec2(fract(baseUv.x - 3.0 * spread), baseUv.y)) * 0.09;
    col += texture2D(uTexture, vec2(fract(baseUv.x - 2.0 * spread), baseUv.y)) * 0.12;
    col += texture2D(uTexture, vec2(fract(baseUv.x - 1.0 * spread), baseUv.y)) * 0.15;
    col += texture2D(uTexture, baseUv) * 0.18;
    col += texture2D(uTexture, vec2(fract(baseUv.x + 1.0 * spread), baseUv.y)) * 0.15;
    col += texture2D(uTexture, vec2(fract(baseUv.x + 2.0 * spread), baseUv.y)) * 0.12;
    col += texture2D(uTexture, vec2(fract(baseUv.x + 3.0 * spread), baseUv.y)) * 0.09;
    col += texture2D(uTexture, vec2(fract(baseUv.x + 4.0 * spread), baseUv.y)) * 0.05;
  } else {
    col = texture2D(uTexture, baseUv);
  }

  float edgeFade = smoothstep(0.74, 0.995, absX);
  gl_FragColor = vec4(mix(col.rgb, uBgColor, edgeFade), 1.0);
}
`;

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

export function ConcaveCylinderCarousel({
  images,
  altLabels = [],
  heightClassName = "",
  curvature = 1.55,
  blurStrength = 1.0,
  speed = 0.028,
  backgroundColor = "#f7f8f7",
}: ConcaveCarouselProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [userPaused, setUserPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [webglFailed, setWebglFailed] = useState(false);

  const slots = useMemo(() => {
    if (images.length === 0) return [];
    const targetLen = Math.max(6, images.length);
    return Array.from({ length: targetLen }, (_, idx) => images[idx % images.length]);
  }, [images]);

  const interactiveState = useRef({
    paused: false,
    reduced: false,
    hovered: false,
    dragging: false,
    lastX: 0,
    offset: 0,
    velocity: 0,
    inView: true,
  });

  useEffect(() => {
    interactiveState.current.paused = userPaused;
  }, [userPaused]);

  useEffect(() => {
    const isReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    interactiveState.current.reduced = isReduced;
    setReducedMotion(isReduced);
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || slots.length === 0) return;

    let disposed = false;
    let rafId = 0;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: false,
        powerPreference: "high-performance",
      });
    } catch {
      setWebglFailed(true);
      return;
    }

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setClearColor(new THREE.Color(backgroundColor), 1);
    renderer.domElement.className = "motion-cylinder-canvas";
    container.appendChild(renderer.domElement);

    const width = container.clientWidth || 1200;
    const height = container.clientHeight || 420;
    renderer.setSize(width, height, false);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.z = 5.2;

    // Build panoramic 4096x512 strip texture canvas
    const STRIP_W = 4096;
    const STRIP_H = 512;
    const GAP_PX = 26;
    const stripCanvas = document.createElement("canvas");
    stripCanvas.width = STRIP_W;
    stripCanvas.height = STRIP_H;
    const ctx = stripCanvas.getContext("2d");

    const tileW = (STRIP_W - GAP_PX * slots.length) / slots.length;
    const tileH = STRIP_H - 20;
    const tileY = 10;

    const paintPlaceholder = () => {
      if (!ctx) return;
      ctx.fillStyle = backgroundColor;
      ctx.fillRect(0, 0, STRIP_W, STRIP_H);
      slots.forEach((_, idx) => {
        const x = idx * (tileW + GAP_PX);
        ctx.save();
        drawRoundedRect(ctx, x, tileY, tileW, tileH, 22);
        const grad = ctx.createLinearGradient(x, tileY, x, tileY + tileH);
        grad.addColorStop(0, "#1d1e1d");
        grad.addColorStop(1, "#3b0a0e");
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.restore();
      });
    };
    paintPlaceholder();

    const texture = new THREE.CanvasTexture(stripCanvas);
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.ClampToEdgeWrapping;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
    texture.generateMipmaps = false;

    const paintImageTile = (img: HTMLImageElement, idx: number) => {
      if (disposed || !ctx) return;
      const x = idx * (tileW + GAP_PX);
      ctx.save();
      drawRoundedRect(ctx, x, tileY, tileW, tileH, 22);
      ctx.clip();

      const imgAspect = img.naturalWidth / Math.max(1, img.naturalHeight);
      const boxAspect = tileW / tileH;
      let sx = 0;
      const sy = 0;
      let sw = img.naturalWidth;
      let sh = img.naturalHeight;
      if (imgAspect > boxAspect) {
        sw = img.naturalHeight * boxAspect;
        sx = (img.naturalWidth - sw) * 0.5;
      } else {
        sh = img.naturalWidth / boxAspect;
      }
      ctx.drawImage(img, sx, sy, sw, sh, x, tileY, tileW, tileH);

      ctx.strokeStyle = "#d9dcd8";
      ctx.lineWidth = 3;
      drawRoundedRect(ctx, x, tileY, tileW, tileH, 22);
      ctx.stroke();
      ctx.restore();
      texture.needsUpdate = true;
      renderer.render(scene, camera);
    };

    const loadedImgs: HTMLImageElement[] = [];
    slots.forEach((src, idx) => {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = () => {
        if (typeof img.decode === "function") {
          img
            .decode()
            .then(() => paintImageTile(img, idx))
            .catch(() => paintImageTile(img, idx));
        } else {
          paintImageTile(img, idx);
        }
      };
      img.src = src;
      loadedImgs.push(img);
    });

    const getVisiblePlaneSize = (w: number, h: number) => {
      const aspect = Math.max(0.2, w / Math.max(1, h));
      const vFov = (42 * Math.PI) / 180;
      const visibleH = 2 * Math.tan(vFov / 2) * 5.2;
      const visibleW = visibleH * aspect;
      return {
        planeW: visibleW * 1.04,
        planeH: visibleH * 0.56,
        uvScale: Math.min(0.68, Math.max(0.28, aspect * 0.165)),
      };
    };

    const initSize = getVisiblePlaneSize(width, height);
    let geometry = new THREE.PlaneGeometry(
      initSize.planeW,
      initSize.planeH,
      180,
      32
    );

    const uniforms = {
      uCurvature: { value: curvature },
      uHalfWidth: { value: initSize.planeW * 0.5 },
      uTexture: { value: texture },
      uOffset: { value: 0 },
      uUvScale: { value: initSize.uvScale },
      uBlurStrength: { value: blurStrength },
      uBgColor: { value: new THREE.Color(backgroundColor) },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
    });

    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 1200;
      const h = container.clientHeight || 420;
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      renderer.setSize(w, h, false);
      camera.aspect = w / Math.max(1, h);
      camera.updateProjectionMatrix();

      const next = getVisiblePlaneSize(w, h);
      const nextGeo = new THREE.PlaneGeometry(next.planeW, next.planeH, 180, 32);
      mesh.geometry = nextGeo;
      geometry.dispose();
      geometry = nextGeo;
      uniforms.uHalfWidth.value = next.planeW * 0.5;
      uniforms.uUvScale.value = next.uvScale;
      renderer.render(scene, camera);
    };

    const ro = new ResizeObserver(handleResize);
    ro.observe(container);

    const io = new IntersectionObserver(
      (entries) => {
        interactiveState.current.inView = entries[0]?.isIntersecting ?? true;
      },
      { rootMargin: "150px" }
    );
    io.observe(container);

    let lastTime = performance.now();
    const animate = (now: number) => {
      if (disposed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const s = interactiveState.current;
      if (s.inView) {
        if (!s.dragging) {
          if (!s.reduced && !s.paused) {
            const mult = s.hovered ? 0.32 : 1;
            s.offset += speed * mult * dt;
          }
          if (Math.abs(s.velocity) > 0.00001) {
            s.offset += s.velocity * dt;
            s.velocity *= Math.pow(0.92, dt * 60);
          } else {
            s.velocity = 0;
          }
        }
        uniforms.uOffset.value = ((s.offset % 1) + 1) % 1;
        renderer.render(scene, camera);
      }
      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);

    return () => {
      disposed = true;
      if (rafId) window.cancelAnimationFrame(rafId);
      ro.disconnect();
      io.disconnect();
      loadedImgs.forEach((im) => {
        im.onload = null;
      });
      geometry.dispose();
      material.dispose();
      texture.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [backgroundColor, blurStrength, curvature, slots, speed]);

  return (
    <section
      className="motion-cylinder-section"
      aria-label="Panoramically curved client project showcase"
    >
      <div
        ref={containerRef}
        className={`motion-cylinder-stage ${heightClassName}`}
        onMouseEnter={() => {
          interactiveState.current.hovered = true;
        }}
        onMouseLeave={() => {
          interactiveState.current.hovered = false;
          interactiveState.current.dragging = false;
        }}
        onPointerDown={(e) => {
          if ((e.target as HTMLElement).closest("button")) return;
          interactiveState.current.dragging = true;
          interactiveState.current.lastX = e.clientX;
          interactiveState.current.velocity = 0;
          try {
            e.currentTarget.setPointerCapture(e.pointerId);
          } catch {
            // ignore
          }
        }}
        onPointerMove={(e) => {
          const s = interactiveState.current;
          if (!s.dragging) return;
          const dx = e.clientX - s.lastX;
          s.lastX = e.clientX;
          const delta = -dx * 0.00055;
          s.offset += delta;
          s.velocity = delta * 36;
        }}
        onPointerUp={() => {
          interactiveState.current.dragging = false;
        }}
        onPointerCancel={() => {
          interactiveState.current.dragging = false;
        }}
        onWheel={(e) => {
          if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 2) {
            e.preventDefault();
            interactiveState.current.offset += e.deltaX * 0.00045;
            interactiveState.current.velocity = e.deltaX * 0.015;
          }
        }}
      >
        {/* Clean fallback strip if WebGL is disabled/unavailable */}
        {webglFailed && (
          <div className="motion-cylinder-fallback">
            {slots.slice(0, 5).map((src, i) => (
              <figure key={`${src}-${i}`} className="motion-cylinder-fallback-card">
                <img
                  src={src}
                  alt={altLabels[i] || `Client showcase plate ${i + 1}`}
                  loading="lazy"
                />
              </figure>
            ))}
          </div>
        )}

        {!reducedMotion && !webglFailed && (
          <button
            type="button"
            className="motion-carousel-toggle motion-cylinder-toggle"
            aria-label={
              userPaused
                ? "Play 3D showcase marquee"
                : "Pause 3D showcase marquee"
            }
            onClick={() => setUserPaused((p) => !p)}
          >
            {userPaused ? (
              <Play size={14} aria-hidden="true" />
            ) : (
              <Pause size={14} aria-hidden="true" />
            )}
            <span>{userPaused ? "Play" : "Pause"}</span>
          </button>
        )}
      </div>
    </section>
  );
}
