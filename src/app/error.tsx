"use client";

import { useEffect } from "react";
import { COMPANY_INFO } from "@/data/scorpio";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import "@/app/regional-landing.css";
import "@/app/subpages.css";

export default function ErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void error;
  }, [error]);

  return (
    <>
      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="subpage-hero" aria-labelledby="error-heading">
          <div className="atlas-container" style={{ paddingBlock: "4rem 6rem" }}>
            <h1 id="error-heading" className="atlas-hero-h1">
              Something went{" "}
              <span className="atlas-hero-highlight">wrong.</span>
            </h1>
            <p className="subpage-lead">
              We hit an unexpected issue loading this view. Try refreshing the
              page, or reach our Chennai team directly at{" "}
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                style={{ color: "inherit", textDecoration: "underline" }}
              >
                {COMPANY_INFO.email}
              </a>{" "}
              or{" "}
              <a
                href="tel:+919710445243"
                style={{ color: "inherit", textDecoration: "underline" }}
              >
                +91 97104 45243
              </a>
              .
            </p>
            <div className="atlas-cta-row" style={{ marginTop: "2rem" }}>
              <button
                type="button"
                onClick={reset}
                className="atlas-primary-cta hero-cta-quote"
                style={{ border: 0, cursor: "pointer" }}
              >
                <span className="pill-cta-label">Try again</span>
              </button>
              <a href="/" className="atlas-inline-link">
                <span>Return home</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <SiteFooter variant="subpage" />
    </>
  );
}
