import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { STAFFING_SOLUTION_BHUBANESWAR } from "@/data/regional/staffing-solution-in-bhubaneswar";

export const metadata: Metadata = buildPageMetadata({
  title: STAFFING_SOLUTION_BHUBANESWAR.metaTitle,
  description: STAFFING_SOLUTION_BHUBANESWAR.metaDescription,
  path: STAFFING_SOLUTION_BHUBANESWAR.slug,
});

export default function StaffingSolutionInBhubaneswarPage() {
  return <RegionalLandingPage data={STAFFING_SOLUTION_BHUBANESWAR} />;
}
