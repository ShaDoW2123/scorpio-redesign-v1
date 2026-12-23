import type { Metadata } from "next";
import { ArrowRight } from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "@/app/regional-landing.css";
import "@/app/subpages.css";

export const metadata: Metadata = {
  title: "Page Not Found | Scorpio Technologies",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="subpage-hero" aria-labelledby="not-found-heading">
          <div className="atlas-container" style={{ paddingBlock: "4rem 6rem" }}>
            <p
              style={{
                margin: "0 0 1rem",
                fontFamily: '"Geist Mono", ui-monospace, monospace',
                fontSize: "0.8rem",
                letterSpacing: "0.08em",
                textTransform: "uppercase",
                color: "#5e1116",
              }}
            >
              Error 404
            </p>
            <h1 id="not-found-heading" className="atlas-hero-h1">
              Page not{" "}
              <span className="atlas-hero-highlight">found.</span>
            </h1>
            <p className="subpage-lead">
              The page you requested may have moved during our site redesign. Use
              the links below to jump back to our main sections or regional
              service directory.
            </p>

            <div className="atlas-cta-row" style={{ marginTop: "2rem" }}>
              <a href="/" className="atlas-primary-cta hero-cta-quote">
                <span className="pill-cta-label">Back to Home</span>
                <span className="pill-cta-arrow" aria-hidden="true">
                  <ArrowRight size={16} strokeWidth={2.2} />
                </span>
              </a>

              <a href="/work" className="atlas-inline-link">
                <span>Selected Work</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <a href="/seo-services-in-chennai" className="atlas-inline-link">
                <span>SEO Services</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>

              <a href="/contact" className="atlas-inline-link">
                <span>Contact Us</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter variant="subpage" />
    </>
  );
}
