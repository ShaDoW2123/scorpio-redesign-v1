import type { Metadata } from "next";
import { RegionalLandingPage } from "@/components/RegionalLandingPage";
import { buildPageMetadata } from "@/lib/seo";
import { SEARCH_ENGINE_OPTIMIZATION_DATA } from "@/data/regional/search-engine-optimization";

export const metadata: Metadata = buildPageMetadata({
  title: SEARCH_ENGINE_OPTIMIZATION_DATA.metaTitle,
  description: SEARCH_ENGINE_OPTIMIZATION_DATA.metaDescription,
  path: SEARCH_ENGINE_OPTIMIZATION_DATA.slug,
});

export default function SearchEngineOptimizationPage() {
  return <RegionalLandingPage data={SEARCH_ENGINE_OPTIMIZATION_DATA} />;
}
