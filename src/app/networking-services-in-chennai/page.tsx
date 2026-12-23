import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { NETWORKING_SERVICES_CHENNAI } from "@/data/regional/networking-services-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: NETWORKING_SERVICES_CHENNAI.metaTitle,
  description: NETWORKING_SERVICES_CHENNAI.metaDescription,
  path: NETWORKING_SERVICES_CHENNAI.slug,
});

export default function NetworkingServicesInChennaiPage() {
  return <RegionalLandingPage data={NETWORKING_SERVICES_CHENNAI} />;
}
