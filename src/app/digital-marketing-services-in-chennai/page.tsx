import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { DIGITAL_MARKETING_SERVICES_CHENNAI } from "@/data/regional/digital-marketing-services-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: DIGITAL_MARKETING_SERVICES_CHENNAI.metaTitle,
  description: DIGITAL_MARKETING_SERVICES_CHENNAI.metaDescription,
  path: DIGITAL_MARKETING_SERVICES_CHENNAI.slug,
});

export default function DigitalMarketingServicesInChennaiPage() {
  return <RegionalLandingPage data={DIGITAL_MARKETING_SERVICES_CHENNAI} />;
}
