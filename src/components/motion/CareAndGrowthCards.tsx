"use client";

import { useEffect, useId, useMemo, useRef } from "react";
import {
  SCORPIO_MARK_SQ_BOTTOM,
  SCORPIO_MARK_SQ_TOP,
  SCORPIO_MARK_SQ_TRANSFORM,
} from "@/components/ScorpioMark";

export interface ScannerStatusPair {
  service: string;
  pendingLabel: string;
  completedLabel: string;
}

export interface CareAndGrowthCardsProps {
  id?: string;
  careEyebrow?: string;
  careHeading: string;
  careDescription: string;
  careTags: string[];
  scannerBrandLabel: string;
  scannerBrandIcon?: React.ReactNode;
  statusPairs: ScannerStatusPair[];

  growthBadge: string;
  growthHeading: string;
  growthDescription: string;
  growthFooterNote: string;
  leadPillLabel?: string;
  /** Optional legacy props preserved for API compatibility */
  avatarImages?: string[];
  funnelMonograms?: string[];
}

const COMET_COLORS = [
  "rgb(254 254 254)",
  "rgb(253 251 251)",
  "rgb(251 247 247)",
  "rgb(250 244 244)",
  "rgb(248 241 241)",
  "rgb(247 237 238)",
  "rgb(245 234 234)",
  "rgb(244 231 231)",
  "rgb(242 227 228)",
  "rgb(241 224 225)",
  "rgb(239 220 221)",
  "rgb(238 217 218)",
  "rgb(234 211 212)",
  "rgb(230 203 204)",
  "rgb(226 195 197)",
  "rgb(222 188 189)",
  "rgb(218 180 182)",
  "rgb(214 172 174)",
  "rgb(210 164 167)",
  "rgb(206 156 159)",
  "rgb(202 149 152)",
  "rgb(198 141 144)",
  "rgb(194 133 137)",
  "rgb(190 125 129)",
  "rgb(186 118 122)",
  "rgb(181 110 113)",
  "rgb(177 102 105)",
  "rgb(173 95 97)",
  "rgb(169 87 89)",
  "rgb(164 80 81)",
  "rgb(160 72 73)",
  "rgb(156 65 65)",
  "rgb(152 57 56)",
  "rgb(147 50 48)",
  "rgb(143 42 40)",
  "rgb(149 47 39)",
  "rgb(155 52 38)",
  "rgb(162 57 37)",
  "rgb(168 62 36)",
  "rgb(174 67 35)",
  "rgb(180 72 34)",
  "rgb(187 76 33)",
  "rgb(193 81 32)",
  "rgb(199 86 30)",
  "rgb(205 91 29)",
  "rgb(212 96 28)",
  "rgb(215 101 29)",
  "rgb(218 105 29)",
  "rgb(220 110 30)",
  "rgb(222 115 31)",
  "rgb(225 119 32)",
  "rgb(227 124 32)",
  "rgb(229 128 33)",
  "rgb(231 133 34)",
  "rgb(234 137 35)",
  "rgb(235 140 36)",
  "rgb(236 142 37)",
  "rgb(238 144 38)",
  "rgb(239 147 39)",
  "rgb(240 149 40)",
  "rgb(241 151 42)",
  "rgb(243 153 43)",
  "rgb(244 156 44)",
  "rgb(245 158 45)",
];

const FUNNEL_PARTICLES = [
  {
    id: "dot0",
    begin: "0s",
    path: "M78 60 C78 104 175.6 126 200 164",
  },
  {
    id: "dot1",
    begin: "1.4s",
    path: "M138 38 C138 82 187.6 126 200 164",
  },
  {
    id: "dot2",
    begin: "2.8s",
    path: "M206 68 C206 112 201.2 126 200 164",
  },
  {
    id: "dot3",
    begin: "4.2s",
    path: "M262 42 C262 86 212.4 126 200 164",
  },
  {
    id: "dot4",
    begin: "5.6s",
    path: "M322 62 C322 106 224.4 126 200 164",
  },
  {
    id: "dot5",
    begin: "7s",
    path: "M176 108 C176 152 195.2 126 200 164",
  },
];

const LEAD_TOAST_DELAYS = ["0s", "1.4s", "2.8s"];

/** Authentic tilted Scorpio twin-arrow emblem inside scanner banner & funnel hub */
function ScorpioEmblemPaths({ fill = "#FFFFFF" }: { fill?: string }) {
  return (
    <g fill={fill} transform={SCORPIO_MARK_SQ_TRANSFORM}>
      <path d={SCORPIO_MARK_SQ_TOP} />
      <path d={SCORPIO_MARK_SQ_BOTTOM} />
    </g>
  );
}

