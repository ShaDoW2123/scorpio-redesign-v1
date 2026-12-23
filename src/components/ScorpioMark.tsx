import type { SVGProps } from "react";

/**
 * Authentic Scorpio Technologies twin-arrow emblem traced directly from the
 * official logo PNG and tilted +15° clockwise for balanced proportions
 * across favicons, eyebrows, badges, and preloader.
 */
export const SCORPIO_MARK_OXBLOOD = "#6d1218";
export const SCORPIO_MARK_AMBER = "#f59e2d";

/** Backward-compatible aliases kept in sync with the Oxblood + Amber palette */
export const SCORPIO_MARK_RED = SCORPIO_MARK_OXBLOOD;

/** Centered square transform inside viewBox="0 0 100 100" (+15° dynamic tilt) */
export const SCORPIO_MARK_SQ_TRANSFORM =
  "translate(50 50) scale(1.06) rotate(15) translate(-50 -50)";

/** Centered square viewBox: "0 0 100 100" */
export const SCORPIO_MARK_SQ_TOP =
  "M64.1 6.0L63.7 6.0L37.3 33.9C37.3 33.9 34.9 36.5 34.5 37.3C34.2 37.8 34.3 38.5 34.5 38.9C34.6 39.3 35.0 39.6 35.4 39.7C35.7 39.9 36.0 40.0 36.4 40.0C37.3 40.0 39.1 39.9 40.7 39.6C43.0 39.1 47.6 37.7 49.8 37.3C51.3 37.0 53.1 37.0 53.9 37.0C54.1 37.0 54.3 37.1 54.4 37.3C54.7 37.6 55.3 38.2 55.4 38.8C55.6 39.5 55.7 40.4 55.4 41.3C55.0 42.9 53.2 46.8 52.6 48.5C52.3 49.7 52.1 50.9 52.0 51.7C51.9 52.4 51.9 53.0 52.0 53.5C52.0 54.1 52.3 54.7 52.5 55.0C52.6 55.3 52.8 55.5 53.1 55.6C53.5 55.9 54.4 56.3 55.1 56.4C55.8 56.5 56.7 56.3 57.3 56.2C57.9 56.0 58.3 55.8 58.8 55.4C59.4 55.0 60.0 54.4 60.6 53.6C61.2 52.7 62.2 51.2 62.7 49.8C63.3 48.5 63.6 47.1 63.9 45.5C64.1 43.8 64.3 39.7 64.3 39.7L64.3 23.9L64.6 23.6L64.6 8.6C64.6 8.6 64.8 8.5 64.8 8.4C64.8 8.1 64.9 7.2 64.8 6.8C64.7 6.4 64.1 6.0 64.1 6.0Z";

export const SCORPIO_MARK_SQ_BOTTOM =
  "M45.1 43.8C44.3 43.6 43.5 43.8 42.9 44.0C42.2 44.2 41.9 44.4 41.4 44.8C40.8 45.2 40.0 45.9 39.3 46.8C38.7 47.7 37.7 49.4 37.2 50.6C36.7 51.8 36.5 53.0 36.3 54.0C36.1 55.1 35.8 57.0 35.8 57.0L35.6 72.2C35.6 72.2 35.4 72.3 35.4 72.5C35.3 74.0 35.4 81.6 35.4 81.6L34.9 93.4L35.3 93.9L36.0 93.9L65.2 63.8C65.2 63.8 65.5 63.3 65.5 63.0C65.5 62.6 65.5 61.4 65.5 61.4C65.5 61.4 64.8 60.5 64.2 60.4C63.4 60.2 62.1 60.1 60.8 60.4C59.1 60.7 55.9 61.7 53.9 62.2C52.0 62.6 50.0 63.0 48.8 63.1C47.9 63.2 46.9 63.2 46.3 63.1C45.9 63.1 45.6 62.9 45.3 62.6C45.0 62.3 44.7 61.7 44.5 61.1C44.4 60.6 44.4 60.0 44.5 59.3C44.7 58.5 45.0 57.3 45.5 56.1C45.9 54.8 47.1 52.9 47.5 51.4C48.0 49.9 48.2 48.2 48.2 47.1C48.2 46.2 48.0 45.5 47.5 44.9C46.9 44.4 45.9 43.9 45.1 43.8Z";

export interface ScorpioMarkProps extends Omit<SVGProps<SVGSVGElement>, "viewBox"> {
  /** Square icon size in px. Defaults to 20. */
  size?: number;
  /** "brand" uses Oxblood (#6d1218) + Amber (#f59e2d); "mono" uses `color`. */
  variant?: "brand" | "mono";
  /** Fill color when variant="mono". Defaults to "currentColor". */
  color?: string;
}

export function ScorpioMark({
  size = 20,
  variant = "brand",
  color = "currentColor",
  ...rest
}: ScorpioMarkProps) {
  const topFill = variant === "brand" ? SCORPIO_MARK_OXBLOOD : color;
  const bottomFill = variant === "brand" ? SCORPIO_MARK_AMBER : color;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      {...rest}
    >
      <g transform={SCORPIO_MARK_SQ_TRANSFORM}>
        <path d={SCORPIO_MARK_SQ_TOP} fill={topFill} />
        <path d={SCORPIO_MARK_SQ_BOTTOM} fill={bottomFill} />
      </g>
    </svg>
  );
}
