import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { BEST_SEO_COMPANY_CHENNAI } from "@/data/regional/best-seo-company-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: BEST_SEO_COMPANY_CHENNAI.metaTitle,
  description: BEST_SEO_COMPANY_CHENNAI.metaDescription,
  path: BEST_SEO_COMPANY_CHENNAI.slug,
});

export default function BestSeoCompanyInChennaiPage() {
  return <RegionalLandingPage data={BEST_SEO_COMPANY_CHENNAI} />;
}
