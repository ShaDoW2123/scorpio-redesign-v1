import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { WEBSITE_DESIGN_COMPANY_CHENNAI } from "@/data/regional/website-design-company-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: WEBSITE_DESIGN_COMPANY_CHENNAI.metaTitle,
  description: WEBSITE_DESIGN_COMPANY_CHENNAI.metaDescription,
  path: WEBSITE_DESIGN_COMPANY_CHENNAI.slug,
});

export default function WebsiteDesignCompanyInChennaiPage() {
  return <RegionalLandingPage data={WEBSITE_DESIGN_COMPANY_CHENNAI} />;
}
