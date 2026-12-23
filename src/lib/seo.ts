import type { Metadata } from "next";
import { COMPANY_INFO } from "@/data/scorpio";

export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  "https://www.scorpiotechnologies.com"
).replace(/\/+$/, "");

export function normalizeMetaTitle(title: string): string {
  const cleaned = title.replace(/\s+/g, " ").trim();
  if (cleaned.length <= 68) return cleaned;
  // Drop redundant brand suffix so titles stay <= 68 chars for SERPs
  const withoutBrand = cleaned
    .replace(/\s*[—|-]\s*Scorpio(?:\s+Technologies)?$/i, "")
    .trim();
  if (withoutBrand.length <= 68 && withoutBrand.length >= 28) {
    return withoutBrand;
  }
  const cut = withoutBrand.slice(0, 65);
  const lastSpace = cut.lastIndexOf(" ");
  return lastSpace > 36 ? cut.slice(0, lastSpace).replace(/[|—,:;\s-]+$/, "") : cut;
}

export function normalizeMetaDescription(description: string): string {
  const cleaned = description.replace(/\s+/g, " ").trim();
  if (cleaned.length <= 165) return cleaned;
  const cut = cleaned.slice(0, 162);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 120 ? cut.slice(0, lastSpace) : cut).replace(/[,;:\s]+$/, "")}.`;
}

export function buildPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const canonicalPath = path === "/" ? "/" : `/${path.replace(/^\/+|\/+$/g, "")}`;
  const normalizedTitle = normalizeMetaTitle(title);
  const normalizedDescription = normalizeMetaDescription(description);
  const absoluteUrl = `${SITE_URL}${canonicalPath}`;

  return {
    title: normalizedTitle,
    description: normalizedDescription,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: "website",
      locale: "en_IN",
      siteName: COMPANY_INFO.brandName,
      url: absoluteUrl,
      title: normalizedTitle,
      description: normalizedDescription,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${COMPANY_INFO.brandName} — Digital Marketing, SEO & Custom Web Studio`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: normalizedTitle,
      description: normalizedDescription,
      images: ["/opengraph-image"],
    },
    other: {
      "geo.region": canonicalPath.includes("bhubaneswar") ? "IN-OR" : "IN-TN",
      "geo.placename": canonicalPath.includes("bhubaneswar")
        ? "Bhubaneswar, Odisha"
        : "Chennai, Tamil Nadu",
    },
  };
}

export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function buildWebSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    name: COMPANY_INFO.brandName,
    url: SITE_URL,
    inLanguage: "en-IN",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function buildFaqJsonLd(
  items: ReadonlyArray<{ question: string; answer: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function buildBreadcrumbJsonLd(
  items: ReadonlyArray<{ name: string; path: string }>
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };
}

export function buildServiceJsonLd({
  name,
  description,
  path,
  areaServed,
}: {
  name: string;
  description: string;
  path: string;
  areaServed: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: `${SITE_URL}${path}`,
    provider: { "@id": `${SITE_URL}/#organization` },
    areaServed: {
      "@type": "AdministrativeArea",
      name: areaServed,
    },
  };
}

export function buildLocalBusinessJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_URL}/#organization`,
    name: COMPANY_INFO.legalName,
    alternateName: COMPANY_INFO.brandName,
    url: SITE_URL,
    foundingDate: String(COMPANY_INFO.founded),
    email: COMPANY_INFO.email,
    telephone: "+91-97104-45243",
    priceRange: "$$",
    address: {
      "@type": "PostalAddress",
      streetAddress:
        "No:6, B Block, 4th & 2nd Floor, Lakshmi Towers, 93 Arcot Road, Kodambakkam",
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      postalCode: "600024",
      addressCountry: "IN",
    },
    areaServed: [
      { "@type": "City", name: "Chennai" },
      { "@type": "City", name: "Bhubaneswar" },
      { "@type": "Country", name: "India" },
    ],
    sameAs: COMPANY_INFO.socials.map((s) => s.href),
    contactPoint: COMPANY_INFO.phones.map((p) => ({
      "@type": "ContactPoint",
      telephone: p.href.replace("tel:", ""),
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Tamil"],
    })),
  };
}
