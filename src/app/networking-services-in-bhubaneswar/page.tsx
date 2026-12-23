import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { NETWORKING_SERVICES_BHUBANESWAR } from "@/data/regional/networking-services-in-bhubaneswar";

export const metadata: Metadata = buildPageMetadata({
  title: NETWORKING_SERVICES_BHUBANESWAR.metaTitle,
  description: NETWORKING_SERVICES_BHUBANESWAR.metaDescription,
  path: NETWORKING_SERVICES_BHUBANESWAR.slug,
});

export default function NetworkingServicesInBhubaneswarPage() {
  return <RegionalLandingPage data={NETWORKING_SERVICES_BHUBANESWAR} />;
}
