import { ImageResponse } from "next/og";
import {
  SCORPIO_MARK_AMBER,
  SCORPIO_MARK_OXBLOOD,
  SCORPIO_MARK_SQ_BOTTOM,
  SCORPIO_MARK_SQ_TOP,
  SCORPIO_MARK_SQ_TRANSFORM,
} from "@/components/ScorpioMark";

export const alt =
  "Scorpio Technologies — Digital Marketing, SEO & Custom Web Studio Since 1999";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#141414",
          color: "#f9f9f9",
          padding: "72px 80px",
          fontFamily: "sans-serif",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "20px",
          }}
        >
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "18px",
              background: "#fbfcfb",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="50" height="50" viewBox="0 0 100 100" fill="none">
              <g transform={SCORPIO_MARK_SQ_TRANSFORM}>
                <path d={SCORPIO_MARK_SQ_TOP} fill={SCORPIO_MARK_OXBLOOD} />
                <path d={SCORPIO_MARK_SQ_BOTTOM} fill={SCORPIO_MARK_AMBER} />
              </g>
            </svg>
          </div>
          <div
            style={{
              fontSize: "28px",
              fontWeight: 600,
              letterSpacing: "-0.02em",
              color: "#f9f9f9",
            }}
          >
            Scorpio Technologies
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "74px",
              fontWeight: 600,
              lineHeight: 1.02,
              letterSpacing: "-0.04em",
              maxWidth: "960px",
              display: "flex",
              flexWrap: "wrap",
            }}
          >
            <span style={{ marginRight: "14px" }}>25 Years Turning Search Into</span>
            <span
              style={{
                color: "#f59e2d",
              }}
            >
              Rankings.
            </span>
          </div>
          <div
            style={{
              fontSize: "28px",
              color: "#c8cbc8",
              maxWidth: "820px",
              lineHeight: 1.35,
            }}
          >
            SEO, Google Ads, Social Media, Web Design, Hosting &amp; IT Staffing
            from Chennai since 1999.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.16)",
            paddingTop: "24px",
            fontSize: "22px",
            color: "#c8cbc8",
          }}
        >
          <span>Chennai · Bhubaneswar · Worldwide</span>
          <span style={{ color: "#f59e2d" }}>www.scorpiotechnologies.com</span>
        </div>
      </div>
    ),
    { ...size }
  );
}