function AvatarPortrait({
  variant,
  uid,
}: {
  variant: 0 | 1 | 2 | 3 | 4 | 5;
  uid: string;
}) {
  const clipId = `av-${uid}-${variant}`;

  if (variant === 0) {
    return (
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <circle cx="32" cy="32" r="32" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect width="64" height="64" fill="#fde6be" />
          <path d="M10 64c2-12 11-19 22-19s20 7 22 19Z" fill="#1C1C1C" />
          <rect x="28" y="36" width="8" height="10" rx="3" fill="#F3D2BC" />
          <circle cx="32" cy="28" r="12" fill="#F3D2BC" />
          <path
            d="M18 30c0-11 6-18 14-18s14 7 14 18v14c-3-2-4-6-4-10-1-6-5-11-10-12-5 1-9 6-10 12 0 4-1 8-4 10V30Z"
            fill="#7A4A2A"
          />
          <circle cx="27.5" cy="29" r="1.3" fill="#1C1C1C" />
          <circle cx="36.5" cy="29" r="1.3" fill="#1C1C1C" />
          <path
            d="M28.5 33.5c2 1.8 5 1.8 7 0"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (variant === 1) {
    return (
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <circle cx="32" cy="32" r="32" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect width="64" height="64" fill="#E9EBE8" />
          <path d="M10 64c2-12 11-19 22-19s20 7 22 19Z" fill="#be8489" />
          <rect x="28" y="36" width="8" height="10" rx="3" fill="#A8714F" />
          <circle cx="32" cy="28" r="12" fill="#A8714F" />
          <g fill="#1C1C1C">
            <circle cx="22" cy="20" r="6" />
            <circle cx="28" cy="15" r="6" />
            <circle cx="35" cy="14" r="6" />
            <circle cx="41" cy="18" r="6" />
            <circle cx="44" cy="24" r="6" />
            <circle cx="20" cy="26" r="6" />
          </g>
          <circle cx="27.5" cy="29" r="1.3" fill="#1C1C1C" />
          <circle cx="36.5" cy="29" r="1.3" fill="#1C1C1C" />
          <path
            d="M28.5 33.5c2 1.8 5 1.8 7 0"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (variant === 2) {
    return (
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <circle cx="32" cy="32" r="32" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect width="64" height="64" fill="#d9b3b6" />
          <path d="M10 64c2-12 11-19 22-19s20 7 22 19Z" fill="#F9F9F9" />
          <rect x="28" y="36" width="8" height="10" rx="3" fill="#D9A07A" />
          <circle cx="32" cy="28" r="12" fill="#D9A07A" />
          <g fill="#3A2A20">
            <circle cx="32" cy="10" r="5.5" />
            <path d="M20 27c0-8 5-13 12-13s12 5 12 13c-3-4-7-6-12-6s-9 2-12 6Z" />
          </g>
          <circle cx="27.5" cy="29" r="1.3" fill="#1C1C1C" />
          <circle cx="36.5" cy="29" r="1.3" fill="#1C1C1C" />
          <path
            d="M28.5 33.5c2 1.8 5 1.8 7 0"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (variant === 3) {
    return (
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <circle cx="32" cy="32" r="32" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect width="64" height="64" fill="#fcd691" />
          <path d="M10 64c2-12 11-19 22-19s20 7 22 19Z" fill="#8f3840" />
          <rect x="28" y="36" width="8" height="10" rx="3" fill="#7C4E35" />
          <circle cx="32" cy="28" r="12" fill="#7C4E35" />
          <path
            d="M20.5 25c1-7 6-11 11.5-11s10.5 4 11.5 11c-3-3-7-4.5-11.5-4.5S23.5 22 20.5 25Z"
            fill="#1C1C1C"
          />
          <circle cx="27.5" cy="29" r="1.3" fill="#1C1C1C" />
          <circle cx="36.5" cy="29" r="1.3" fill="#1C1C1C" />
          <path
            d="M28.5 33.5c2 1.8 5 1.8 7 0"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  if (variant === 4) {
    return (
      <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
        <defs>
          <clipPath id={clipId}>
            <circle cx="32" cy="32" r="32" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect width="64" height="64" fill="#D8DBD8" />
          <path d="M10 64c2-12 11-19 22-19s20 7 22 19Z" fill="#3b0a0e" />
          <rect x="28" y="36" width="8" height="10" rx="3" fill="#F0C7A6" />
          <circle cx="32" cy="28" r="12" fill="#F0C7A6" />
          <path
            d="M19 28c-1-10 5-16 13-16 7 0 12 4 13 10-4-1-6 1-9 0-3-2-6-3-9 0-3 2-5 3-8 6Z"
            fill="#B8863B"
          />
          <circle cx="27.5" cy="29" r="1.3" fill="#1C1C1C" />
          <circle cx="36.5" cy="29" r="1.3" fill="#1C1C1C" />
          <path
            d="M28.5 33.5c2 1.8 5 1.8 7 0"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
        </g>
      </svg>
    );
  }

  return (
    <svg width="30" height="30" viewBox="0 0 64 64" aria-hidden="true">
      <defs>
        <clipPath id={clipId}>
          <circle cx="32" cy="32" r="32" />
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        <rect width="64" height="64" fill="#f2e0df" />
        <path d="M10 64c2-12 11-19 22-19s20 7 22 19Z" fill="#5e1116" />
        <rect x="28" y="36" width="8" height="10" rx="3" fill="#E8B48F" />
        <circle cx="32" cy="28" r="12" fill="#E8B48F" />
        <path
          d="M19 27c0-9 6-15 13-15s13 6 13 15c-2-5-6-8-13-8s-11 3-13 8Z"
          fill="#2B1D16"
        />
        <circle cx="27.5" cy="29" r="1.3" fill="#1C1C1C" />
        <circle cx="36.5" cy="29" r="1.3" fill="#1C1C1C" />
        <path
          d="M28.5 33.5c2 1.8 5 1.8 7 0"
          fill="none"
          stroke="#1C1C1C"
          strokeWidth="1.3"
          strokeLinecap="round"
        />
      </g>
    </svg>
  );
}

const FUNNEL_AVATARS: Array<{
  variant: 0 | 1 | 2 | 3 | 4 | 5;
  tx: number;
  ty: number;
  delay: string;
}> = [
  { variant: 0, tx: 62, ty: 28, delay: "0s" },
  { variant: 1, tx: 122, ty: 6, delay: "-0.9s" },
  { variant: 2, tx: 190, ty: 36, delay: "-1.8s" },
  { variant: 3, tx: 246, ty: 10, delay: "-2.7s" },
  { variant: 4, tx: 306, ty: 30, delay: "-3.6s" },
  { variant: 5, tx: 160, ty: 76, delay: "-4.5s" },
];

export function CareAndGrowthCards({
  id = "care-growth",
  careEyebrow,
  careHeading,
  careDescription,
  careTags,
  scannerBrandLabel,
  scannerBrandIcon,
  statusPairs,
  growthBadge,
  growthHeading,
  growthDescription,
  growthFooterNote,
  leadPillLabel = "New lead",
}: CareAndGrowthCardsProps) {
  const uid = useId().replace(/[^a-zA-Z0-9]/g, "");
  const cardsRef = useRef<HTMLDivElement | null>(null);

  // Normalize strictly to 5 rows duplicated once (10 rows total) so CSS pitch * -5 seamlessly loops
  const cyclePairs = useMemo(() => {
    if (statusPairs.length >= 5) return statusPairs.slice(0, 5);
    const filled: ScannerStatusPair[] = [];
    for (let i = 0; i < 5; i += 1) {
      filled.push(statusPairs[i % Math.max(1, statusPairs.length)]);
    }
    return filled;
  }, [statusPairs]);

  const trackPairs = useMemo(() => [...cyclePairs, ...cyclePairs], [cyclePairs]);

  useEffect(() => {
    const container = cardsRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const svgs = Array.from(
      container.querySelectorAll<SVGSVGElement>("svg.leads-vis")
    );

    if (prefersReduced) {
      svgs.forEach((svg) => {
        svg.pauseAnimations?.();
        svg.setCurrentTime?.(0);
      });
      return;
    }

    if (container.getBoundingClientRect().top > 0.9 * window.innerHeight) {
      container.dataset.wait = "";
    }

    let inView = false;
    const syncPause = () => {
      const shouldRun = inView && !document.hidden;
      if (shouldRun) {
        delete container.dataset.paused;
        svgs.forEach((svg) => svg.unpauseAnimations?.());
      } else {
        container.dataset.paused = "";
        svgs.forEach((svg) => svg.pauseAnimations?.());
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = Boolean(entry?.isIntersecting);
        if (inView) delete container.dataset.wait;
        syncPause();
      },
      { threshold: 0.15 }
    );

    io.observe(container);
    document.addEventListener("visibilitychange", syncPause);

    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", syncPause);
    };
  }, []);

  const funnelGradId = `funnel-g-${uid}`;
  const hubGradId = `scorpio-v-${uid}`;
  const softShadowId = `soft-shadow-${uid}`;
  const avShadowId = `av-shadow-${uid}`;
  const funnelInnerId = `funnel-inner-${uid}`;
  const cometStaticGradId = `comet-static-g-${uid}`;

  return (
    <section
      id={id}
      className="al-cards-section"
      aria-label="Post-launch technical care and growth strategy"
    >
      <div className="al-wrap">
        <div ref={cardsRef} className="al-cards">
          {/* Left Card: Scorpio Care Dual-Panel Scrolled Pill Scanner */}
          <article
            className="al-card al-card-care"
            style={{ "--i": 0 } as React.CSSProperties}
          >
            <div className="care-vis" aria-hidden="true">
              {/* Top Panel: Pending Rows with Clock Icon */}
              <div className="care-panel care-panel-top">
                <div className="care-stage">
                  <ul className="care-track">
                    {trackPairs.map((item, idx) => (
                      <li key={`top-${idx}`} className="care-row">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 22 22"
                          aria-hidden="true"
                        >
                          <circle cx="11" cy="11" r="11" fill="#B7B7B7" />
                          <path
                            d="M11 6.5V11l3 2"
                            fill="none"
                            stroke="#FFFFFF"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>
                          {item.service} · {item.pendingLabel}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Bottom Panel: Completed Rows with Lime Checkmark */}
              <div className="care-panel care-panel-bottom">
                <div className="care-stage">
                  <ul className="care-track">
                    {trackPairs.map((item, idx) => (
                      <li key={`bot-${idx}`} className="care-row" data-done="true">
                        <svg
                          width="22"
                          height="22"
                          viewBox="0 0 22 22"
                          aria-hidden="true"
                        >
                          <circle cx="11" cy="11" r="11" fill="#f59e2d" />
                          <path
                            d="M6.5 11.3l3 3 6-6.3"
                            fill="none"
                            stroke="#5e1116"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        <span>
                          {item.service} · {item.completedLabel}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Center Exposed Grainy Green Band Brand Mark */}
              <span className="care-label">
                {scannerBrandIcon || (
                  <svg
                    width="30"
                    height="30"
                    viewBox="0 0 100 100"
                    aria-hidden="true"
                  >
                    <ScorpioEmblemPaths fill="#FFFFFF" />
                  </svg>
                )}
                <span>{scannerBrandLabel}</span>
              </span>
            </div>

            <div className="al-body">
              {careEyebrow && <span className="al-eyebrow">{careEyebrow}</span>}
              <h2 className="al-h2">{careHeading}</h2>
              <p className="al-desc">{careDescription}</p>
              <div className="al-tags">
                {careTags.map((tag) => (
                  <span key={tag} className="al-tag">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>

          {/* Right Card: Animated 64-Layer Comet Border + Marketing Strategy Funnel */}
          <div
            className="al-comet"
            style={{ "--i": 1 } as React.CSSProperties}
          >
            <article className="al-card al-card-comet">
              <span className="comet-glow" aria-hidden="true" />

              <svg
                className="leads-vis"
                viewBox="0 0 400 300"
                aria-hidden="true"
                data-fade-m="true"
              >
                <defs>
                  <linearGradient id={funnelGradId} x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#F1F2F1" />
                    <stop offset="1" stopColor="#E6E8E6" />
                  </linearGradient>
                  <linearGradient id={hubGradId} x1="0" y1="1" x2="0" y2="0">
                    <stop offset="0" stopColor="#3b120b" />
                    <stop offset=".3" stopColor="#8b2615" />
                    <stop offset=".55" stopColor="#c25914" />
                    <stop offset=".8" stopColor="#ea8a23" />
                    <stop offset="1" stopColor="#f59e2d" />
                  </linearGradient>
                  <filter
                    id={softShadowId}
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="10"
                      stdDeviation="8"
                      floodColor="#1C1C1C"
                      floodOpacity=".25"
                    />
                  </filter>
                  <filter
                    id={avShadowId}
                    x="-50%"
                    y="-50%"
                    width="200%"
                    height="200%"
                  >
                    <feDropShadow
                      dx="0"
                      dy="3"
                      stdDeviation="3"
                      floodColor="#1C1C1C"
                      floodOpacity=".18"
                    />
                  </filter>
                  <filter
                    id={funnelInnerId}
                    x="0"
                    y="0"
                    width="100%"
                    height="100%"
                  >
                    <feFlood floodColor="#1C1C1C" floodOpacity=".06" />
                    <feComposite in2="SourceAlpha" operator="out" />
                    <feGaussianBlur stdDeviation="6" />
                    <feComposite in2="SourceAlpha" operator="in" />
                    <feMerge>
                      <feMergeNode in="SourceGraphic" />
                      <feMergeNode />
                    </feMerge>
                  </filter>
                </defs>

                {/* Recessed Funnel Shape */}
                <path
                  d="M0 0 H400 V8 C400 70 260 118 228 178 L172 178 C140 118 0 70 0 8 Z"
                  fill={`url(#${funnelGradId})`}
                  filter={`url(#${funnelInnerId})`}
                />

                {/* 6 Flowing Amber Conversion Dots */}
                {FUNNEL_PARTICLES.map((p) => (
                  <circle key={p.id} r="3" fill="#ea8a23" opacity="0">
                    <animateMotion
                      dur="8.4s"
                      begin={p.begin}
                      repeatCount="indefinite"
                      path={p.path}
                      keyPoints="0;1;1"
                      keyTimes="0;0.5;1"
                      calcMode="linear"
                    />
                    <animate
                      attributeName="opacity"
                      dur="8.4s"
                      begin={p.begin}
                      repeatCount="indefinite"
                      values="0;.7;.7;0;0"
                      keyTimes="0;0.06;0.44;0.5;1"
                    />
                  </circle>
                ))}

                {/* 6 Illustrated Floating Visitor Avatars */}
                {FUNNEL_AVATARS.map((av) => (
                  <g
                    key={av.variant}
                    transform={`translate(${av.tx} ${av.ty})`}
                  >
                    <g
                      className="leads-float"
                      style={{ "--d": av.delay } as React.CSSProperties}
                    >
                      <circle
                        cx="16"
                        cy="16"
                        r="16"
                        fill="#FFFFFF"
                        filter={`url(#${avShadowId})`}
                      />
                      <g transform="translate(1 1)">
                        <AvatarPortrait variant={av.variant} uid={uid} />
                      </g>
                    </g>
                  </g>
                ))}

                {/* Central 3D Oxblood-Amber Hub Circle + Brand Mark */}
                <circle
                  cx="200"
                  cy="196"
                  r="32"
                  fill={`url(#${hubGradId})`}
                  filter={`url(#${softShadowId})`}
                />
                <g transform="translate(178 174) scale(0.44)">
                  <ScorpioEmblemPaths fill="#FFFFFF" />
                </g>

                {/* 3 Staggered Cycling "New lead" Toast Pills */}
                {LEAD_TOAST_DELAYS.map((delay, idx) => (
                  <g key={`toast-${idx}`} transform="translate(200 252)">
                    <g
                      className="leads-toast"
                      style={{ "--d": delay } as React.CSSProperties}
                    >
                      <rect
                        x="-58"
                        y="-15"
                        width="116"
                        height="30"
                        rx="15"
                        fill="#FFFFFF"
                        stroke="#E4E6E3"
                      />
                      <circle cx="-38" cy="0" r="9" fill="#f2e0df" />
                      <circle cx="-38" cy="-2.5" r="3" fill="#5e1116" />
                      <path
                        d="M-43.5 5.5c1.2-2.8 3.2-4 5.5-4s4.3 1.2 5.5 4"
                        fill="#5e1116"
                      />
                      <text x="-24" y="4.5" className="leads-toast-text">
                        {leadPillLabel}
                      </text>
                    </g>
                  </g>
                ))}
              </svg>

              <div className="al-body">
                <span className="al-pill-badge">{growthBadge}</span>
                <h3 className="al-h3">{growthHeading}</h3>
                <p className="al-desc">{growthDescription}</p>
                <p className="al-note">{growthFooterNote}</p>
              </div>
            </article>

            {/* 64-Layer Animated Perimeter Comet Border */}
            <svg className="comet-svg" aria-hidden="true">
              <defs>
                <linearGradient
                  id={cometStaticGradId}
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0" stopColor="#5e1116" />
                  <stop offset=".5" stopColor="#ea8a23" />
                  <stop offset="1" stopColor="#5e1116" />
                </linearGradient>
              </defs>
              <rect
                className="comet-static"
                stroke={`url(#${cometStaticGradId})`}
              />
              {COMET_COLORS.map((stroke, idx) => {
                const gapBefore = Number((71.96 + idx * 0.4375).toFixed(4));
                const gapAfter = Number(
                  Math.max(0, 27.5625 - idx * 0.4375).toFixed(4)
                );
                return (
                  <rect
                    key={idx}
                    className="comet-layer"
                    pathLength={100}
                    stroke={stroke}
                    strokeDasharray={`0 ${gapBefore} 0.4775 ${gapAfter}`}
                  />
                );
              })}
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
