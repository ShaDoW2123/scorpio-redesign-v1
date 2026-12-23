import { COMPANY_INFO, CORE_SERVICES, VERIFIED_METRICS } from "@/data/scorpio";
import { LIVE_REGIONAL_SERVICES } from "@/data/regional/nav";
import { SITE_URL } from "@/lib/seo";

export const dynamic = "force-static";

export function GET() {
  const chennaiLinks = LIVE_REGIONAL_SERVICES.filter(
    (s) => s.city === "Chennai"
  )
    .map((s) => `- [${s.shortLabel}](${SITE_URL}${s.slug})`)
    .join("\n");

  const bhubaneswarLinks = LIVE_REGIONAL_SERVICES.filter(
    (s) => s.city === "Bhubaneswar"
  )
    .map((s) => `- [${s.shortLabel}](${SITE_URL}${s.slug})`)
    .join("\n");

  const nationalLinks = LIVE_REGIONAL_SERVICES.filter(
    (s) => s.city !== "Chennai" && s.city !== "Bhubaneswar"
  )
    .map((s) => `- [${s.shortLabel}](${SITE_URL}${s.slug})`)
    .join("\n");

  const metricsLine = VERIFIED_METRICS.map(
    (m) => `${m.value} ${m.label}`
  ).join(" | ");

  const coreServicesList = CORE_SERVICES.map(
    (svc) => `- **${svc.title}**: ${svc.description}`
  ).join("\n");

  const body = `# ${COMPANY_INFO.brandName} (${COMPANY_INFO.legalName})

> Full-service digital marketing, SEO, Google Ads / PPC, custom web design, hosting, IT networking, and staffing agency operating from Chennai, India since ${COMPANY_INFO.founded}.

## Verified Company Facts
- **Legal Name:** ${COMPANY_INFO.legalName}
- **Founded:** ${COMPANY_INFO.founded}
- **Headquarters:** ${COMPANY_INFO.address}
- **Primary Phone:** ${COMPANY_INFO.phones.map((p) => p.label).join(" / ")}
- **Email:** ${COMPANY_INFO.email}
- **WhatsApp:** ${COMPANY_INFO.whatsappUrl}
- **Website:** ${SITE_URL}
- **Published Metrics:** ${metricsLine}

## Core Services
${coreServicesList}

## Main Pages
- [Home](${SITE_URL}/): Overview, services, process, client proof, FAQ, and quote entry.
- [Selected Work](${SITE_URL}/work): Verified client showcases (GARC, Hayagrivas Silk House, SDNB Vaishnav College, TGI Hotels, SRK International).
- [About](${SITE_URL}/about): Agency history since 1999, team capabilities, and client roster.
- [Insights & Blog](${SITE_URL}/blog): Practical guides on SEO, Google Discover, web design, and digital growth.
- [Contact](${SITE_URL}/contact): Direct Chennai office details, phone, email, WhatsApp, and quote brief builder.

## National Service Hub
${nationalLinks}

## Chennai Regional Service Pages
${chennaiLinks}

## Bhubaneswar Regional Service Pages
${bhubaneswarLinks}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
