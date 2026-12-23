"use client";

import { useReducedMotion } from "framer-motion";

export interface BrandLogoItem {
  id: string;
  name: string;
  renderLogo: () => React.ReactNode;
}

export interface BrandLogoMarqueeProps {
  label?: string;
  items?: BrandLogoItem[];
}

const DEFAULT_SCORPIO_BRANDS: BrandLogoItem[] = [
  {
    id: "garc",
    name: "Global Automotive Research Centre",
    renderLogo: () => (
      <span className="logo-marquee-wordmark logo-garc">
        <svg viewBox="0 0 28 28" width="20" height="20" fill="none" aria-hidden="true">
          <circle cx="14" cy="14" r="10.5" stroke="currentColor" strokeWidth="2.1" />
          <path d="M14 7v7l4.5 3" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" />
        </svg>
        <span>GARC INDIA</span>
      </span>
    ),
  },
  {
    id: "hayagrivas",
    name: "Hayagrivas Silk House",
    renderLogo: () => (
      <span className="logo-marquee-wordmark logo-hayagrivas">
        <svg viewBox="0 0 28 28" width="19" height="19" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="20" height="20" rx="4" stroke="currentColor" strokeWidth="2" />
          <path d="M9 9v10M19 9v10M9 14h10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        <span>Hayagrivas</span>
      </span>
    ),
  },
  {
    id: "sdnb",
    name: "SDNB Vaishnav College",
    renderLogo: () => (
      <span className="logo-marquee-wordmark logo-sdnb">
        <svg viewBox="0 0 28 28" width="20" height="20" fill="none" aria-hidden="true">
          <path d="M14 4L4 9.5L14 15L24 9.5L14 4Z" stroke="currentColor" strokeWidth="1.9" strokeLinejoin="round" />
          <path d="M7.5 12.5V20C7.5 21.5 10.5 23 14 23C17.5 23 20.5 21.5 20.5 20V12.5" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
        <span>SDNB VAISHNAV</span>
      </span>
    ),
  },
  {
    id: "tgi",
    name: "TGI Hotels & Resorts",
    renderLogo: () => (
      <span className="logo-marquee-wordmark logo-tgi">
        <svg viewBox="0 0 28 28" width="19" height="19" fill="none" aria-hidden="true">
          <path d="M4 22h20M7 22V8l7-3 7 3v14" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M11 12h2M15 12h2M11 16h2M15 16h2" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
        <span>TGI HOTELS</span>
      </span>
    ),
  },
  {
    id: "srk",
    name: "SRK International",
    renderLogo: () => (
      <span className="logo-marquee-wordmark logo-srk">
        <svg viewBox="0 0 28 28" width="19" height="19" fill="none" aria-hidden="true">
          <polygon points="14,3 25,9.5 25,18.5 14,25 3,18.5 3,9.5" stroke="currentColor" strokeWidth="1.9" />
          <path d="M10 14h8M14 10v8" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" />
        </svg>
        <span>SRK INTL</span>
      </span>
    ),
  },
  {
    id: "kanchipuram",
    name: "Kanchipuram Srinivasa & Co",
    renderLogo: () => (
      <span className="logo-marquee-wordmark logo-serif">
        <span>Kanchipuram Srinivasa</span>
      </span>
    ),
  },
];

export function BrandLogoMarquee({
  label = "Brands we've worked with",
  items = DEFAULT_SCORPIO_BRANDS,
}: BrandLogoMarqueeProps) {
  const prefersReduced = useReducedMotion() ?? false;
  // Double the group items so each track half spans wide monitors cleanly (2000px+)
  const groupItems = [...items, ...items];

  return (
    <section
      className="motion-logo-marquee-section"
      aria-label="Client organizations and partner brands"
    >
      <div className="container-wide">
        <p className="motion-logo-marquee-label">{label}</p>

        {prefersReduced ? (
          <ul className="motion-logo-static-grid">
            {items.map((brand) => (
              <li
                key={brand.id}
                className="motion-logo-item"
                title={brand.name}
              >
                {brand.renderLogo()}
              </li>
            ))}
          </ul>
        ) : (
          <div className="motion-logo-viewport">
            <div className="motion-logo-track">
              <ul className="motion-logo-group">
                {groupItems.map((brand, idx) => (
                  <li
                    key={`a-${brand.id}-${idx}`}
                    className="motion-logo-item"
                    title={brand.name}
                  >
                    {brand.renderLogo()}
                  </li>
                ))}
              </ul>
              <ul className="motion-logo-group" aria-hidden="true">
                {groupItems.map((brand, idx) => (
                  <li
                    key={`b-${brand.id}-${idx}`}
                    className="motion-logo-item"
                  >
                    {brand.renderLogo()}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
