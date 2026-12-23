import type { MetadataRoute } from "next";
import { LIVE_REGIONAL_SERVICES } from "@/data/regional/nav";
import { SITE_URL } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-23");

  const coreRoutes: MetadataRoute.Sitemap = [
    {
      url: `${SITE_URL}/`,
      lastModified,
      changeFrequency: "weekly",
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/work`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/about`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
  ];

  const regionalRoutes: MetadataRoute.Sitemap = LIVE_REGIONAL_SERVICES.map(
    (entry) => ({
      url: `${SITE_URL}${entry.slug}`,
      lastModified,
      changeFrequency: "monthly",
      priority: entry.slug === "/search-engine-optimization" ? 0.9 : 0.85,
    })
  );

  return [...coreRoutes, ...regionalRoutes];
}
