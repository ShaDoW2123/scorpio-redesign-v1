"use client";

import { useMemo, useState } from "react";
import {
  CORE_SERVICES,
  FAQS,
  HERO_CAROUSEL_CARDS,
  PHASE_TWO_PILLARS,
  PROCESS_STEPS,
  SHOWCASE_PROJECTS,
  TESTIMONIALS,
} from "@/data/scorpio";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { SmoothMotionController } from "./SmoothMotionController";
import { HeroShowcase } from "./motion/HeroShowcase";
import { BrandLogoMarquee } from "./motion/BrandLogoMarquee";
import { BrandCta } from "./motion/BrandCta";
import { PerspectiveShowcaseStrip } from "./motion/PerspectiveShowcaseStrip";
import {
  InteractiveFolderGrid,
  type FolderProjectItem,
} from "./motion/InteractiveFolderGrid";
import {
  HoverRevealServices,
  type ServiceRowItem,
} from "./motion/HoverRevealServices";
import { ServicePreviewVisual } from "./motion/ServicePreviewVisual";
import {
  ScrollProcessPath,
  type ProcessStepItem,
} from "./motion/ScrollProcessPath";
import {
  ScrollExpandingTestimonials,
  type TestimonialItem,
} from "./motion/ScrollExpandingTestimonials";
import { ScrollWordReveal } from "./motion/ScrollWordReveal";
import {
  CareAndGrowthCards,
  type ScannerStatusPair,
} from "./motion/CareAndGrowthCards";
import { ChatStyleFaq, type ChatFaqItem } from "./motion/ChatStyleFaq";

const SERVICE_ROUTE_MAP: Record<string, string> = {
  "web-design": "/website-design-in-chennai",
  "web-dev": "/web-development-company-in-chennai",
  seo: "/search-engine-optimization",
  ppc: "/digital-marketing-services-in-chennai",
  smo: "/best-digital-marketing-company-in-chennai",
  hosting: "/best-web-hosting-in-chennai",
  networking: "/networking-services-in-chennai",
  staffing: "/staffing-solution-in-chennai",
};

const SCANNER_STATUS_PAIRS: ScannerStatusPair[] = [
  {
    service: "Hosting",
    pendingLabel: "Setting up",
    completedLabel: "Live",
  },
  {
    service: "Updates",
    pendingLabel: "Pending",
    completedLabel: "Installed",
  },
  {
    service: "Security",
    pendingLabel: "Scanning",
    completedLabel: "Protected",
  },
  {
    service: "SEO Audit",
    pendingLabel: "Scheduled",
    completedLabel: "Healthy",
  },
  {
    service: "Support",
    pendingLabel: "New request",
    completedLabel: "Answered",
  },
];

