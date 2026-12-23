import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { BEST_DIGITAL_MARKETING_COMPANY_CHENNAI } from "@/data/regional/best-digital-marketing-company-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: BEST_DIGITAL_MARKETING_COMPANY_CHENNAI.metaTitle,
  description: BEST_DIGITAL_MARKETING_COMPANY_CHENNAI.metaDescription,
  path: BEST_DIGITAL_MARKETING_COMPANY_CHENNAI.slug,
});

export default function BestDigitalMarketingCompanyInChennaiPage() {
  return <RegionalLandingPage data={BEST_DIGITAL_MARKETING_COMPANY_CHENNAI} />;
}
