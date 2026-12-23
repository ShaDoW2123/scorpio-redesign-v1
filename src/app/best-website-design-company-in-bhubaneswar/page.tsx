import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { BEST_WEBSITE_DESIGN_COMPANY_BHUBANESWAR } from "@/data/regional/best-website-design-company-in-bhubaneswar";

export const metadata: Metadata = buildPageMetadata({
  title: BEST_WEBSITE_DESIGN_COMPANY_BHUBANESWAR.metaTitle,
  description: BEST_WEBSITE_DESIGN_COMPANY_BHUBANESWAR.metaDescription,
  path: BEST_WEBSITE_DESIGN_COMPANY_BHUBANESWAR.slug,
});

export default function BestWebsiteDesignCompanyInBhubaneswarPage() {
  return <RegionalLandingPage data={BEST_WEBSITE_DESIGN_COMPANY_BHUBANESWAR} />;
}