export function HomepageClient() {
  const [selectedService, setSelectedService] = useState("SEO Optimization");

  const handleSelectService = (serviceOption: string) => {
    setSelectedService(serviceOption);
  };

  const heroCards = HERO_CAROUSEL_CARDS;

  // Feature 02 Folder Projects (paired with Hero Carousel studio screens)
  const folderProjects: FolderProjectItem[] = useMemo(() => {
    const byId = new Map(SHOWCASE_PROJECTS.map((p) => [p.id, p]));
    const garc = byId.get("garc");
    const hayagrivas = byId.get("hayagrivas");
    const tgi = byId.get("tgi");
    const srk = byId.get("srk");

    return [
      {
        id: "garc",
        title: garc?.name || "Global Automotive Research Centre (GARC)",
        subtitle: "Institutional & Automotive R&D · Chennai",
        year: "Chennai",
        href: "/work",
        previewImages: [
          "/assets/hero/card-01.avif",
          "/assets/hero/card-04.avif",
          "/assets/hero/card-05.avif",
        ],
        cardBackgrounds: ["#D5D5D5", "#1F2226", "#DDE4DF"],
      },
      {
        id: "hayagrivas",
        title: hayagrivas?.name || "Hayagrivas Silk House",
        subtitle: "Heritage Retail & SEO · Chennai",
        year: "SEO",
        href: "/work",
        previewImages: [
          "/assets/hero/card-09.avif",
          "/assets/hero/card-03-v2.avif",
          "/assets/hero/card-08.avif",
        ],
        cardBackgrounds: ["#E3DDD8", "#181A1F", "#E6EBE7"],
      },
      {
        id: "tgi",
        title: tgi?.name || "TGI Hotels",
        subtitle: "Hospitality & Google Ads · Chennai",
        year: "PPC",
        href: "/work",
        previewImages: [
          "/assets/hero/card-12-v1.avif",
          "/assets/hero/card-11.avif",
          "/assets/hero/card-10.avif",
        ],
        cardBackgrounds: ["#E1E5E2", "#1A1F24", "#D8E0DC"],
      },
      {
        id: "srk",
        title: srk?.name || "SRK International",
        subtitle: "Commercial SEO · First-Page SERP",
        year: "SERP",
        href: "/work",
        previewImages: [
          "/assets/hero/card-06-v2.avif",
          "/assets/hero/card-13-v1.avif",
          "/assets/hero/card-07-v2.avif",
        ],
        cardBackgrounds: ["#DAE2DE", "#1C1F22", "#E4EAE6"],
      },
    ];
  }, []);

  // Feature 03 Hover-Reveal Services (8 clean Atlas-aligned offerings)
  const hoverServices: ServiceRowItem[] = useMemo(
    () =>
      CORE_SERVICES.map((svc, idx) => ({
        index: String(idx + 1).padStart(2, "0"),
        title: svc.title,
        subtitle: svc.subtitle,
        description: svc.description,
        tags: svc.tags,
        highlightedTag: svc.id === "ppc" ? "Direct Enquiries" : undefined,
        href: SERVICE_ROUTE_MAP[svc.id] || "#quote",
        previewVisual: <ServicePreviewVisual id={svc.id} />,
      })),
    []
  );

  // Feature 04 Process Path Steps
  const processPathSteps: ProcessStepItem[] = useMemo(
    () =>
      PROCESS_STEPS.map((item) => ({
        number: item.step,
        title: item.title,
        description: item.detail,
      })),
    []
  );

  // Feature 06 Expanding Sticky Testimonials
  const expandingTestimonials: TestimonialItem[] = useMemo(
    () =>
      TESTIMONIALS.map((t) => ({
        id: t.id,
        quote: t.quote,
        authorName: t.name,
        roleAndCompany: `${t.organization} · ${t.channel}`,
        projectHref: "#quote",
        projectLabel: "Request a similar campaign",
      })),
    []
  );

  // Feature 09 Chat-Style FAQ
  const chatFaqItems: ChatFaqItem[] = useMemo(
    () =>
      FAQS.map((faq, idx) => ({
        id: faq.id,
        number: String(idx + 1).padStart(2, "0"),
        question: faq.question,
        answer: faq.answer,
      })),
    []
  );

  return (
    <>
      <SmoothMotionController />
      <a href="#main-content" className="visually-hidden skip-link">
        Skip to main content
      </a>

      <SiteHeader />

      <main id="main-content" tabIndex={-1}>
        {/* Feature 01: Rotating Highlight Hero + Center-Focus Dynamic-Scale Carousel */}
        <HeroShowcase
          prefixLine1="25 Years Turning Search"
          prefixLine2="Into"
          rotatingWords={[
            "Growth.",
            "Rankings.",
            "Leads.",
            "Traffic.",
            "Authority.",
          ]}
          subtitle="SEO, Google Ads, Website Design, and Social Media growth—engineered from Chennai since 1999 to rank on Google and bring qualified leads."
          cards={heroCards}
          accentTextColor="#6d1218"
          primaryCtaLabel="Get a Quote"
          primaryCtaHref="#quote"
          secondaryCtaLabel="View our work"
          secondaryCtaHref="/work"
        />

        {/* Client Logo Marquee Strip (replaces first-viewport stat block) */}
        <BrandLogoMarquee label="BRANDS WE'VE WORKED WITH" />

        {/* Feature 02: Selected Work — Glassmorphic 3D Fan-Out Folder Cards */}
        <InteractiveFolderGrid
          id="work"
          eyebrow="SELECTED WORK"
          heading="Real client work across automotive, heritage retail, and hospitality."
          subheading="Trusted since 1999 by Tamil Nadu institutions, heritage retail houses, and commercial brands looking for consistent organic and paid visibility."
          asideHref="#quote"
          asideLabel="Request a similar campaign"
          projects={folderProjects}
          onSelectProject={(proj) =>
            handleSelectService(
              proj.id === "tgi" ? "Google Ads & PPC" : "SEO Optimization"
            )
          }
        />

        {/* Feature 03: Hover-Reveal Services Rows (8 Atlas-style rows + Peek + Cursor) */}
        <HoverRevealServices
          id="services"
          eyebrow="SERVICES"
          heading="One partner. Full stack. From search to scale."
          subheading="Every engagement is built around qualified enquiries, search rankings, and dependable technology."
          ctaLabel="Explore services"
          ctaHref="/seo-services-in-chennai"
          services={hoverServices}
          cursorLabel="View"
          onSelectService={(svc) => {
            const match = CORE_SERVICES.find((item) => item.title === svc.title);
            if (match) handleSelectService(match.serviceOption);
          }}
          footerSlot={
            <div className="svc-deliver-strip">
              <span className="svc-deliver-label">WHAT WE DELIVER</span>
              <ul className="svc-deliver-pills">
                {PHASE_TWO_PILLARS.map((pillar) => (
                  <li key={pillar.label}>
                    <a href={pillar.href} className="svc-deliver-pill">
                      {pillar.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          }
        />

        {/* Feature 04: Atlas-Matched Scroll-Drawn SVG Process Path */}
        <ScrollProcessPath
          id="process"
          eyebrow="PROCESS"
          heading="From audit to first page, step by step."
          subheading="One team from the first audit to page-one growth. Clear steps, no surprises."
          ctaLabel="See how we work"
          ctaHref="#quote"
          steps={processPathSteps}
          pathColor="#f59e2d"
        />

        {/* Feature 06: Scroll-Driven Sticky Expanding Dark Testimonials Card */}
        <ScrollExpandingTestimonials
          id="proof"
          eyebrow="VERIFIED CLIENT FEEDBACK"
          testimonials={expandingTestimonials}
        />

        {/* Feature 07: Word-by-Word Scroll Opacity Manifesto Reveal */}
        <ScrollWordReveal
          text="Launching is just the beginning. We stay with you after launch, keep your website fast, safe and ranking on Google, and grow it with a strategy built for your business."
          accentPhrase="after launch"
        />

        {/* Feature 08: Dual-Panel Care Scanner + Comet Border Lead Funnel */}
        <CareAndGrowthCards
          id="care"
          careEyebrow="SCORPIO CARE"
          careHeading="We don't disappear after launch."
          careDescription="Hosting, updates, SEO checks and support handled by the same team that built your site."
          careTags={["Hosting", "Maintenance", "Updates", "Security", "Support"]}
          scannerBrandLabel="SCORPIO"
          statusPairs={SCANNER_STATUS_PAIRS}
          growthBadge="Optional · Custom"
          growthHeading="Marketing Strategy"
          growthDescription="A strategy built for your website, goals and budget. No templates."
          growthFooterNote="Ask about it during your call."
          leadPillLabel="New lead"
        />

        {/* Feature 09: Stacked Folder FAQ Accordion */}
        <ChatStyleFaq
          id="faq"
          eyebrow="FAQ"
          heading="Questions clients ask."
          subheading="Have a question? Message our Chennai desk or call"
          brandSenderName="Scorpio"
          items={chatFaqItems}
          defaultOpenId={FAQS[0]?.id}
          phoneLabel="+91 97104 45243"
          phoneHref="tel:+919710445243"
        />

        {/* Feature 10A: Atlas-Matched Scroll-Expanding Brand CTA */}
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
          primaryCtaHref={
            selectedService
              ? `/contact?service=${encodeURIComponent(selectedService)}#quote`
              : "/contact#quote"
          }
          secondaryCtaLabel="WhatsApp us"
          stripSlot={
            <PerspectiveShowcaseStrip cards={HERO_CAROUSEL_CARDS.slice(0, 10)} />
          }
        />
      </main>

      {/* Feature 10: Dark Footer + Interactive Dot-Matrix Particle Wordmark */}
      <SiteFooter variant="home" />
    </>
  );
}
