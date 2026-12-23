import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { RESPONSIVE_WEB_DESIGN_CHENNAI } from "@/data/regional/responsive-web-design-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: RESPONSIVE_WEB_DESIGN_CHENNAI.metaTitle,
  description: RESPONSIVE_WEB_DESIGN_CHENNAI.metaDescription,
  path: RESPONSIVE_WEB_DESIGN_CHENNAI.slug,
});

export default function ResponsiveWebDesignInChennaiPage() {
  return <RegionalLandingPage data={RESPONSIVE_WEB_DESIGN_CHENNAI} />;
}
