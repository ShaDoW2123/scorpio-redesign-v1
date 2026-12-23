import type { Metadata } from "next";
import { BlogPageClient } from "@/components/BlogPageClient";
import {
  SITE_URL,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  safeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Blog & Digital Marketing Insights | Scorpio Technologies",
  description:
    "Practical insights on SEO rankings, Google Discover optimization, responsive web development, brand logos, YouTube growth, and social media strategy from Chennai.",
  path: "/blog",
});

export default function BlogPage() {
  const blogLd = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ]),
      {
        "@type": "Blog",
        name: "Scorpio News & Insights",
        url: `${SITE_URL}/blog`,
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(blogLd) }}
      />
      <BlogPageClient />
    </>
  );
}
