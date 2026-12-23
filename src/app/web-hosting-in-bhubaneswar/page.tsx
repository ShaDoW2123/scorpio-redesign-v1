import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { WEB_HOSTING_BHUBANESWAR } from "@/data/regional/web-hosting-in-bhubaneswar";

export const metadata: Metadata = buildPageMetadata({
  title: WEB_HOSTING_BHUBANESWAR.metaTitle,
  description: WEB_HOSTING_BHUBANESWAR.metaDescription,
  path: WEB_HOSTING_BHUBANESWAR.slug,
});

export default function WebHostingInBhubaneswarPage() {
  return <RegionalLandingPage data={WEB_HOSTING_BHUBANESWAR} />;
}
