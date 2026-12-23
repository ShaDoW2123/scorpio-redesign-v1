# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Next.js (React + TypeScript), GSAP, Lenis

## Users

Prospective business and institutional clients evaluating a digital marketing and SEO partner in Chennai, across India, and globally to improve search visibility, paid acquisition, and social media reach, alongside returning clients seeking direct support or contact channels.

## Product Purpose

Redesigned corporate website for Scorpio's Technologies India Pvt Ltd (`scorpiotechnologies.com`), replacing the legacy site with a completely new look and a streamlined primary experience centered on Digital Marketing & SEO services, followed by regional SEO service landing pages (Chennai and Bhubaneswar) to capture organic search demand and convert visitors into direct project inquiries.

## Positioning

Established in 1999 in Kodambakkam, Chennai with 25+ years of operating history (`1200+` completed projects, `1020+` satisfied clients, and `17+` awards as stated on the live site), pairing long-running regional and institutional credibility (including GARC, Hayagrivas Silk House, SDNB Vaishnav College, TGI Hotels, and SRK International) with tailored SEO, Google Ads / PPC, and Social Media execution.

## Operating Context

B2B and SME buyers evaluate service fit, verified client work, and testimonials on desktop and mobile browsers before initiating an inquiry through a quote/contact form, phone call, email, or WhatsApp. Legacy site also embedded a Tawk.to chat widget and newsletter signup (retention undecided).

## Capabilities and Constraints

- **Phase 1 — Homepage & core brand foundation (build first):** Streamlined primary landing experience highlighting Digital Marketing & SEO (SEO, Link Building, Google Ads / PPC, Social Media Marketing / SMO), verified company facts (`est. 1999`, `25+` years, stated counters), Chennai office/contact/WhatsApp/quote flows, featured projects (GARC, Hayagrivas Silk House, SDNB Vaishnav College), and client testimonials.
- **Phase 2 — SEO landing pages from Working Sheet (build after homepage):** Add all 24 regional SEO landing pages (Chennai & Bhubaneswar) defined in `C:\Users\USER\Downloads\Scorpiotechnologies.com Working Sheet.xlsx` (`Rank Report` tab) to preserve search rankings and keyword coverage across five service groups:
  - *Digital Marketing & SEO:* `/search-engine-optimization`, `/seo-services-in-chennai`, `/best-seo-company-in-chennai`, `/best-digital-marketing-company-in-chennai`, `/digital-marketing-services-in-chennai`, `/best-digital-marketing-company-in-bhubaneswar`, `/best-seo-company-in-bhubaneswar`, `/seo-services-in-bhubaneswar`
  - *Web Design & Development:* `/website-design-in-chennai`, `/web-development-company-in-chennai`, `/web-page-design-in-chennai`, `/website-design-company-in-chennai`, `/responsive-web-design-in-chennai`, `/best-website-design-company-in-bhubaneswar`, `/web-design-company-in-bhubaneswar`
  - *Web Hosting & Domain Registration:* `/best-web-hosting-in-chennai`, `/domain-hosting-in-chennai`, `/web-hosting-in-Bhubaneswar` *(flagged `Not Found` in sheet; normalize lowercase `/web-hosting-in-bhubaneswar` with redirect handling)*, `/domain-registration-in-chennai`, `/domain-registration-in-bhubaneswar`
  - *Networking Services:* `/networking-services-in-chennai`, `/networking-services-in-bhubaneswar`
  - *Staffing Solutions:* `/staffing-solution-in-chennai`, `/staffing-solution-in-bhubaneswar`
- **Streamlining & excluded legacy artifacts:** Drop broken, duplicated, and outdated legacy pages and copy (including obsolete `$199–$549/mo` SEO/SMO package tables referencing retired platforms like Digg/Squidoo/Metacafe/HubPages, empty stub routes like `seo-clients.php` and `web-hosting-packages.php`, leftover third-party brand mentions, and placeholder blocks). Exclude Mobile App Development and fixed package tables unless explicitly requested later.
- **URL & routing constraint:** Preserve clean extensionless slugs from the Working Sheet in Next.js App Router, and consider redirects from legacy `.php` paths (`*.php`) where live URLs differ.
- **Motion & scroll stack constraint:** Smooth scroll via `Lenis` and interactive/scroll-driven motion via `GSAP` (`ScrollTrigger`), honoring reduced-motion preferences (`prefers-reduced-motion`).
- **Undecided facts to confirm before launch:**
  - Contact/quote form backend transport and destination (currently no Next.js server/mailer is configured).
  - Whether Tawk.to live chat, newsletter signup, and the `October 2, 2024` blog posts should be retained or retired.
  - Whether the existing `1200+` projects / `1020+` clients / `17+` awards counts should remain as stated or be updated.
  - Physical office/contact confirmation for Bhubaneswar regional pages (currently only the Chennai office address is published on `contact.php`).

