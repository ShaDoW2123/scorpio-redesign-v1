import type { MetadataRoute } from "next";
import { COMPANY_INFO } from "@/data/scorpio";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: COMPANY_INFO.legalName,
    short_name: "Scorpio",
    description:
      "Search Engine Optimization, Google Ads / PPC, Social Media Marketing, custom web design, hosting, networking, and IT staffing from Chennai since 1999.",
    start_url: "/",
    display: "browser",
    background_color: "#f7f8f7",
    theme_color: "#141414",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
      {
        src: "/favicon.ico",
        sizes: "32x32",
        type: "image/x-icon",
      },
    ],
  };
}
