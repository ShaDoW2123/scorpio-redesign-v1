"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowRight } from "lucide-react";
import { AtlasProcessIllustration } from "./AtlasProcessIllustrations";
import { ScorpioMark } from "@/components/ScorpioMark";

export interface ProcessStepItem {
  number: string;
  title: string;
  description: string;
  side?: "left" | "right";
  anchorX?: number;
  anchorY?: number;
  icon?: React.ReactNode;
}

export interface ScrollProcessPathProps {
  id?: string;
  eyebrow?: string;
  heading: string;
  subheading: string;
  ctaLabel?: string;
  ctaHref?: string;
  steps: ProcessStepItem[];
  pathColor?: string;
  darkBgColor?: string;
  exitBgColor?: string;
}

// Exact Atlas 1440 x 1560 spline coordinates with upper loop-de-loop and 6 step anchors
const ATLAS_PATH_BASE =
  "M760 0 C760 170 1120 150 1120 330 C1120 470 420 450 420 610 C420 720 560 770 650 742 C760 708 770 600 696 596 C620 592 610 700 690 760 C780 828 1040 760 1040 880 C1040 1020 420 980 420 1120 C420 1260 1060 1180 1060 1330 C1060 1450 560 1370 560 1462 C560 1520 720 1500 720 1560";

const ATLAS_STEP_COORDS: ReadonlyArray<{
  x: number;
  y: number;
  side: "left" | "right";
}> = [
  { x: 1120, y: 330, side: "right" },
  { x: 420, y: 610, side: "left" },
  { x: 1040, y: 880, side: "right" },
  { x: 420, y: 1120, side: "left" },
  { x: 1060, y: 1330, side: "right" },
  { x: 560, y: 1462, side: "left" },
];