## Brand Commitments

- **Company / Brand Name:** Scorpio's Technologies India Pvt Ltd / Scorpio Technologies (`Scorpiotechnologies`, `scorpiotechnologies.com`)
- **Founded:** 1999 (`25+ Years Experience` stated on live site)
- **Office Address:** No:6, B Block, 4th & 2nd Floor, Lakshmi Towers, 93 Arcot Road, Kodambakkam, Chennai-600 024, India
- **Contact Channels:** Phone `+91 97104 45243`, `+91 93819 27540`, `8248312582`; Email `info@scorpiotechnologies.com`; WhatsApp `+91 97104 45243`
- **Social Channels:** X/Twitter (`@scorpio_tech`), Facebook (`scorpiotechnologiesofficial`), Instagram (`scorpio_technologies`), LinkedIn (`scorpiotechnologies`)
- **Redesign Mandate:** Complete visual replacement ("completely new look") — do not carry forward the legacy Bootstrap/WordPress (`ScorpioTech`) visual style.
- **Standing Visual & Craft Preference (from direction round):** Follow the clean **category standard** convention (`canon`) benchmarked against `https://atlasuiuxdesign.com/en/` for studio-grade structural discipline, typography, light/dark section contrast, segmented navigation, and purposeful GSAP/Lenis motion — executed using only Scorpio Technologies' authentic brand identity, Chennai heritage, and verified proof (never cloning reference copy or assets).

## Evidence on Hand

- **Live Reference:** `https://www.scorpiotechnologies.com/` (inspected 2026-12-16; no local source code, brand logo vector, or media assets are staged in this repository yet).
- **SEO Landing Page Working Sheet:** `C:\Users\USER\Downloads\Scorpiotechnologies.com Working Sheet.xlsx` (`Rank Report` sheet) — documents 24 regional landing-page URLs, target search keywords, historical rankings, and existing content lengths (`324`–`728` words across 23 live URLs; `web-hosting-in-Bhubaneswar` flagged `Not Found`).
- **Featured Client Work (from live site):**
  - *Global Automotive Research Centre (GARC)* — Premier vehicle testing facility in Tamil Nadu for electric and hybrid models, accredited by NABL for R&D and certification under the FAME-India Scheme.
  - *Hayagrivas Silk House* — Part of 115-year-old Kanchipuram Srinivasa & Co, specializing in handcrafted silk sarees across five generations.
  - *SDNB Vaishnav College* — Shrimathi Devkunvar Nanalal Bhatt Vaishnav College, established in 1968, Kancheepuram's first women's college.
- **Client Testimonials (from live site):**
  - *Mythili Arun* (Hayagrivas Silk House) — SEO keyword optimization, visibility, rankings, and traffic.
  - *T. Madhavan* (TGI Hotels) — AdWords campaigns tailored to hospitality.
  - *Ravi Kumar* — Long-term SEO visibility and quality traffic.
  - *Vijay Anand* (SRK International) — First-page rankings on targeted SEO keywords.
- **Absences not to fabricate:** No real team member names/bios/photos exist on the live site (only placeholder `"Your Name / CEO"` comments), no named award list or client logo files are present, and no verified per-client percentage/ROI metrics are published. Do not invent team profiles, specific award titles, or numeric case-study metrics.

## Product Principles

1. **Focus homepage authority on Digital Marketing & SEO, then scale search-intent pages:** Keep the primary homepage focused on core acquisition services (SEO, PPC/Google Ads, Social Media) and company credibility, while dedicating the 24 Phase 2 regional landing pages to clean, search-aligned coverage across Chennai and Bhubaneswar.
2. **Lead with real proof, never filler:** Showcase verified institutional/commercial work and authentic testimonials; remove every stub page, placeholder block, and obsolete platform claim.
3. **Keep human inquiry frictionless:** Preserve direct access to quote requests, phone numbers, email, and WhatsApp across desktop and mobile without broken or unconfigured forms.
4. **Maintain factual accuracy across brand history:** Represent the 1999 founding and existing client relationships accurately without inventing unverified metrics, team bios, or partner badges.

## Accessibility & Inclusion

Target WCAG 2.1 AA baseline across desktop and mobile web (no stricter domain-specific accessibility mandate specified yet). Ensure full keyboard operability, clear semantic structure, legible contrast, and accessible quote/contact form labels and error states.
