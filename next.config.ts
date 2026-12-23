import type { NextConfig } from "next";

const WORKING_SHEET_SLUGS = [
  "website-design-in-chennai",
  "web-development-company-in-chennai",
  "web-page-design-in-chennai",
  "website-design-company-in-chennai",
  "responsive-web-design-in-chennai",
  "best-website-design-company-in-bhubaneswar",
  "web-design-company-in-bhubaneswar",
  "search-engine-optimization",
  "seo-services-in-chennai",
  "best-seo-company-in-chennai",
  "best-digital-marketing-company-in-chennai",
  "digital-marketing-services-in-chennai",
  "seo-services-in-bhubaneswar",
  "best-seo-company-in-bhubaneswar",
  "best-digital-marketing-company-in-bhubaneswar",
  "best-web-hosting-in-chennai",
  "domain-hosting-in-chennai",
  "web-hosting-in-bhubaneswar",
  "domain-registration-in-chennai",
  "domain-registration-in-bhubaneswar",
  "networking-services-in-chennai",
  "networking-services-in-bhubaneswar",
  "staffing-solution-in-chennai",
  "staffing-solution-in-bhubaneswar",
];

const LEGACY_CORE_REDIRECTS = [
  { source: "/about.php", destination: "/about" },
  { source: "/blog.php", destination: "/blog" },
  { source: "/contact.php", destination: "/contact" },
  { source: "/index.php", destination: "/" },
  { source: "/home", destination: "/" },
  { source: "/home.php", destination: "/" },
  { source: "/work.php", destination: "/work" },
  { source: "/portfolio", destination: "/work" },
  { source: "/portfolio.php", destination: "/work" },
  { source: "/services", destination: "/#services" },
  { source: "/services.php", destination: "/#services" },
  { source: "/seo", destination: "/search-engine-optimization" },
  { source: "/web-design", destination: "/website-design-in-chennai" },
];

const SECURITY_HEADERS = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Permissions-Policy",
    value: "camera=(), geolocation=(), microphone=()",
  },
  {
    key: "Cross-Origin-Opener-Policy",
    value: "same-origin-allow-popups",
  },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; object-src 'none'; base-uri 'self';",
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: SECURITY_HEADERS,
      },
    ];
  },
  async redirects() {
    return [
      ...WORKING_SHEET_SLUGS.map((slug) => ({
        source: `/${slug}.php`,
        destination: `/${slug}`,
        permanent: true,
      })),
      ...LEGACY_CORE_REDIRECTS.map((entry) => ({
        source: entry.source,
        destination: entry.destination,
        permanent: true,
      })),
    ];
  },
};

export default nextConfig;
