import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { WEBSITE_DESIGN_CHENNAI } from "@/data/regional/website-design-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: WEBSITE_DESIGN_CHENNAI.metaTitle,
  description: WEBSITE_DESIGN_CHENNAI.metaDescription,
  path: WEBSITE_DESIGN_CHENNAI.slug,
});

export default function WebsiteDesignInChennaiPage() {
  return <RegionalLandingPage data={WEBSITE_DESIGN_CHENNAI} />;
}
