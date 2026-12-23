import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { BEST_WEB_HOSTING_CHENNAI } from "@/data/regional/best-web-hosting-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: BEST_WEB_HOSTING_CHENNAI.metaTitle,
  description: BEST_WEB_HOSTING_CHENNAI.metaDescription,
  path: BEST_WEB_HOSTING_CHENNAI.slug,
});

export default function BestWebHostingInChennaiPage() {
  return <RegionalLandingPage data={BEST_WEB_HOSTING_CHENNAI} />;
}
