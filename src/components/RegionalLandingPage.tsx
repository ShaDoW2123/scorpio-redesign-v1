"use client";

import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BarChart3,
  Check,
  Code2,
  Cpu,
  FileCheck2,
  Globe,
  LayoutGrid,
  Palette,
  Search,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Users,
} from "lucide-react";
import {
  COMPANY_INFO,
  HERO_CAROUSEL_CARDS,
  SHOWCASE_PROJECTS,
  VERIFIED_METRICS,
} from "@/data/scorpio";
import { LIVE_REGIONAL_SERVICES } from "@/data/regional/nav";
import type { RegionalPageData, StageIconKind } from "@/data/regional/types";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { SmoothMotionController } from "./SmoothMotionController";
import { TestimonialsSection } from "./TestimonialsSection";
import { ChatStyleFaq, type ChatFaqItem } from "./motion/ChatStyleFaq";
import { BrandCta } from "./motion/BrandCta";
import { PerspectiveShowcaseStrip } from "./motion/PerspectiveShowcaseStrip";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildServiceJsonLd,
  safeJsonLd,
} from "@/lib/seo";
import { SplitText } from "./reactbits/SplitText";
import { SpotlightCard } from "./reactbits/SpotlightCard";
import { Magnet } from "./reactbits/Magnet";
import { CountUp } from "./reactbits/CountUp";
import "@/app/regional-landing.css";

interface RegionalLandingPageProps {
  data: RegionalPageData;
}

function StageIcon({ kind }: { kind: StageIconKind }) {
  const props = { size: 20, strokeWidth: 1.9, "aria-hidden": true as const };
  switch (kind) {
    case "code":
      return <Code2 {...props} />;
    case "layout":
      return <LayoutGrid {...props} />;
    case "palette":
      return <Palette {...props} />;
    case "sliders":
      return <SlidersHorizontal {...props} />;
    case "search":
      return <Search {...props} />;
    case "barChart":
      return <BarChart3 {...props} />;
    case "server":
      return <Server {...props} />;
    case "shield":
      return <ShieldCheck {...props} />;
    case "globe":
      return <Globe {...props} />;
    case "users":
      return <Users {...props} />;
    case "cpu":
      return <Cpu {...props} />;
    case "fileCheck":
      return <FileCheck2 {...props} />;
  }
}

function parseMetricNumber(val: string): { num: number; suffix: string } {
  const match = val.match(/^(\d+)(.*)$/);
  if (!match) return { num: 0, suffix: val };
  return { num: Number(match[1]), suffix: match[2] };
}

