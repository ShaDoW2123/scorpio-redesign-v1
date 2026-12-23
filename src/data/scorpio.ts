export interface ShowcaseProject {
  id: string;
  name: string;
  category: string;
  summary: string;
  image?: string;
  alt: string;
  plateClass: string;
  labelClass: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  serviceOption: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  detail: string;
}

export interface Testimonial {
  id: string;
  name: string;
  organization: string;
  channel: string;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const COMPANY_INFO = {
  legalName: "Scorpio's Technologies India Pvt Ltd",
  brandName: "Scorpio Technologies",
  founded: 1999,
  address:
    "No:6, B Block, 4th & 2nd Floor, Lakshmi Towers, 93 Arcot Road, Kodambakkam, Chennai-600 024",
  phones: [
    { label: "+91 97104 45243", href: "tel:+919710445243" },
    { label: "+91 93819 27540", href: "tel:+919381927540" },
    { label: "+91 82483 12582", href: "tel:+918248312582" },
  ],
  email: "info@scorpiotechnologies.com",
  whatsappUrl:
    "https://api.whatsapp.com/send/?phone=919710445243&text&type=phone_number&app_absent=0",
  socials: [
    { label: "LinkedIn", href: "https://in.linkedin.com/in/scorpiotechnologies" },
    { label: "Instagram", href: "https://www.instagram.com/scorpio_technologies/" },
    {
      label: "Facebook",
      href: "https://www.facebook.com/scorpiotechnologiesofficial/",
    },
    { label: "X (Twitter)", href: "https://twitter.com/scorpio_tech" },
  ],
};

export const VERIFIED_METRICS = [
  { id: "years", value: "25+", label: "Years Experience" },
  { id: "projects", value: "1200+", label: "Projects Done" },
  { id: "clients", value: "1020+", label: "Satisfied Clients" },
  { id: "awards", value: "17+", label: "Awards" },
];

export const SHOWCASE_PROJECTS: ShowcaseProject[] = [
  {
    id: "garc",
    name: "Global Automotive Research Centre (GARC)",
    category: "Institutional & Automotive R&D",
    summary:
      "Premier vehicle testing facility in Tamil Nadu for electric and hybrid models, accredited by NABL for R&D and certification under the FAME-India Scheme.",
    image: "/assets/plates/showcase-garc.webp",
    alt: "Global Automotive Research Centre (GARC) digital showcase",
    plateClass: "plate-garc",
    labelClass: "label-garc",
  },
  {
    id: "hayagrivas",
    name: "Hayagrivas Silk House",
    category: "Heritage Retail & SEO",
    summary:
      "Part of the 115-year-old Kanchipuram Srinivasa & Co, specializing in handcrafted silk sarees rooted in five generations of family tradition and expertise.",
    image: "/assets/plates/showcase-hayagrivas.webp",
    alt: "Hayagrivas Silk House digital storefront showcase",
    plateClass: "plate-hayagrivas",
    labelClass: "label-hayagrivas",
  },
  {
    id: "sdnb",
    name: "SDNB Vaishnav College",
    category: "Higher Education Institution",
    summary:
      "Shrimathi Devkunvar Nanalal Bhatt Vaishnav College, established in 1968, recognized as Kancheepuram's first women's college.",
    image: "/assets/plates/showcase-sdnb.webp",
    alt: "SDNB Vaishnav College showcase preview",
    plateClass: "plate-sdnb",
    labelClass: "label-sdnb",
  },
  {
    id: "tgi",
    name: "TGI Hotels",
    category: "Hospitality & Google Ads",
    summary:
      "Hospitality group supported with targeted AdWords campaigns engineered around seasonal travel demand and direct booking intent.",
    image: "/assets/plates/showcase-tgi.webp",
    alt: "TGI Hotels digital marketing showcase",
    plateClass: "plate-tgi",
    labelClass: "label-tgi",
  },
  {
    id: "srk",
    name: "SRK International",
    category: "Commercial SEO",
    summary:
      "Commercial search visibility campaign taking targeted industry keywords onto the first page of Google through disciplined optimization.",
    image: "/assets/plates/showcase-srk.webp",
    alt: "SRK International SEO showcase",
    plateClass: "plate-srk",
    labelClass: "label-srk",
  },
];

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: "web-design",
    title: "Website Design",
    subtitle: "UI & visual clarity",
    description:
      "Custom page layouts structured around brand credibility and visitor conversion.",
    tags: ["Custom UI", "Responsive", "Landing Pages"],
    serviceOption: "Web Design, Hosting, Networking or Staffing",
  },
  {
    id: "web-dev",
    title: "Web Development",
    subtitle: "Frontend · Backend · CMS",
    description:
      "Fast, dependable business websites engineered cleanly and built to scale.",
    tags: ["Frontend", "Backend", "CMS", "Mobile-Ready"],
    serviceOption: "Web Design, Hosting, Networking or Staffing",
  },
  {
    id: "seo",
    title: "SEO & Rankings",
    subtitle: "Rank on Google",
    description:
      "Technical audits and keyword architecture built to bring organic buyers to page one.",
    tags: ["Technical SEO", "Keywords", "Local Maps", "On-Page"],
    serviceOption: "SEO Optimization",
  },
  {
    id: "ppc",
    title: "Google Ads & PPC",
    subtitle: "Targeted paid leads",
    description:
      "Focused search campaigns structured to turn clicks into phone calls and quotes.",
    tags: ["Search Ads", "Lead Tracking", "Geo-Targeted", "Direct Enquiries"],
    serviceOption: "Google Ads & PPC",
  },
  {
    id: "smo",
    title: "Social Media (SMO)",
    subtitle: "Reach & engagement",
    description:
      "Consistent Meta and LinkedIn campaigns that build recall and inbound enquiries.",
    tags: ["Instagram", "LinkedIn", "Campaigns"],
    serviceOption: "Social Media Marketing",
  },
  {
    id: "hosting",
    title: "Domains & Hosting",
    subtitle: "Fast & protected",
    description:
      "Managed cloud hosting, SSL security, and renewals backed from Chennai.",
    tags: ["SSL", "Cloud Hosting", "Domains"],
    serviceOption: "Web Design, Hosting, Networking or Staffing",
  },
  {
    id: "networking",
    title: "IT & Networking",
    subtitle: "Systems & cabling",
    description:
      "Structured office LAN, firewall security, and ongoing enterprise support.",
    tags: ["Structured LAN", "Security", "Support"],
    serviceOption: "Web Design, Hosting, Networking or Staffing",
  },
  {
    id: "staffing",
    title: "IT Staffing",
    subtitle: "Dedicated tech talent",
    description:
      "Flexible technical hiring matched to your stack, timeline, and budget.",
    tags: ["Contract", "Permanent", "Tech Roles"],
    serviceOption: "Web Design, Hosting, Networking or Staffing",
  },
];

