import type { Metadata } from "next";
import { ContactPageClient } from "@/components/ContactPageClient";
import {
  buildBreadcrumbJsonLd,
  buildPageMetadata,
  safeJsonLd,
} from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact & Request a Free Quote | Scorpio Technologies Chennai",
  description:
    "Contact Scorpio's Technologies India Pvt Ltd in Kodambakkam, Chennai. Call +91 97104 45243, email info@scorpiotechnologies.com, or request a tailored quote.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: safeJsonLd(
            buildBreadcrumbJsonLd([
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ])
          ),
        }}
      />
      <ContactPageClient />
    </>
  );
}
