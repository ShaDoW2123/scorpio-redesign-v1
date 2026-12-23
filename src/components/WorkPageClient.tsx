"use client";

import { useState } from "react";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { VERIFIED_METRICS } from "@/data/scorpio";
import { WORK_CASE_STUDIES } from "@/data/scorpio-pages";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { SmoothMotionController } from "./SmoothMotionController";
import { TestimonialsSection } from "./TestimonialsSection";
import { QuoteSection } from "./QuoteSection";
import { SplitText } from "./reactbits/SplitText";
import "@/app/regional-landing.css";
import "@/app/subpages.css";

type FilterOption = "All" | "SEO" | "Google Ads" | "Institutional & Web";

const FILTERS: FilterOption[] = [
  "All",
  "SEO",
  "Google Ads",
  "Institutional & Web",
];

export function WorkPageClient() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All");
  const [selectedQuoteService, setSelectedQuoteService] =
    useState("SEO Optimization");

  const visibleCases =
    activeFilter === "All"
      ? WORK_CASE_STUDIES
      : WORK_CASE_STUDIES.filter((c) => c.filterGroup === activeFilter);

  return (
    <>
      <SmoothMotionController />
      <a href="#main-content" className="visually-hidden skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        <section className="subpage-hero" aria-labelledby="work-hero-heading">
          <div className="atlas-container">
            <h1 id="work-hero-heading" className="atlas-hero-h1">
              <SplitText text="Selected Client" />{" "}
              <span className="atlas-hero-highlight">Work.</span>
            </h1>
            <p className="subpage-lead">
              <strong>Real work since 1999.</strong> Trusted by Tamil Nadu
              research institutions, higher-education colleges, heritage retail
              brands, hospitality groups, and commercial exporters.
            </p>

            <div className="work-metrics-ledger">
              {VERIFIED_METRICS.map((m) => (
                <div key={m.id} className="work-metric-cell">
                  <strong>{m.value}</strong>
                  <span>{m.label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section
          className="section-shell section-mist"
          aria-labelledby="portfolio-list-heading"
        >
          <div className="atlas-container">
            <div className="section-header-split" data-reveal>
              <h2 id="portfolio-list-heading" className="atlas-h2">
                Verified engagements across industries.
              </h2>
              <p className="section-lead">
                Filter client showcases by core execution channel or explore the
                matching regional service specification.
              </p>
            </div>

            <div
              className="filter-bar"
              role="group"
              aria-label="Filter client work by discipline"
            >
              {FILTERS.map((filter) => {
                const selected = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveFilter(filter)}
                    className={`filter-tab-btn ${selected ? "is-selected" : ""}`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>

            <div className="work-detail-grid" style={{ marginTop: "2rem" }}>
              {visibleCases.map((project, idx) => {
                const isFeatured =
                  visibleCases.length % 2 === 1 && idx === 0;
                return (
                  <article
                    key={project.id}
                    className={`work-card ${isFeatured ? "work-card--featured" : ""}`}
                    data-reveal
                  >
                    <div className="work-media">
                      <img
                        src={project.image}
                        alt={project.alt}
                        width={1248}
                        height={832}
                        loading="lazy"
                      />
                    </div>
                    <div className="work-body">
                      <span className="work-category">{project.category}</span>
                      <h3 className="work-title">{project.name}</h3>
                      <p className="work-summary">{project.summary}</p>
                      <p className="work-outcome-note">{project.outcomeNote}</p>

                      <div className="work-card-actions">
                        <a href={project.serviceHref} className="work-link">
                          <span>{project.serviceLabel}</span>
                          <ArrowRight size={15} aria-hidden="true" />
                        </a>
                        <a
                          href="#quote"
                          onClick={() =>
                            setSelectedQuoteService(
                              project.filterGroup === "Google Ads"
                                ? "Google Ads & PPC"
                                : project.filterGroup === "SEO"
                                  ? "SEO Optimization"
                                  : "Web Design, Hosting, Networking or Staffing"
                            )
                          }
                          className="work-link"
                        >
                          <span>Discuss scope</span>
                          <ArrowUpRight size={15} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <TestimonialsSection />

        <QuoteSection selectedService={selectedQuoteService} />
      </main>

      <SiteFooter variant="subpage" />
    </>
  );
}
