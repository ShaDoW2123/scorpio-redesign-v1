import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { WEB_DEVELOPMENT_COMPANY_CHENNAI } from "@/data/regional/web-development-company-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: WEB_DEVELOPMENT_COMPANY_CHENNAI.metaTitle,
  description: WEB_DEVELOPMENT_COMPANY_CHENNAI.metaDescription,
  path: WEB_DEVELOPMENT_COMPANY_CHENNAI.slug,
});

export default function WebDevelopmentCompanyInChennaiPage() {
  return <RegionalLandingPage data={WEB_DEVELOPMENT_COMPANY_CHENNAI} />;
}
