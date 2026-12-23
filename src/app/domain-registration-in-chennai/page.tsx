import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { DOMAIN_REGISTRATION_CHENNAI } from "@/data/regional/domain-registration-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: DOMAIN_REGISTRATION_CHENNAI.metaTitle,
  description: DOMAIN_REGISTRATION_CHENNAI.metaDescription,
  path: DOMAIN_REGISTRATION_CHENNAI.slug,
});

export default function DomainRegistrationInChennaiPage() {
  return <RegionalLandingPage data={DOMAIN_REGISTRATION_CHENNAI} />;
}