export function ScrollProcessPath({
  id = "process",
  eyebrow = "PROCESS",
  heading,
  subheading,
  ctaLabel = "See how we work",
  ctaHref = "#quote",
  steps,
  pathColor = "#f59e2d",
}: ScrollProcessPathProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const haloGradId = `proc-halo-${uid}`;

  const sectionRef = useRef<HTMLElement | null>(null);
  const svgRef = useRef<SVGSVGElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const tipRef = useRef<SVGGElement | null>(null);
  const mobileBarRef = useRef<HTMLDivElement | null>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);

  const [svgState, setSvgState] = useState({
    vb: "0 0 1440 1560",
    d: ATLAS_PATH_BASE,
    strokeW: 10,
    scale: 1,
  });

  const [onSteps, setOnSteps] = useState<boolean[]>(() =>
    steps.map(() => false)
  );
  const onStepsRef = useRef<boolean[]>(steps.map(() => false));

  useEffect(() => {
    const sec = sectionRef.current;
    if (!sec) return;

    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let currentLen = 0;
    let targetLen = 0;
    let totalLen = 0;
    let strokeScale = 1;
    let samples: { l: number; x: number; y: number; k: number }[] = [];
    let stepLengths: number[] = [];
    let rafId = 0;

    const rebuildGeometry = () => {
      const w = sec.offsetWidth;
      const h = sec.offsetHeight;
      if (w <= 0 || h <= 0) return;

      const isDesktop = window.matchMedia("(min-width: 1101px)").matches;
      const s = w / 1440;
      const sw = isDesktop ? Math.max(7.5, 10 * s) : 8;

      if (!isDesktop) {
        setSvgState({ vb: `0 0 ${w} ${h}`, d: ATLAS_PATH_BASE, strokeW: sw, scale: s });
        return;
      }

      const scaledD = ATLAS_PATH_BASE.replace(
        /(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g,
        (_, xStr: string, yStr: string) =>
          `${(Number(xStr) * s).toFixed(1)} ${(Number(yStr) * s).toFixed(1)}`
      );

      setSvgState({
        vb: `0 0 ${w} ${h}`,
        d: scaledD,
        strokeW: sw,
        scale: s,
      });
    };

    const samplePath = () => {
      const pathEl = pathRef.current;
      if (!pathEl) return;

      const rawLen = pathEl.getTotalLength();
      if (!rawLen || !Number.isFinite(rawLen)) return;

      totalLen = rawLen;
      strokeScale = 1;

      if (!reduce) {
        pathEl.style.strokeDasharray = `${totalLen} ${totalLen}`;
      } else {
        pathEl.style.strokeDasharray = "none";
        pathEl.style.strokeDashoffset = "0";
      }

      const count = 650;
      const list: { l: number; x: number; y: number; k: number }[] = [];
      let maxY = 0;
      for (let i = 0; i <= count; i++) {
        const l = (i / count) * totalLen;
        const pt = pathEl.getPointAtLength(l);
        maxY = Math.max(maxY, pt.y);
        list.push({ l, x: pt.x, y: pt.y, k: maxY });
      }
      samples = list;

      const s = sec.offsetWidth / 1440;
      let searchFrom = 0;
      stepLengths = steps.slice(0, 6).map((_, idx) => {
        const coord = ATLAS_STEP_COORDS[idx] ?? ATLAS_STEP_COORDS[0];
        const tx = coord.x * s;
        const ty = coord.y * s;
        let bestIdx = searchFrom;
        let minSq = Infinity;
        for (let i = searchFrom; i < list.length; i++) {
          const dx = list[i].x - tx;
          const dy = list[i].y - ty;
          const sq = dx * dx + dy * dy;
          if (sq < minSq) {
            minSq = sq;
            bestIdx = i;
          }
        }
        searchFrom = bestIdx;
        return list[bestIdx]?.l ?? 0;
      });
    };

    const computeTarget = () => {
      const isDesktop = window.matchMedia("(min-width: 1101px)").matches;
      const rect = sec.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      if (!isDesktop) {
        const startY = vh * 0.72;
        const progress = Math.max(
          0,
          Math.min(1, (startY - rect.top) / Math.max(1, rect.height - vh * 0.2))
        );
        if (mobileBarRef.current) {
          mobileBarRef.current.style.transform = `scaleY(${progress.toFixed(4)})`;
        }
        // Trigger mobile milestones by element viewport top
        let changed = false;
        const next = stepRefs.current.map((el, idx) => {
          if (reduce) return true;
          const hit = el ? el.getBoundingClientRect().top <= vh * 0.8 : false;
          const combined = onStepsRef.current[idx] || hit;
          if (combined !== onStepsRef.current[idx]) changed = true;
          return combined;
        });
        if (changed) {
          onStepsRef.current = next;
          setOnSteps(next);
        }
        return;
      }

      if (samples.length === 0) return;
      const kTarget = vh * 0.62 - rect.top;
      if (kTarget < samples[0].k) {
        targetLen = 0;
        return;
      }
      let lo = 0;
      let hi = samples.length - 1;
      while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (samples[mid].k <= kTarget) lo = mid;
        else hi = mid - 1;
      }
      targetLen = samples[lo].l;
    };

    const renderFrame = () => {
      const pathEl = pathRef.current;
      const tipEl = tipRef.current;
      const isDesktop = window.matchMedia("(min-width: 1101px)").matches;

      if (isDesktop && pathEl && totalLen > 0) {
        const drawLen = reduce ? totalLen : currentLen;
        pathEl.style.strokeDashoffset = `${Math.max(0, totalLen - drawLen) * strokeScale}`;

        if (tipEl) {
          const pt = pathEl.getPointAtLength(Math.min(totalLen, Math.max(0.01, drawLen)));
          tipEl.setAttribute(
            "transform",
            `translate(${pt.x.toFixed(1)}, ${pt.y.toFixed(1)})`
          );
          tipEl.style.opacity =
            !reduce && drawLen > 4 && drawLen < totalLen - 4 ? "1" : "0";
        }

        let changed = false;
        const next = steps.slice(0, 6).map((_, idx) => {
          if (reduce) return true;
          const threshold = stepLengths[idx] ?? 0;
          const hit = drawLen >= threshold - 18;
          const nextVal = onStepsRef.current[idx] || hit;
          if (nextVal !== onStepsRef.current[idx]) changed = true;
          return nextVal;
        });
        if (changed) {
          onStepsRef.current = next;
          setOnSteps(next);
        }
      }
    };

    const tick = () => {
      rafId = 0;
      computeTarget();
      if (reduce) {
        currentLen = totalLen;
        renderFrame();
        return;
      }
      currentLen += (targetLen - currentLen) * 0.14;
      if (Math.abs(targetLen - currentLen) < 0.6) {
        currentLen = targetLen;
      }
      renderFrame();
      if (Math.abs(targetLen - currentLen) > 0.6) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const wake = () => {
      if (!rafId) rafId = window.requestAnimationFrame(tick);
    };

    if (reduce) {
      const allTrue = steps.map(() => true);
      onStepsRef.current = allTrue;
      setOnSteps(allTrue);
    }

    rebuildGeometry();
    let resizeRaf = 0;
    const ro = new ResizeObserver(() => {
      if (resizeRaf) return;
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        rebuildGeometry();
        window.requestAnimationFrame(() => {
          samplePath();
          computeTarget();
          currentLen = targetLen;
          renderFrame();
        });
      });
    });
    ro.observe(sec);

    window.requestAnimationFrame(() => {
      samplePath();
      computeTarget();
      currentLen = reduce ? totalLen : targetLen;
      renderFrame();
    });

    window.addEventListener("scroll", wake, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      ro.disconnect();
      window.removeEventListener("scroll", wake);
    };
  }, [steps]);

  const visibleSteps = steps.slice(0, 6);

  return (
    <section
      ref={sectionRef}
      id={id}
      className="proc on-dark"
      data-anim="true"
      aria-labelledby={`${id}-heading`}
    >
      {/* Upper-Left Emerald Pocket Header matching Atlas */}
      <div className="proc-head">
        <div className="proc-head-row">
          <div>
            {eyebrow && (
              <div className="proc-eyebrow-row">
                <ScorpioMark
                  size={20}
                  variant="mono"
                  color="currentColor"
                />
                <span className="proc-eyebrow">{eyebrow}</span>
              </div>
            )}
            <h2 id={`${id}-heading`} className="proc-h2">
              {heading}
            </h2>
          </div>

          <div className="proc-head-aside">
            <p className="proc-lead">{subheading}</p>
            {ctaLabel && ctaHref && (
              <a href={ctaHref} className="proc-cta-link">
                <span>{ctaLabel}</span>
                <ArrowRight size={16} strokeWidth={2} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Desktop Winding Lime Path + Glowing Pulsing Tip */}
      <svg
        ref={svgRef}
        className="proc-svg"
        viewBox={svgState.vb}
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id={haloGradId}>
            <stop offset="0" stopColor={pathColor} stopOpacity="0.4" />
            <stop offset="1" stopColor={pathColor} stopOpacity="0" />
          </radialGradient>
        </defs>

        <path
          ref={pathRef}
          className="proc-line"
          d={svgState.d}
          stroke={pathColor}
          strokeWidth={svgState.strokeW}
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        <g ref={tipRef} className="proc-tip">
          <circle
            className="proc-halo"
            r={Math.max(12, 15.4 * svgState.scale)}
            fill={`url(#${haloGradId})`}
          />
          <circle r={Math.max(5.5, 7 * svgState.scale)} fill={pathColor} />
        </g>
      </svg>

      {/* 6 Step Nodes with Animated Atlas Custom SVG Illustrations */}
      <ol className="proc-list">
        <div
          ref={mobileBarRef}
          className="proc-mobile-rail-fill"
          aria-hidden="true"
        />

        {visibleSteps.map((step, idx) => {
          const coord = ATLAS_STEP_COORDS[idx] ?? ATLAS_STEP_COORDS[0];
          const isReached = onSteps[idx];
          const side = step.side ?? coord.side;

          return (
            <li
              key={step.number}
              ref={(el) => {
                stepRefs.current[idx] = el;
              }}
              className="proc-step"
              data-side={side}
              data-on={isReached ? "true" : undefined}
              style={
                {
                  "--x": `${(coord.x / 1440) * 100}%`,
                  "--y": `${(coord.y / 1560) * 100}%`,
                } as React.CSSProperties
              }
            >
              <span className={`proc-ic proc-ic-${idx + 1}`} aria-hidden="true">
                <AtlasProcessIllustration stepIndex={idx} />
              </span>

              <span className="proc-txt">
                <span className="proc-num">{step.number}</span>
                <h3 className="proc-title">{step.title}</h3>
                <p className="proc-desc">{step.description}</p>
              </span>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
