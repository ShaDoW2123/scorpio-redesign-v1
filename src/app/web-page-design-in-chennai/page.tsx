import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { WEB_PAGE_DESIGN_CHENNAI } from "@/data/regional/web-page-design-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: WEB_PAGE_DESIGN_CHENNAI.metaTitle,
  description: WEB_PAGE_DESIGN_CHENNAI.metaDescription,
  path: WEB_PAGE_DESIGN_CHENNAI.slug,
});

export default function WebPageDesignInChennaiPage() {
  return <RegionalLandingPage data={WEB_PAGE_DESIGN_CHENNAI} />;
}