export function RegionalLandingPage({ data }: RegionalLandingPageProps) {
  const plateIds = data.proofPlateIds ?? ["garc", "hayagrivas"];
  const proofPlates = plateIds
    .map((id) => SHOWCASE_PROJECTS.find((p) => p.id === id))
    .filter((p): p is (typeof SHOWCASE_PROJECTS)[number] => Boolean(p));

  const currentIdx = LIVE_REGIONAL_SERVICES.findIndex(
    (item) => item.slug === data.slug
  );
  const prevService =
    currentIdx > 0
      ? LIVE_REGIONAL_SERVICES[currentIdx - 1]
      : LIVE_REGIONAL_SERVICES[LIVE_REGIONAL_SERVICES.length - 1];
  const nextService =
    currentIdx >= 0 && currentIdx < LIVE_REGIONAL_SERVICES.length - 1
      ? LIVE_REGIONAL_SERVICES[currentIdx + 1]
      : LIVE_REGIONAL_SERVICES[0];

  const currentEntry = LIVE_REGIONAL_SERVICES[currentIdx];
  const areaServed = data.slug.includes("bhubaneswar")
    ? "Bhubaneswar, Odisha, India"
    : data.slug.includes("chennai")
      ? "Chennai, Tamil Nadu, India"
      : "India";

  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      buildBreadcrumbJsonLd([
        { name: "Home", path: "/" },
        {
          name: currentEntry?.shortLabel || data.quoteOption,
          path: data.slug,
        },
      ]),
      buildServiceJsonLd({
        name: currentEntry?.shortLabel || data.quoteOption,
        description: data.metaDescription,
        path: data.slug,
        areaServed,
      }),
      buildFaqJsonLd(data.faqs),
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(structuredData) }}
      />
      <SmoothMotionController />
      <a href="#main-content" className="visually-hidden skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        {/* 1. Atlas UX Clean Editorial Hero with React Bits SplitText + Magnet CTA */}
        <section className="atlas-hero" aria-labelledby="hero-heading">
          <div className="atlas-container">
            <a href="/#services" className="atlas-back-link">
              <ArrowLeft size={16} aria-hidden="true" />
              <span>All services</span>
            </a>

            <h1 id="hero-heading" className="atlas-hero-h1">
              <SplitText text={data.heroTitle} />{" "}
              <span className="atlas-hero-highlight">{data.heroHighlight}</span>
            </h1>

            <p className="atlas-meta-sub">{data.stageCode}</p>

            <p className="atlas-hero-lead">
              <strong>{data.heroLeadBold}</strong> {data.heroLead}
            </p>

            <div className="atlas-cta-row">
              <Magnet>
                <a href="#quote" className="atlas-primary-cta hero-cta-quote">
                  <span className="pill-cta-label">{data.heroPrimaryCta}</span>
                  <span className="pill-cta-arrow" aria-hidden="true">
                    <ArrowRight size={16} strokeWidth={2.2} />
                  </span>
                </a>
              </Magnet>

              <a
                href={COMPANY_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="atlas-inline-link"
              >
                <span>WhatsApp +91 97104 45243</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        {/* 2. Why This Matters / Live Site Overview */}
        <section
          className="atlas-context-band"
          aria-labelledby="context-heading"
        >
          <div className="atlas-container">
            <div data-reveal>
              <h2 id="context-heading" className="atlas-h2">
                {data.contextHeading}
              </h2>
              <span className="atlas-subtag">{data.contextSubtitle}</span>
            </div>

            <div className="atlas-prose-list" data-reveal>
              {data.contextParagraphs.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </section>

        {/* 3. Dark Rounded Stage Card Deck (React Bits SpotlightCard row) */}
        <section
          className="atlas-dark-wrap"
          aria-labelledby="stage-deck-heading"
        >
          <div className="atlas-dark-panel">
            <div data-reveal>
              <h2 id="stage-deck-heading" className="atlas-h2-light">
                {data.deckHeading}
              </h2>
              <span className="atlas-subtag-lime">{data.deckSubtitle}</span>
            </div>

            <div className="atlas-deck-grid">
              {data.deckCards.map((card) => (
                <SpotlightCard key={card.title} className="atlas-deck-card">
                  <span className="atlas-icon-badge" aria-hidden="true">
                    <StageIcon kind={card.icon} />
                  </span>
                  <h3 className="atlas-deck-title">{card.title}</h3>
                  <p className="atlas-deck-desc">{card.detail}</p>
                </SpotlightCard>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Asymmetric Deliverables Checklist & Tools Split */}
        <section
          className="atlas-deliverables-band"
          aria-labelledby="deliverables-heading"
        >
          <div className="atlas-container">
            <div data-reveal>
              <h2 id="deliverables-heading" className="atlas-h2">
                {data.deliverablesHeading}
              </h2>
              <span className="atlas-subtag">{data.deliverablesSubtitle}</span>
            </div>

            <div className="atlas-deliverables-split">
              <ul
                className="atlas-check-grid"
                aria-label={`${data.heroTitle} deliverables`}
              >
                {data.deliverables.map((item) => (
                  <li key={item} className="atlas-check-item" data-reveal>
                    <span className="atlas-check-dot" aria-hidden="true">
                      <Check size={14} strokeWidth={2.6} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <aside className="atlas-tools-col" data-reveal>
                <div>
                  <h3 className="atlas-meta-label">{data.toolsHeading}</h3>
                  <ul className="atlas-tools-list">
                    {data.tools.map((tool) => (
                      <li key={tool} className="atlas-tool-pill">
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="atlas-meta-label">{data.scopeMetaHeading}</h3>
                  <p className="atlas-scope-value">{data.scopeMetaValue}</p>
                </div>

                <div className="atlas-stat-mini-grid">
                  {VERIFIED_METRICS.map((m) => {
                    const parsed = parseMetricNumber(m.value);
                    return (
                      <div key={m.id} className="atlas-stat-mini">
                        <strong>
                          <CountUp target={parsed.num} suffix={parsed.suffix} />
                        </strong>
                        <span>{m.label}</span>
                      </div>
                    );
                  })}
                </div>
              </aside>
            </div>
          </div>
        </section>

        {/* 6. Cross-Service Dark Pill Switcher & Previous/Next Cards */}
        <section
          className="atlas-cross-wrap"
          aria-labelledby="cross-services-heading"
        >
          <div className="atlas-cross-card" data-reveal>
            <h2 id="cross-services-heading" className="atlas-h2-light">
              Full Scorpio service directory across Chennai &amp; Bhubaneswar.
            </h2>
            <p className="atlas-cross-desc">
              Explore all 24 Chennai and Bhubaneswar pages covering web design,
              development, SEO, digital marketing, hosting, domains, networking,
              and staffing delivered from one dedicated studio.
            </p>

            <div className="atlas-stage-pills-row">
              <ul
                role="list"
                className="atlas-stage-pills"
                aria-label="All 24 regional SEO services"
              >
                {LIVE_REGIONAL_SERVICES.map((svc) => {
                  const isCurrent = svc.slug === data.slug;
                  return (
                    <li key={svc.slug}>
                      <a
                        href={svc.slug}
                        className={`atlas-stage-pill ${
                          isCurrent ? "is-current" : ""
                        }`}
                        aria-current={isCurrent ? "page" : undefined}
                      >
                        {svc.indexLabel} · {svc.shortLabel}
                      </a>
                    </li>
                  );
                })}
              </ul>

              <a href="/" className="atlas-all-services-link">
                <span>See main homepage</span>
                <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>

          <nav
            className="atlas-pagers"
            aria-label="Previous and next regional services"
          >
            <a href={prevService.slug} className="atlas-pager-card">
              <ArrowLeft size={20} aria-hidden="true" />
              <div>
                <span className="atlas-pager-dir">Previous Service</span>
                <span className="atlas-pager-title">
                  {prevService.shortLabel}
                </span>
              </div>
            </a>

            <a href={nextService.slug} className="atlas-pager-card is-next">
              <div>
                <span className="atlas-pager-dir">Next Service</span>
                <span className="atlas-pager-title">
                  {nextService.shortLabel}
                </span>
              </div>
              <ArrowRight size={20} aria-hidden="true" />
            </a>
          </nav>
        </section>

        {/* 7. Selected Verified Client Proof */}
        <section
          className="atlas-showcase-band"
          aria-labelledby="regional-proof-heading"
        >
          <div className="atlas-container">
            <div data-reveal>
              <h2 id="regional-proof-heading" className="atlas-h2">
                Real client work delivered by our Chennai team.
              </h2>
              <span className="atlas-subtag">
                VERIFIED CLIENT PORTFOLIO · SINCE 1999
              </span>
            </div>

            <div className="atlas-showcase-grid">
              {proofPlates.map((project) => (
                <article key={project.id} className="work-card" data-reveal>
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
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <TestimonialsSection />

        {/* Stacked Folder FAQ Accordion (after Testimonials, matching homepage order) */}
        <ChatStyleFaq
          id="faq"
          eyebrow="FAQ"
          heading={data.faqHeading}
          subheading={`${data.faqLead} Call`}
          brandSenderName="Scorpio"
          items={data.faqs.map(
            (faq, idx): ChatFaqItem => ({
              id: faq.id,
              number: String(idx + 1).padStart(2, "0"),
              question: faq.question,
              answer: faq.answer,
            })
          )}
          defaultOpenId={
            data.faqs.find((f) => f.defaultOpen)?.id || data.faqs[0]?.id
          }
          phoneLabel="+91 97104 45243"
          phoneHref="tel:+919710445243"
        />

        {/* Scroll-Expanding Brand CTA + Curved 3D Showcase Strip (matches homepage) */}
        <BrandCta
          id="quote"
          brandLeft="Scorpio"
          brandRight="Technologies"
          showLogo={false}
          ruleLeft="Digital marketing studio"
          ruleRight="From audit to growth"
          headingLine1="Ready to grow?"
          headingLine2Prefix="Let's"
          rotatingWords={["rank it.", "build it.", "launch it."]}
          tagLabel="Brands we've worked with"
          tagMore="+5"
          bodyText="Book a free consultation or quote. No commitment. We reply within 24 hours."
          primaryCtaLabel="Get a free quote"
          primaryCtaHref={`/contact?service=${encodeURIComponent(data.quoteOption)}#quote`}
          secondaryCtaLabel="WhatsApp us"
          stripSlot={
            <PerspectiveShowcaseStrip cards={HERO_CAROUSEL_CARDS.slice(0, 10)} />
          }
        />
      </main>

      <SiteFooter variant="subpage" />
    </>
  );
}