export const PHASE_TWO_PILLARS = [
  {
    label: "Chennai Websites",
    href: "/website-design-in-chennai",
  },
  {
    label: "Chennai SEO",
    href: "/seo-services-in-chennai",
  },
  {
    label: "Bhubaneswar Web",
    href: "/web-design-company-in-bhubaneswar",
  },
  {
    label: "Bhubaneswar SEO",
    href: "/seo-services-in-bhubaneswar",
  },
  {
    label: "Web Hosting",
    href: "/best-web-hosting-in-chennai",
  },
  {
    label: "IT & Staffing",
    href: "/staffing-solution-in-chennai",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discovery",
    detail: "We understand your goals and buyers.",
  },
  {
    step: "02",
    title: "Audit & UX",
    detail: "We map site gaps and user journeys.",
  },
  {
    step: "03",
    title: "UI & Structure",
    detail: "We design clear pages built to convert.",
  },
  {
    step: "04",
    title: "Development",
    detail: "We build fast sites and tracking cleanly.",
  },
  {
    step: "05",
    title: "SEO & Security",
    detail: "Found on Google, fast and protected.",
  },
  {
    step: "06",
    title: "Launch & Growth",
    detail: "Live campaigns, rankings, and ongoing care.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "mythili",
    name: "Mythili Arun",
    organization: "Hayagrivas Silk House",
    channel: "SEO Optimization",
    quote:
      "Scorpio Technologies has greatly improved our SEO at Hayagrivas Silk House. Their team optimized our keywords, boosting visibility and attracting the right audience, resulting in better rankings and more traffic.",
  },
  {
    id: "madhavan",
    name: "T. Madhavan",
    organization: "TGI Hotels",
    channel: "Google Ads / AdWords",
    quote:
      "Working with Scorpio Technologies for our AdWords at TGI Hotels has been great. They quickly understood our hospitality needs and crafted ads that effectively attract the right audience.",
  },
  {
    id: "ravi",
    name: "Ravi Kumar",
    organization: "Long-Term Client Partner",
    channel: "Search Engine Optimization",
    quote:
      "As a long-term client, we've seen remarkable results from Scorpio Technologies' SEO efforts. Their expertise has significantly boosted our online visibility and attracted quality traffic.",
  },
  {
    id: "vijay",
    name: "Vijay Anand",
    organization: "SRK International",
    channel: "First-Page SEO Rankings",
    quote:
      "After partnering with Scorpio Technologies for SEO at SRK International, we're thrilled to see all our targeted keywords ranking on the first page. Their dedicated efforts have truly made a difference!",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "about-scorpio",
    question: "Where is Scorpio Technologies based?",
    answer:
      "Established in 1999 in Kodambakkam, Chennai (93 Arcot Road), we serve businesses across Chennai, Bhubaneswar, and global markets.",
    defaultOpen: true,
  },
  {
    id: "services-start",
    question: "Which services can we start today?",
    answer:
      "Launch immediately with SEO, Google Ads, Social Media Marketing, link building, custom web design, hosting, networking, or staffing.",
  },
  {
    id: "existing-site",
    question: "Can you optimize our current website?",
    answer:
      "Yes. Technical SEO audits, keyword alignment, and Google Ads landing improvements start directly on your existing site without a rebuild.",
  },
  {
    id: "response-time",
    question: "How fast do you respond to quotes?",
    answer:
      "We reply within 24 hours. Call our Chennai desk directly on +91 97104 45243 or message us anytime on WhatsApp.",
  },
  {
    id: "regional-pages",
    question: "Do you handle web, hosting & staffing?",
    answer:
      "Yes. We deliver custom websites, domain hosting, IT networking, and staffing across all 24 Chennai and Bhubaneswar service hubs.",
  },
];

