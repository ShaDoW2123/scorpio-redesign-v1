import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { STAFFING_SOLUTION_CHENNAI } from "@/data/regional/staffing-solution-in-chennai";

export const metadata: Metadata = buildPageMetadata({
  title: STAFFING_SOLUTION_CHENNAI.metaTitle,
  description: STAFFING_SOLUTION_CHENNAI.metaDescription,
  path: STAFFING_SOLUTION_CHENNAI.slug,
});

export default function StaffingSolutionInChennaiPage() {
  return <RegionalLandingPage data={STAFFING_SOLUTION_CHENNAI} />;
}
