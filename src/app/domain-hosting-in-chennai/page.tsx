import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { DOMAIN_HOSTING_CHENNAI } from "@/data/regional/domain-hosting-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: DOMAIN_HOSTING_CHENNAI.metaTitle,
  description: DOMAIN_HOSTING_CHENNAI.metaDescription,
  path: DOMAIN_HOSTING_CHENNAI.slug,
});

export default function DomainHostingInChennaiPage() {
  return <RegionalLandingPage data={DOMAIN_HOSTING_CHENNAI} />;
}
