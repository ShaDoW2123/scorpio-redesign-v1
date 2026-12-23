import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { SEO_SERVICES_CHENNAI } from "@/data/regional/seo-services-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: SEO_SERVICES_CHENNAI.metaTitle,
  description: SEO_SERVICES_CHENNAI.metaDescription,
  path: SEO_SERVICES_CHENNAI.slug,
});

export default function SeoServicesInChennaiPage() {
  return <RegionalLandingPage data={SEO_SERVICES_CHENNAI} />;
}