export interface ShowcaseStripCard {
  id: string;
  title: string;
  imageSrc: string;
  alt: string;
}

export const HERO_CAROUSEL_CARDS: ShowcaseStripCard[] = [
  { id: "card-01", title: "Digital Product & Vision", imageSrc: "/assets/hero/card-01.avif", alt: "Editorial studio showcase on desktop monitor" },
  { id: "card-03-v2", title: "Mobile Product Flows", imageSrc: "/assets/hero/card-03-v2.avif", alt: "Multi-screen mobile app interface showcase" },
  { id: "card-04", title: "Clean Web Architecture", imageSrc: "/assets/hero/card-04.avif", alt: "Minimalist studio web interface on laptop" },
  { id: "card-05", title: "Mobile Search Experience", imageSrc: "/assets/hero/card-05.avif", alt: "Handheld mobile interface mockup" },
  { id: "card-06-v2", title: "Commercial Platform UI", imageSrc: "/assets/hero/card-06-v2.avif", alt: "Healthcare portal interface on angled laptop" },
  { id: "card-07-v2", title: "Interactive SaaS Surface", imageSrc: "/assets/hero/card-07-v2.avif", alt: "SaaS tablet interface held in studio view" },
  { id: "card-08", title: "Healthcare Mobile App", imageSrc: "/assets/hero/card-08.avif", alt: "Emergency healthcare mobile screens" },
  { id: "card-09", title: "E-Commerce Storefront", imageSrc: "/assets/hero/card-09.avif", alt: "Luxury fashion storefront interface" },
  { id: "card-10", title: "Digital Consultation UI", imageSrc: "/assets/hero/card-10.avif", alt: "Client consultation app screen" },
  { id: "card-11", title: "Property Discovery Portal", imageSrc: "/assets/hero/card-11.avif", alt: "Real estate discovery tablet UI" },
  { id: "card-12-v1", title: "Travel & Booking Flows", imageSrc: "/assets/hero/card-12-v1.avif", alt: "Hospitality search and booking mockup" },
  { id: "card-13-v1", title: "Analytics Dashboard UI", imageSrc: "/assets/hero/card-13-v1.avif", alt: "Performance dashboard mockup" },
];
