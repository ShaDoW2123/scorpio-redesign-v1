import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { WEB_DESIGN_COMPANY_BHUBANESWAR } from "@/data/regional/web-design-company-in-bhubaneswar";

export const metadata: Metadata = buildPageMetadata({
  title: WEB_DESIGN_COMPANY_BHUBANESWAR.metaTitle,
  description: WEB_DESIGN_COMPANY_BHUBANESWAR.metaDescription,
  path: WEB_DESIGN_COMPANY_BHUBANESWAR.slug,
});

export default function WebDesignCompanyInBhubaneswarPage() {
  return <RegionalLandingPage data={WEB_DESIGN_COMPANY_BHUBANESWAR} />;
}
