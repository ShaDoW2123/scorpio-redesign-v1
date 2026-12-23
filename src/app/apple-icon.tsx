import { ImageResponse } from "next/og";
import {
  SCORPIO_MARK_AMBER,
  SCORPIO_MARK_OXBLOOD,
  SCORPIO_MARK_SQ_BOTTOM,
  SCORPIO_MARK_SQ_TOP,
  SCORPIO_MARK_SQ_TRANSFORM,
} from "@/components/ScorpioMark";

export const size = {
  width: 180,
  height: 180,
};
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          background: "#fbfcfb",
          borderRadius: "40px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg width="144" height="144" viewBox="0 0 100 100" fill="none">
          <g transform={SCORPIO_MARK_SQ_TRANSFORM}>
            <path d={SCORPIO_MARK_SQ_TOP} fill={SCORPIO_MARK_OXBLOOD} />
            <path d={SCORPIO_MARK_SQ_BOTTOM} fill={SCORPIO_MARK_AMBER} />
          </g>
        </svg>
      </div>
    ),
    { ...size }
  );
}
