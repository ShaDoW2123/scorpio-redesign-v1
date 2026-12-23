import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { DOMAIN_REGISTRATION_BHUBANESWAR } from "@/data/regional/domain-registration-in-bhubaneswar";

export const metadata: Metadata = buildPageMetadata({
  title: DOMAIN_REGISTRATION_BHUBANESWAR.metaTitle,
  description: DOMAIN_REGISTRATION_BHUBANESWAR.metaDescription,
  path: DOMAIN_REGISTRATION_BHUBANESWAR.slug,
});

export default function DomainRegistrationInBhubaneswarPage() {
  return <RegionalLandingPage data={DOMAIN_REGISTRATION_BHUBANESWAR} />;
}
