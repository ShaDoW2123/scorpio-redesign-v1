import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { SEO_SERVICES_BHUBANESWAR } from "@/data/regional/seo-services-in-bhubaneswar";

export const metadata: Metadata = buildPageMetadata({
  title: SEO_SERVICES_BHUBANESWAR.metaTitle,
  description: SEO_SERVICES_BHUBANESWAR.metaDescription,
  path: SEO_SERVICES_BHUBANESWAR.slug,
});

export default function SeoServicesInBhubaneswarPage() {
  return <RegionalLandingPage data={SEO_SERVICES_BHUBANESWAR} />;
}
