import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { BEST_DIGITAL_MARKETING_COMPANY_BHUBANESWAR } from "@/data/regional/best-digital-marketing-company-in-bhubaneswar";

export const metadata: Metadata = buildPageMetadata({
  title: BEST_DIGITAL_MARKETING_COMPANY_BHUBANESWAR.metaTitle,
  description: BEST_DIGITAL_MARKETING_COMPANY_BHUBANESWAR.metaDescription,
  path: BEST_DIGITAL_MARKETING_COMPANY_BHUBANESWAR.slug,
});

export default function BestDigitalMarketingCompanyInBhubaneswarPage() {
  return (
    <RegionalLandingPage data={BEST_DIGITAL_MARKETING_COMPANY_BHUBANESWAR} />
  );
}
