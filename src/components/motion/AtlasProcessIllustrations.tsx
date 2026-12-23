"use client";

export function AtlasProcessIllustration({ stepIndex }: { stepIndex: number }) {
  switch (stepIndex) {
    case 0:
      // 01: Animated Lightbulb with halo glow & popping lime rays
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle
            className="pi-glow"
            cx="60"
            cy="50"
            r="38"
            fill="#f59e2d"
            opacity="0"
          />
          <g
            className="pi-rays"
            stroke="#f59e2d"
            strokeWidth="4"
            strokeLinecap="round"
          >
            <path d="M60 6v10M24 20l7 7M96 20l-7 7M12 50h10M98 50h10" />
          </g>
          <path
            className="pi-bulb"
            d="M60 24c-15 0-26 11-26 26 0 9 4 15 9 20 3 3 5 7 5 11v4h24v-4c0-4 2-8 5-11 5-5 9-11 9-20 0-15-11-26-26-26Z"
            fill="#F9F9F9"
            stroke="#1C1C1C"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M53 72c0-8 3-14 7-18 4 4 7 10 7 18"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <rect
            x="47"
            y="85"
            width="26"
            height="9"
            rx="2"
            fill="#f59e2d"
            stroke="#1C1C1C"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <rect
            x="50"
            y="94"
            width="20"
            height="8"
            rx="3"
            fill="#f59e2d"
            stroke="#1C1C1C"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M48 36c3-4 7-6 11-6"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="2"
            strokeLinecap="round"
            opacity=".5"
          />
        </svg>
      );

    case 1:
      // 02: Animated UX/Audit Flow Diagram with connector stroke draw & sliding cursor
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path
            className="pi-link"
            d="M32 34h22"
            fill="none"
            stroke="#f59e2d"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            className="pi-link pi-link-2"
            d="M76 46c10 6 14 16 12 28"
            fill="none"
            stroke="#f59e2d"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <path
            d="M50 29l6 5-6 5M83 70l5 6 4-7"
            fill="none"
            stroke="#f59e2d"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="20"
            cy="34"
            r="12"
            fill="#f59e2d"
            stroke="#1C1C1C"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <rect
            x="56"
            y="22"
            width="30"
            height="24"
            rx="6"
            fill="#F9F9F9"
            stroke="#1C1C1C"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M62 31h18M62 37h11"
            stroke="#1C1C1C"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <circle
            cx="88"
            cy="88"
            r="12"
            fill="#F9F9F9"
            stroke="#1C1C1C"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M83 88l4 4 6-7"
            fill="none"
            stroke="#1C1C1C"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <g className="pi-cursor">
            <path
              d="M30 70l18 7-7 3-3 7-8-17Z"
              fill="#f59e2d"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );

    case 2:
      // 03: Animated Angled UI Bounding Frame + Corner Handle Pop + Click Spark
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g className="pi-frame" transform="rotate(-8 60 52)">
            <rect
              x="18"
              y="32"
              width="84"
              height="42"
              fill="#F9F9F9"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <text
              x="60"
              y="63"
              textAnchor="middle"
              className="pi-ui-text"
              fill="#5e1116"
            >
              UI
            </text>
            <rect
              className="pi-handle"
              x="13.5"
              y="27.5"
              width="9"
              height="9"
              fill="#f59e2d"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <rect
              className="pi-handle"
              x="97.5"
              y="27.5"
              width="9"
              height="9"
              fill="#f59e2d"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <rect
              className="pi-handle"
              x="13.5"
              y="69.5"
              width="9"
              height="9"
              fill="#f59e2d"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <rect
              className="pi-handle"
              x="97.5"
              y="69.5"
              width="9"
              height="9"
              fill="#f59e2d"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
          <g className="pi-click">
            <path
              d="M74 84l3 3M86 82l-1 4M68 92l4 0"
              stroke="#f59e2d"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </g>
          <g className="pi-cursor">
            <path
              d="M78 88l16 6-6 3-3 6-7-15Z"
              fill="#f59e2d"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );

    case 3:
      // 04: Animated Hanging Swinging Code Plate </>
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g className="pi-swing">
            <rect
              x="54"
              y="20"
              width="12"
              height="10"
              rx="3"
              fill="#f59e2d"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M60 0V21"
              stroke="#F9F9F9"
              strokeWidth="3"
              strokeLinecap="butt"
            />
            <path
              d="M60 30v10c0 6-4 9-9 9s-8-4-7-8"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="7"
              strokeLinecap="round"
            />
            <path
              d="M60 30v10c0 6-4 9-9 9s-8-4-7-8"
              fill="none"
              stroke="#f59e2d"
              strokeWidth="3.5"
              strokeLinecap="round"
            />
            <path
              d="M60 50L33 67M60 50L87 67"
              stroke="#F9F9F9"
              strokeWidth="2"
              strokeLinecap="butt"
            />
            <circle
              cx="60"
              cy="50"
              r="3"
              fill="#F9F9F9"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <rect
              x="24"
              y="66"
              width="72"
              height="38"
              rx="4"
              fill="#1C1C1C"
              stroke="#F9F9F9"
              strokeWidth="2"
            />
            <text
              x="60"
              y="92"
              textAnchor="middle"
              className="pi-code-text"
              fill="#f59e2d"
            >
              &lt;/&gt;
            </text>
          </g>
        </svg>
      );

    case 4:
      // 05: Animated Shield Checkmark + SEO Search Magnifier
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <path
            d="M52 14l32 12v24c0 22-14 36-32 44-18-8-32-22-32-44V26l32-12Z"
            fill="#F9F9F9"
            stroke="#1C1C1C"
            strokeWidth="2"
            strokeLinejoin="round"
            strokeLinecap="round"
          />
          <path
            d="M52 22l24 9v19c0 17-10 28-24 35V22Z"
            fill="#f59e2d"
            opacity=".55"
          />
          <path
            className="pi-check"
            d="M38 52l10 10 18-20"
            fill="none"
            stroke="#5e1116"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle
            cx="84"
            cy="80"
            r="17"
            fill="rgba(245, 158, 45,.25)"
            stroke="#1C1C1C"
            strokeWidth="6"
          />
          <circle
            cx="84"
            cy="80"
            r="17"
            fill="none"
            stroke="#f59e2d"
            strokeWidth="3"
          />
          <path
            d="M96 93l12 12"
            stroke="#1C1C1C"
            strokeWidth="9"
            strokeLinecap="round"
          />
          <path
            d="M96 93l12 12"
            stroke="#f59e2d"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <path
            d="M77 74c2-3 5-4 8-4"
            fill="none"
            stroke="#F9F9F9"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      );

    default:
      // 06: Animated Rocket Launch + Cloud Exhaust Puffs
      return (
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <g className="pi-puffs" fill="#F9F9F9" opacity=".75">
            <circle cx="46" cy="104" r="7" />
            <circle cx="60" cy="110" r="8" />
            <circle cx="74" cy="104" r="6" />
            <circle cx="38" cy="112" r="4" />
            <circle cx="82" cy="112" r="4" />
          </g>
          <g className="pi-rocket">
            <path
              d="M60 88c-4 6-5 10-4 14 2-2 3-3 4-3s2 1 4 3c1-4 0-8-4-14Z"
              fill="#f59e2d"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M46 62l-12 14 4 10 12-8M74 62l12 14-4 10-12-8"
              fill="#F9F9F9"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M60 8c13 12 18 30 16 52-1 10-4 20-6 26H50c-2-6-5-16-6-26-2-22 3-40 16-52Z"
              fill="#F9F9F9"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M51 20c4-5 6-7 9-10 3 3 5 5 9 10"
              fill="none"
              stroke="#1C1C1C"
              strokeWidth="2"
            />
            <circle
              cx="60"
              cy="44"
              r="9"
              fill="#f59e2d"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinejoin="round"
              strokeLinecap="round"
            />
            <path
              d="M60 64v18"
              stroke="#1C1C1C"
              strokeWidth="2"
              strokeLinecap="round"
            />
          </g>
        </svg>
      );
  }
}
