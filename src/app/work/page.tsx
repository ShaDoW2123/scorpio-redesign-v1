import type { Metadata } from "next";
import { WorkPageClient } from "@/components/WorkPageClient";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  safeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Client Work & Portfolio | Scorpio Technologies Since 1999",
  description:
    "Explore verified client showcases from Scorpio Technologies across automotive R&D, heritage retail SEO, higher education, Google Ads hospitality, and commercial search.",
  path: "/work",
});

export default function WorkPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Work", path: "/work" },
            ])
          ),
        }}
      />
      <WorkPageClient />
    </>
  );
}
