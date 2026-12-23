import type { Metadata } from "next";
import { AboutPageClient } from "@/components/AboutPageClient";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  safeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "About Scorpio Technologies | Chennai Web, SEO & IT Studio",
  description:
    "Established in 1999 in Kodambakkam, Chennai, Scorpio's Technologies India Pvt Ltd delivers custom web design, SEO, hosting, networking, and staffing.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "About", path: "/about" },
            ])
          ),
        }}
      />
      <AboutPageClient />
    </>
  );
}
