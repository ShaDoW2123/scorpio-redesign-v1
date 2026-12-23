import type { Metadata, Viewport } from "next";
import { COMPANY_INFO } from "@/data/scorpio";
import {
  SITE_URL,
  buildLocalBusinessJsonLd,
  buildWebSiteJsonLd,
  safeJsonLd,
} from "@/lib/seo";
import {
  SPLASH_BOOTSTRAP_SCRIPT,
  SPLASH_CRITICAL_CSS,
} from "@/lib/splash";
import "./globals.css";
import "../components/motion/motion.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#141414",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Scorpio Technologies | Digital Marketing & SEO Since 1999",
  description:
    "Scorpio's Technologies India Pvt Ltd — Search Engine Optimization, Google Ads / PPC, and Social Media Marketing from Chennai since 1999.",
  applicationName: COMPANY_INFO.brandName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: COMPANY_INFO.brandName,
    url: SITE_URL,
    title: "Scorpio Technologies | Digital Marketing & SEO Since 1999",
    description:
      "Search Engine Optimization, Google Ads / PPC, Social Media Marketing, custom web design, hosting, networking, and staffing from Chennai since 1999.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Scorpio Technologies | Digital Marketing & SEO Since 1999",
    description:
      "SEO, Google Ads, Social Media, custom web design, hosting, networking, and staffing from Chennai since 1999.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const orgLd = buildLocalBusinessJsonLd();
  const siteLd = buildWebSiteJsonLd();

  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <style
          id="scorpio-splash-css"
          dangerouslySetInnerHTML={{ __html: SPLASH_CRITICAL_CSS }}
        />
        <script
          id="scorpio-splash-js"
          dangerouslySetInnerHTML={{ __html: SPLASH_BOOTSTRAP_SCRIPT }}
        />
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: safeJsonLd({
              "@context": "https://schema.org",
              "@graph": [orgLd, siteLd],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
