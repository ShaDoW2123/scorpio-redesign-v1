import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { BEST_SEO_COMPANY_BHUBANESWAR } from "@/data/regional/best-seo-company-in-bhubaneswar";

export const metadata: Metadata = buildPageMetadata({
  title: BEST_SEO_COMPANY_BHUBANESWAR.metaTitle,
  description: BEST_SEO_COMPANY_BHUBANESWAR.metaDescription,
  path: BEST_SEO_COMPANY_BHUBANESWAR.slug,
});

export default function BestSeoCompanyInBhubaneswarPage() {
  return <RegionalLandingPage data={BEST_SEO_COMPANY_BHUBANESWAR} />;
}
