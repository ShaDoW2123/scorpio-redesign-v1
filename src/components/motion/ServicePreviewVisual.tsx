"use client";

export interface ServicePreviewVisualProps {
  id: string;
}

export function ServicePreviewVisual({ id }: ServicePreviewVisualProps) {
  return (
    <svg
      viewBox="0 0 180 150"
      width="180"
      height="150"
      preserveAspectRatio="xMidYMid meet"
      fill="none"
      aria-hidden="true"
    >
      <rect width="180" height="150" fill="#0B0B0B" />

      {id === "web-design" && (
        <g>
          <rect
            x="22"
            y="18"
            width="92"
            height="62"
            rx="10"
            fill="#161817"
            stroke="rgba(255,255,255,0.14)"
          />
          <rect
            x="30"
            y="26"
            width="34"
            height="22"
            rx="4"
            fill="rgba(255,255,255,0.1)"
          />
          <rect
            x="69"
            y="26"
            width="37"
            height="10"
            rx="3"
            fill="rgba(255,255,255,0.16)"
          />
          <rect
            x="69"
            y="40"
            width="26"
            height="8"
            rx="3"
            fill="rgba(255,255,255,0.08)"
          />
          <rect
            x="30"
            y="55"
            width="76"
            height="14"
            rx="5"
            fill="rgba(245, 158, 45,0.16)"
            stroke="#f59e2d"
            strokeWidth="1.2"
          />
          <path
            d="M114 48C124 48 128 38 136 38"
            stroke="#f59e2d"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <rect
            x="118"
            y="24"
            width="42"
            height="24"
            rx="12"
            fill="#1B1D1C"
            stroke="rgba(255,255,255,0.18)"
          />
          <text
            x="139"
            y="39"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8.5"
            fontWeight="600"
            fontFamily="Heebo, sans-serif"
          >
            UI
          </text>
        </g>
      )}

      {id === "web-dev" && (
        <g>
          <rect
            x="24"
            y="18"
            width="132"
            height="62"
            rx="10"
            fill="#151716"
            stroke="rgba(255,255,255,0.14)"
          />
          <circle cx="35" cy="27" r="2.2" fill="rgba(255,255,255,0.28)" />
          <circle cx="43" cy="27" r="2.2" fill="rgba(255,255,255,0.28)" />
          <circle cx="51" cy="27" r="2.2" fill="#f59e2d" />
          <rect
            x="32"
            y="37"
            width="46"
            height="6"
            rx="3"
            fill="#f59e2d"
          />
          <rect
            x="32"
            y="48"
            width="78"
            height="5"
            rx="2.5"
            fill="rgba(255,255,255,0.16)"
          />
          <rect
            x="32"
            y="58"
            width="60"
            height="5"
            rx="2.5"
            fill="rgba(255,255,255,0.1)"
          />
          <rect
            x="116"
            y="45"
            width="32"
            height="18"
            rx="9"
            fill="#f59e2d"
          />
          <text
            x="132"
            y="57"
            textAnchor="middle"
            fill="#141414"
            fontSize="8"
            fontWeight="700"
            fontFamily="Geist Mono, monospace"
          >
            LIVE
          </text>
        </g>
      )}

      {id === "seo" && (
        <g>
          <rect
            x="22"
            y="18"
            width="86"
            height="62"
            rx="10"
            fill="#151716"
            stroke="rgba(255,255,255,0.14)"
          />
          <circle
            cx="33"
            cy="28"
            r="3.5"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="1.2"
          />
          <line
            x1="36"
            y1="31"
            x2="38.5"
            y2="33.5"
            stroke="rgba(255,255,255,0.65)"
            strokeWidth="1.2"
            strokeLinecap="round"
          />
          <rect
            x="28"
            y="38"
            width="74"
            height="15"
            rx="4"
            fill="rgba(245, 158, 45,0.12)"
            stroke="#f59e2d"
            strokeWidth="1.3"
          />
          <rect x="33" y="42" width="7" height="7" rx="1.8" fill="#f59e2d" />
          <rect
            x="44"
            y="44"
            width="42"
            height="3.5"
            rx="1.75"
            fill="rgba(255,255,255,0.7)"
          />
          <rect
            x="33"
            y="60"
            width="56"
            height="4"
            rx="2"
            fill="rgba(255,255,255,0.15)"
          />
          <rect
            x="33"
            y="68"
            width="42"
            height="4"
            rx="2"
            fill="rgba(255,255,255,0.1)"
          />
          <path
            d="M102 45C116 45 120 35 130 33"
            stroke="#f59e2d"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <rect
            x="114"
            y="22"
            width="48"
            height="22"
            rx="11"
            fill="#1D201E"
            stroke="rgba(255,255,255,0.22)"
          />
          <text
            x="138"
            y="36"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8"
            fontWeight="600"
            fontFamily="Heebo, sans-serif"
          >
            Rank #1
          </text>
        </g>
      )}

      {id === "ppc" && (
        <g>
          <rect
            x="22"
            y="18"
            width="92"
            height="62"
            rx="10"
            fill="#151716"
            stroke="rgba(255,255,255,0.14)"
          />
          <rect x="30" y="27" width="38" height="12" rx="6" fill="#f59e2d" />
          <text
            x="49"
            y="36"
            textAnchor="middle"
            fill="#141414"
            fontSize="7.5"
            fontWeight="700"
            fontFamily="Geist Mono, monospace"
          >
            ADS
          </text>
          <path
            d="M32 66L54 54L74 58L102 40"
            stroke="#f59e2d"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="102" cy="40" r="3.5" fill="#f59e2d" />
          <rect
            x="118"
            y="26"
            width="44"
            height="24"
            rx="12"
            fill="#1D201E"
            stroke="rgba(255,255,255,0.2)"
          />
          <text
            x="140"
            y="41"
            textAnchor="middle"
            fill="#FFFFFF"
            fontSize="8"
            fontWeight="600"
            fontFamily="Heebo, sans-serif"
          >
            Lead
          </text>
        </g>
      )}

      {id === "smo" && (
        <g>
          <rect
            x="24"
            y="22"
            width="52"
            height="56"
            rx="10"
            fill="#171918"
            stroke="rgba(255,255,255,0.14)"
          />
          <rect
            x="84"
            y="18"
            width="72"
            height="60"
            rx="10"
            fill="#1D201E"
            stroke="rgba(255,255,255,0.18)"
          />
          <circle cx="100" cy="34" r="7" fill="rgba(245, 158, 45,0.22)" />
          <circle cx="100" cy="34" r="3.5" fill="#f59e2d" />
          <rect
            x="114"
            y="30"
            width="30"
            height="5"
            rx="2.5"
            fill="rgba(255,255,255,0.65)"
          />
          <rect
            x="94"
            y="49"
            width="50"
            height="16"
            rx="5"
            fill="rgba(255,255,255,0.08)"
          />
          <rect
            x="33"
            y="34"
            width="34"
            height="14"
            rx="7"
            fill="rgba(255,255,255,0.12)"
          />
          <rect x="33" y="54" width="24" height="6" rx="3" fill="#f59e2d" />
        </g>
      )}

      {id === "hosting" && (
        <g>
          <rect
            x="24"
            y="18"
            width="132"
            height="62"
            rx="10"
            fill="#151716"
            stroke="rgba(255,255,255,0.14)"
          />
          <circle
            cx="54"
            cy="48"
            r="16"
            fill="rgba(245, 158, 45,0.14)"
            stroke="#f59e2d"
            strokeWidth="1.4"
          />
          <path
            d="M48 48L52.5 52.5L60.5 44"
            stroke="#f59e2d"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect
            x="80"
            y="34"
            width="58"
            height="10"
            rx="5"
            fill="rgba(255,255,255,0.18)"
          />
          <rect
            x="80"
            y="50"
            width="42"
            height="10"
            rx="5"
            fill="rgba(255,255,255,0.1)"
          />
          <rect x="128" y="48" width="20" height="14" rx="7" fill="#f59e2d" />
          <text
            x="138"
            y="58"
            textAnchor="middle"
            fill="#141414"
            fontSize="7"
            fontWeight="700"
            fontFamily="Geist Mono, monospace"
          >
            SSL
          </text>
        </g>
      )}

      {id === "networking" && (
        <g>
          <rect
            x="24"
            y="18"
            width="132"
            height="62"
            rx="10"
            fill="#151716"
            stroke="rgba(255,255,255,0.14)"
          />
          <path
            d="M46 60C62 42 84 42 96 46C110 50 124 38 136 34"
            stroke="rgba(255,255,255,0.22)"
            strokeWidth="1.5"
          />
          <path
            d="M46 60C70 60 80 34 108 34C122 34 128 48 136 48"
            stroke="#f59e2d"
            strokeWidth="1.6"
          />
          <circle cx="46" cy="60" r="5" fill="#1D201E" stroke="#f59e2d" strokeWidth="1.5" />
          <circle cx="96" cy="46" r="5.5" fill="#f59e2d" />
          <circle cx="136" cy="34" r="5" fill="#1D201E" stroke="rgba(255,255,255,0.6)" strokeWidth="1.5" />
          <circle cx="136" cy="48" r="5" fill="#1D201E" stroke="#f59e2d" strokeWidth="1.5" />
        </g>
      )}

      {id === "staffing" && (
        <g>
          <rect
            x="24"
            y="22"
            width="78"
            height="54"
            rx="10"
            fill="#151716"
            stroke="rgba(255,255,255,0.14)"
          />
          <circle cx="42" cy="42" r="8" fill="rgba(255,255,255,0.16)" />
          <rect
            x="56"
            y="36"
            width="36"
            height="5"
            rx="2.5"
            fill="rgba(255,255,255,0.68)"
          />
          <rect
            x="56"
            y="45"
            width="24"
            height="4"
            rx="2"
            fill="rgba(255,255,255,0.2)"
          />
          <rect
            x="108"
            y="28"
            width="48"
            height="24"
            rx="12"
            fill="#1D201E"
            stroke="#f59e2d"
            strokeWidth="1.2"
          />
          <text
            x="132"
            y="43"
            textAnchor="middle"
            fill="#f59e2d"
            fontSize="8"
            fontWeight="700"
            fontFamily="Geist Mono, monospace"
          >
            TEAM+
          </text>
        </g>
      )}
    </svg>
  );
}
