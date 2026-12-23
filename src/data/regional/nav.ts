import type { RegionalNavEntry } from "./types";

export const LIVE_REGIONAL_SERVICES: RegionalNavEntry[] = [
  {
    indexLabel: "01",
    shortLabel: "Web Design Chennai",
    slug: "/website-design-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "02",
    shortLabel: "Web Development Chennai",
    slug: "/web-development-company-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "03",
    shortLabel: "Web Page Design Chennai",
    slug: "/web-page-design-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "04",
    shortLabel: "Website Design Co. Chennai",
    slug: "/website-design-company-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "05",
    shortLabel: "Responsive Design Chennai",
    slug: "/responsive-web-design-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "06",
    shortLabel: "Best Web Design Bhubaneswar",
    slug: "/best-website-design-company-in-bhubaneswar",
    city: "Bhubaneswar",
  },
  {
    indexLabel: "07",
    shortLabel: "Web Design Co. Bhubaneswar",
    slug: "/web-design-company-in-bhubaneswar",
    city: "Bhubaneswar",
  },
  {
    indexLabel: "08",
    shortLabel: "SEO Provider India",
    slug: "/search-engine-optimization",
    city: "Chennai & India",
  },
  {
    indexLabel: "09",
    shortLabel: "SEO Services Chennai",
    slug: "/seo-services-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "10",
    shortLabel: "Best SEO Co. Chennai",
    slug: "/best-seo-company-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "11",
    shortLabel: "Best Digital Mktg Chennai",
    slug: "/best-digital-marketing-company-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "12",
    shortLabel: "Digital Mktg Services Chennai",
    slug: "/digital-marketing-services-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "13",
    shortLabel: "SEO Services Bhubaneswar",
    slug: "/seo-services-in-bhubaneswar",
    city: "Bhubaneswar",
  },
  {
    indexLabel: "14",
    shortLabel: "Best SEO Co. Bhubaneswar",
    slug: "/best-seo-company-in-bhubaneswar",
    city: "Bhubaneswar",
  },
  {
    indexLabel: "15",
    shortLabel: "Best Digital Mktg Bhubaneswar",
    slug: "/best-digital-marketing-company-in-bhubaneswar",
    city: "Bhubaneswar",
  },
  {
    indexLabel: "16",
    shortLabel: "Web Hosting Chennai",
    slug: "/best-web-hosting-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "17",
    shortLabel: "Domain Hosting Chennai",
    slug: "/domain-hosting-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "18",
    shortLabel: "Web Hosting Bhubaneswar",
    slug: "/web-hosting-in-bhubaneswar",
    city: "Bhubaneswar",
  },
  {
    indexLabel: "19",
    shortLabel: "Domain Reg. Chennai",
    slug: "/domain-registration-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "20",
    shortLabel: "Domain Reg. Bhubaneswar",
    slug: "/domain-registration-in-bhubaneswar",
    city: "Bhubaneswar",
  },
  {
    indexLabel: "21",
    shortLabel: "Networking Chennai",
    slug: "/networking-services-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "22",
    shortLabel: "Networking Bhubaneswar",
    slug: "/networking-services-in-bhubaneswar",
    city: "Bhubaneswar",
  },
  {
    indexLabel: "23",
    shortLabel: "Staffing Chennai",
    slug: "/staffing-solution-in-chennai",
    city: "Chennai",
  },
  {
    indexLabel: "24",
    shortLabel: "Staffing Bhubaneswar",
    slug: "/staffing-solution-in-bhubaneswar",
    city: "Bhubaneswar",
  },
];

export type NavCategoryId =
  | "web-design"
  | "seo"
  | "digital-marketing"
  | "hosting-domains"
  | "infra-staffing";

export interface NavCategoryItem {
  slug: string;
  label: string;
  hint: string;
  city: "Chennai" | "Bhubaneswar";
  keywords: string;
}

export interface NavCategoryGroup {
  id: NavCategoryId;
  title: string;
  subtitle: string;
  items: NavCategoryItem[];
}

