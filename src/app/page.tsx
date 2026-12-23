import type { Metadata } from "next";
import { HomepageClient } from "@/components/HomepageClient";
import { FAQS } from "@/data/scorpio";
import { buildFaqJsonLd, buildPageMetadata, safeJsonLd } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Scorpio Technologies | Digital Marketing & SEO Since 1999",
  description:
    "Search Engine Optimization, Google Ads / PPC, Social Media Marketing, custom web design, hosting, networking, and IT staffing from Chennai since 1999.",
  path: "/",
});

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(buildFaqJsonLd(FAQS)) }}
      />
      <HomepageClient />
    </>
  );
}