export const NAV_SERVICE_CATEGORIES: NavCategoryGroup[] = [
  {
    id: "web-design",
    title: "Web Design & Dev",
    subtitle: "Custom UI, portals & responsive sites",
    items: [
      {
        slug: "/website-design-in-chennai",
        label: "Web Design",
        hint: "Custom brand & CMS builds",
        city: "Chennai",
        keywords: "web design website designing chennai cms ui",
      },
      {
        slug: "/web-development-company-in-chennai",
        label: "Web Development",
        hint: "Custom web apps & e-commerce",
        city: "Chennai",
        keywords: "web development application ecommerce chennai",
      },
      {
        slug: "/web-page-design-in-chennai",
        label: "Web Page Design",
        hint: "Conversion-led landing pages",
        city: "Chennai",
        keywords: "web page design layout landing chennai",
      },
      {
        slug: "/website-design-company-in-chennai",
        label: "Website Design Company",
        hint: "Full-cycle corporate studio",
        city: "Chennai",
        keywords: "website design company corporate studio chennai",
      },
      {
        slug: "/responsive-web-design-in-chennai",
        label: "Responsive Web Design",
        hint: "Mobile-first cross-device UX",
        city: "Chennai",
        keywords: "responsive mobile friendly web design chennai",
      },
      {
        slug: "/best-website-design-company-in-bhubaneswar",
        label: "Best Website Design",
        hint: "Enterprise UI for Odisha",
        city: "Bhubaneswar",
        keywords: "best website design company bhubaneswar odisha",
      },
      {
        slug: "/web-design-company-in-bhubaneswar",
        label: "Web Design & Dev Studio",
        hint: "Portals, stores & CMS control",
        city: "Bhubaneswar",
        keywords: "web design development company bhubaneswar designer",
      },
    ],
  },
  {
    id: "seo",
    title: "SEO Services",
    subtitle: "Audits, rankings & organic demand",
    items: [
      {
        slug: "/search-engine-optimization",
        label: "SEO Provider India",
        hint: "Technical audits & monthly SERP tracking",
        city: "Chennai",
        keywords: "seo provider india chennai search engine optimization",
      },
      {
        slug: "/seo-services-in-chennai",
        label: "SEO Services",
        hint: "On-page hygiene & keyword discovery",
        city: "Chennai",
        keywords: "seo services chennai audits analyzer keyword",
      },
      {
        slug: "/best-seo-company-in-chennai",
        label: "Best SEO Company",
        hint: "Competitive rankings & editorial links",
        city: "Chennai",
        keywords: "best seo company chennai link building rankings",
      },
      {
        slug: "/seo-services-in-bhubaneswar",
        label: "SEO Services",
        hint: "Local optimization & content reach",
        city: "Bhubaneswar",
        keywords: "seo services bhubaneswar local search",
      },
      {
        slug: "/best-seo-company-in-bhubaneswar",
        label: "Best SEO Company",
        hint: "Audits & comparative SERP reports",
        city: "Bhubaneswar",
        keywords: "best seo company bhubaneswar audits rankings",
      },
    ],
  },
  {
    id: "digital-marketing",
    title: "Digital Marketing",
    subtitle: "Google Ads, PPC, SMO & outreach",
    items: [
      {
        slug: "/best-digital-marketing-company-in-chennai",
        label: "Digital Marketing Company",
        hint: "Integrated SEO, Ads & social growth",
        city: "Chennai",
        keywords: "best digital marketing company chennai ppc smo",
      },
      {
        slug: "/digital-marketing-services-in-chennai",
        label: "Digital Marketing Services",
        hint: "AdWords PPC, SMO, email & content",
        city: "Chennai",
        keywords: "digital marketing agency services chennai google ads",
      },
      {
        slug: "/best-digital-marketing-company-in-bhubaneswar",
        label: "Digital Marketing Company",
        hint: "Geo-targeted Ads & regional campaigns",
        city: "Bhubaneswar",
        keywords: "best digital marketing company bhubaneswar ppc ads",
      },
    ],
  },
  {
    id: "hosting-domains",
    title: "Hosting & Domains",
    subtitle: "Linux/Windows servers & DNS setup",
    items: [
      {
        slug: "/best-web-hosting-in-chennai",
        label: "Best Web Hosting",
        hint: "Linux, Windows, VDS & 24x7 uptime",
        city: "Chennai",
        keywords: "best web hosting chennai linux windows vds server",
      },
      {
        slug: "/domain-hosting-in-chennai",
        label: "Domain Hosting Bundle",
        hint: "Unified domain, DNS & email hosting",
        city: "Chennai",
        keywords: "domain hosting chennai dns email bundle",
      },
      {
        slug: "/domain-registration-in-chennai",
        label: "Domain Registration",
        hint: ".com/.in TLDs & registrar transfers",
        city: "Chennai",
        keywords: "domain registration chennai tld dns transfer",
      },
      {
        slug: "/web-hosting-in-bhubaneswar",
        label: "Web Hosting",
        hint: "Fast server tiers & site migrations",
        city: "Bhubaneswar",
        keywords: "web hosting bhubaneswar linux windows server migration",
      },
      {
        slug: "/domain-registration-in-bhubaneswar",
        label: "Domain Registration",
        hint: "Real-time domain search & control panel",
        city: "Bhubaneswar",
        keywords: "domain registration bhubaneswar dns forwarding",
      },
    ],
  },
  {
    id: "infra-staffing",
    title: "Networking & Staffing",
    subtitle: "IT infrastructure & tech recruitment",
    items: [
      {
        slug: "/networking-services-in-chennai",
        label: "Networking Services",
        hint: "UNIX/Linux systems & Cisco routing",
        city: "Chennai",
        keywords: "networking services chennai unix linux cisco firewall",
      },
      {
        slug: "/staffing-solution-in-chennai",
        label: "Staffing Solutions",
        hint: "IT, contract & permanent hiring",
        city: "Chennai",
        keywords: "staffing solution chennai it recruitment hiring",
      },
      {
        slug: "/networking-services-in-bhubaneswar",
        label: "Networking Services",
        hint: "Enterprise IT & 24/7 security ops",
        city: "Bhubaneswar",
        keywords: "networking services bhubaneswar enterprise it cisco",
      },
      {
        slug: "/staffing-solution-in-bhubaneswar",
        label: "Staffing Solutions",
        hint: "Vetted talent & executive search",
        city: "Bhubaneswar",
        keywords: "staffing solution bhubaneswar manpower recruitment",
      },
    ],
  },
];
