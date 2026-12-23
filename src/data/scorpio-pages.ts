export interface WorkCaseStudy {
  id: string;
  name: string;
  category: string;
  filterGroup: "SEO" | "Google Ads" | "Institutional & Web";
  summary: string;
  outcomeNote: string;
  image: string;
  alt: string;
  tags: string[];
  serviceHref: string;
  serviceLabel: string;
}

export interface BlogArticle {
  id: string;
  title: string;
  date: string;
  category: "SEO" | "Web Design & Brand" | "Social & Video";
  summary: string;
  readTime: string;
  takeaways: string[];
  body: string[];
  relatedHref: string;
  relatedLabel: string;
}

export const ABOUT_PILLARS = [
  {
    id: "custom-strategies",
    title: "Custom Digital Strategies",
    detail:
      "We make sure your business requirements are clearly understood and defined first so automation and campaigns generate the right commercial outcomes.",
  },
  {
    id: "comprehensive-support",
    title: "Comprehensive Support",
    detail:
      "Direct one-to-one practitioner contact across planning, launch, technical SEO fixes, server migrations, and five-working-day desk availability.",
  },
  {
    id: "cost-effective",
    title: "Cost-Effective Solutions",
    detail:
      "We offer web, hosting, search, and digital marketing services at transparent, competitive pricing without sacrificing code or campaign quality.",
  },
  {
    id: "engaging-content",
    title: "Engaging Content Creation",
    detail:
      "Search-aligned website copy, commercial messaging, articles, and visual assets tailored around your buyers across any industry or sector.",
  },
];

export const ABOUT_CLIENT_ROSTER = [
  "Global Automotive Research Centre (GARC)",
  "Hayagrivas Silk House",
  "SDNB Vaishnav College",
  "TGI Hotels",
  "SRK International",
];

export const ABOUT_CORE_CAPABILITIES = [
  { label: "Web Design & Dev", href: "/website-design-in-chennai" },
  { label: "SEO Services", href: "/seo-services-in-chennai" },
  { label: "Google Ads & PPC", href: "/best-digital-marketing-company-in-chennai" },
  { label: "Social Media (SMO)", href: "/digital-marketing-services-in-chennai" },
  { label: "Web Hosting & Domains", href: "/best-web-hosting-in-chennai" },
  { label: "Networking & Staffing", href: "/networking-services-in-chennai" },
];

export const WORK_CASE_STUDIES: WorkCaseStudy[] = [
  {
    id: "garc",
    name: "Global Automotive Research Centre (GARC)",
    category: "Institutional & Automotive R&D",
    filterGroup: "Institutional & Web",
    summary:
      "Premier vehicle testing facility in Tamil Nadu for electric and hybrid models, accredited by NABL for R&D and certification under the FAME-India Scheme.",
    outcomeNote:
      "Structured multi-department institutional web presence highlighting testing laboratories, NABL accreditation, and technical certification gateways.",
    image: "/assets/plates/showcase-garc.webp",
    alt: "Global Automotive Research Centre (GARC) digital showcase",
    tags: ["Web Architecture", "Institutional UX", "Technical Visibility"],
    serviceHref: "/web-development-company-in-chennai",
    serviceLabel: "Explore Web Development",
  },
  {
    id: "hayagrivas",
    name: "Hayagrivas Silk House",
    category: "Heritage Retail & SEO",
    filterGroup: "SEO",
    summary:
      "Part of the 115-year-old Kanchipuram Srinivasa & Co, specializing in handcrafted silk sarees rooted in five generations of family tradition and expertise.",
    outcomeNote:
      "Keyword optimization and organic search alignment attracting qualified shoppers, earning documented feedback from Mythili Arun on improved visibility and traffic.",
    image: "/assets/plates/showcase-hayagrivas.webp",
    alt: "Hayagrivas Silk House showcase preview",
    tags: ["SEO Optimization", "Keyword Strategy", "Retail Visibility"],
    serviceHref: "/seo-services-in-chennai",
    serviceLabel: "Explore Chennai SEO",
  },
  {
    id: "sdnb",
    name: "SDNB Vaishnav College",
    category: "Higher Education Institution",
    filterGroup: "Institutional & Web",
    summary:
      "Shrimathi Devkunvar Nanalal Bhatt Vaishnav College, established in 1968, recognized as Kancheepuram's first women's college.",
    outcomeNote:
      "Reliable academic web communication supporting admissions discovery, institutional departments, and clear student information architecture.",
    image: "/assets/plates/showcase-sdnb.webp",
    alt: "SDNB Vaishnav College digital showcase",
    tags: ["Institutional Portal", "Information Clarity", "Mobile Access"],
    serviceHref: "/website-design-company-in-chennai",
    serviceLabel: "Explore Web Design",
  },
  {
    id: "tgi",
    name: "TGI Hotels",
    category: "Hospitality & Google Ads",
    filterGroup: "Google Ads",
    summary:
      "Hospitality group supported with targeted AdWords campaigns engineered around seasonal travel demand and direct booking intent.",
    outcomeNote:
      "Hospitality-tailored Google AdWords management praised by T. Madhavan for attracting the right audience cleanly across peak travel searches.",
    image: "/assets/plates/showcase-tgi.webp",
    alt: "TGI Hotels digital campaign showcase",
    tags: ["Google Ads / PPC", "Hospitality Intent", "Direct Booking Reach"],
    serviceHref: "/best-digital-marketing-company-in-chennai",
    serviceLabel: "Explore Digital Marketing",
  },
  {
    id: "srk",
    name: "SRK International",
    category: "Commercial SEO",
    filterGroup: "SEO",
    summary:
      "Commercial search visibility campaign taking targeted industry keywords onto the first page of Google through disciplined optimization.",
    outcomeNote:
      "Targeted keyword campaign commended by Vijay Anand after achieving first-page visibility across key commercial search phrases.",
    image: "/assets/plates/showcase-srk.webp",
    alt: "SRK International commercial SEO showcase",
    tags: ["Commercial SEO", "First-Page Rankings", "Technical Audit"],
    serviceHref: "/best-seo-company-in-chennai",
    serviceLabel: "Explore Best SEO Co.",
  },
];

export const BLOG_POSTS: BlogArticle[] = [
  {
    id: "why-website-development-is-important",
    title: "Why Website Development is Important",
    date: "October 2, 2024",
    category: "Web Design & Brand",
    summary:
      "Website development is essential for business success, enhancing visibility, credibility, and customer engagement in today's digital landscape.",
    readTime: "3 min read",
    takeaways: [
      "Replaces static brochure pages with fast, usable customer journeys",
      "Connects responsive layouts with intuitive Content Management Systems",
      "Supports ongoing organic SEO visibility and direct quote inquiries",
    ],
    body: [
      "The web is an empowering environment where visitors decide within seconds whether to explore your business or click back to a competitor. Purposeful website development brings clean coding, intuitive navigation, and mobile readiness together around customer tasks.",
      "Beyond visual polish, scalable engineering ensures non-technical staff can update announcements, catalogs, and pages via a clean CMS while keeping load speed and crawl health sharp.",
    ],
    relatedHref: "/web-development-company-in-chennai",
    relatedLabel: "Web Development Chennai",
  },
  {
    id: "why-seo-is-important",
    title: "Why SEO Is Important For Your Business",
    date: "October 2, 2024",
    category: "SEO",
    summary:
      "SEO boosts your online visibility by improving your site's ranking on search engines, attracting traffic, and increasing conversions.",
    readTime: "4 min read",
    takeaways: [
      "Targets buyers actively searching commercial terms across Chennai & India",
      "Pairs technical crawl hygiene with high-intent keyword mapping",
      "Delivers compounding organic inquiries tracked via Google Analytics",
    ],
    body: [
      "Search Engine Optimization aligns technical site code, search-friendly URLs, metadata, and structured commercial content with the exact queries buyers type into Google.",
      "Rather than chasing short-lived ranking tricks, disciplined technical audits and ethical link building build durable authority that lowers acquisition costs over time.",
    ],
    relatedHref: "/search-engine-optimization",
    relatedLabel: "SEO Provider India",
  },
  {
    id: "seven-seo-tricks-competitors",
    title: "7 SEO Tricks To Outcast Your Competitor",
    date: "October 2, 2024",
    category: "SEO",
    summary:
      "Outsmart your competitors with practical SEO discipline: identify rivals, analyze traffic patterns, find top commercial keywords, and leverage keyword gaps.",
    readTime: "5 min read",
    takeaways: [
      "Audit ranking bottlenecks via automated diagnostics and Search Console",
      "Discover low-difficulty long-tail commercial gaps rivals overlook",
      "Strengthen internal links, XML sitemaps, and authoritative editorial links",
    ],
    body: [
      "Effective competitive SEO begins with benchmarking who ranks for your core commercial keywords, examining their URL depth and internal navigation, and uncovering underserved regional search phrases.",
      "Combining clean on-page relevance with fast mobile page loads and trustworthy one-way domain outreach shifts stalled pages steadily up search results.",
    ],
    relatedHref: "/best-seo-company-in-chennai",
    relatedLabel: "Best SEO Company Chennai",
  },
  {
    id: "optimize-blog-for-google",
    title: "Tips to Optimize Your Blog Content for Google",
    date: "October 2, 2024",
    category: "SEO",
    summary:
      "Optimize your blog for Google by knowing your audience, researching keywords, adding visuals, crafting clear titles, including CTAs, and enhancing readability.",
    readTime: "4 min read",
    takeaways: [
      "Research buyer-intent and long-tail search phrases before drafting",
      "Use clean heading hierarchy, concise copy, and relevant internal links",
      "Close every informational guide with a clear next inquiry or service link",
    ],
    body: [
      "Search engines reward articles written cleanly for real human questions first: focused headings, fast-loading visuals with helpful alt text, and structured links back to your core commercial service pages.",
      "Pair editorial clarity with descriptive meta descriptions and internal links across related city and service pages so crawlers index content cleanly.",
    ],
    relatedHref: "/seo-services-in-chennai",
    relatedLabel: "SEO Services Chennai",
  },
  {
    id: "google-discover-optimization",
    title: "Is your business advanced for Google Discover? This guide is for you!",
    date: "October 2, 2024",
    category: "SEO",
    summary:
      "Understanding how Google Discover surfaces relevant brand content directly to audiences through personalized feeds without explicit search queries.",
    readTime: "3 min read",
    takeaways: [
      "Prioritize timely, trustworthy industry guides and clean mobile UX",
      "Ensure fast page loads and clear high-resolution article visuals",
      "Keep entity signals, brand metadata, and content quality consistent",
    ],
    body: [
      "Google Discover introduces informative brand guides to interested readers inside mobile search feeds before they even type a keyword.",
      "Strong mobile speed, original insights, clear editorial authorship/company provenance, and high-clarity media increase eligibility across personalized discovery surfaces.",
    ],
    relatedHref: "/seo-services-in-bhubaneswar",
    relatedLabel: "SEO Services Bhubaneswar",
  },
  {
    id: "strong-website-revenue-impact",
    title: "Why a Strong Business Website Drives Measurable Growth",
    date: "October 2, 2024",
    category: "Web Design & Brand",
    summary:
      "A fast, credible business website establishes trust at first glance, strengthens conversion clarity, and compounds return across search and paid campaigns.",
    readTime: "3 min read",
    takeaways: [
      "Eliminates slow page loads and confusing menus on smartphones",
      "Connects every paid ad click cleanly to a focused landing page",
      "Turns anonymous site visits into phone, WhatsApp, and quote leads",
    ],
    body: [
      "Sending paid clicks or hard-won organic visitors onto outdated, slow pages wastes advertising budget. Every campaign performs better when backed by logical navigation and crisp mobile UX.",
      "Built-in inquiry paths—short forms, direct click-to-call links, and instant WhatsApp prompts—help interested buyers reach your team immediately.",
    ],
    relatedHref: "/responsive-web-design-in-chennai",
    relatedLabel: "Responsive Web Design",
  },
  {
    id: "logo-design-significance",
    title: "Significance of a Logo Design Service",
    date: "October 2, 2024",
    category: "Web Design & Brand",
    summary:
      "A logo design service is vital for establishing your brand identity, making your business memorable, and helping you stand out in competitive markets.",
    readTime: "3 min read",
    takeaways: [
      "Creates immediate visual recognition across site headers and social feeds",
      "Keeps brand marks crisp at small favicon sizes and large print banners",
      "Pairs visual identity cleanly with bespoke UI systems and typography",
    ],
    body: [
      "Distinctive logo crafting gives businesses an unmistakable signature before a single headline is read. Clean vector geometry ensures trademarks remain legible from browser favicons up to signage.",
      "When website design, custom graphics, and typography share cohesive visual rules, brand credibility rises immediately across customer touchpoints.",
    ],
    relatedHref: "/website-design-in-chennai",
    relatedLabel: "Web Designing Chennai",
  },
  {
    id: "grow-youtube-channel",
    title: "5 Ways to Grow Your YouTube Channel",
    date: "October 2, 2024",
    category: "Social & Video",
    summary:
      "Boost your YouTube channel by creating engaging content, optimizing titles and tags, promoting across platforms, collaborating, and engaging with viewers.",
    readTime: "4 min read",
    takeaways: [
      "Optimize video titles, descriptions, and topic tags for search intent",
      "Cross-promote product demos and explainers inside site pages and blogs",
      "Respond consistently to viewer questions to strengthen community trust",
    ],
    body: [
      "Video walkthroughs, product demonstrations, and clear customer explainers on YouTube serve both audience discovery and conversion trust when embedded cleanly alongside service pages.",
      "Aligning video metadata with high-intent keywords connects YouTube discovery directly back to website inquiries.",
    ],
    relatedHref: "/digital-marketing-services-in-chennai",
    relatedLabel: "Digital Marketing Services",
  },
  {
    id: "ideal-facebook-post",
    title: "How to Write the Ideal Facebook Post",
    date: "October 2, 2024",
    category: "Social & Video",
    summary:
      "To craft the ideal Facebook post, know your audience, keep copy concise, use visuals, ask questions, include a clear call to action, and stay authentic.",
    readTime: "3 min read",
    takeaways: [
      "Lead with clear audience value and concise, scannable copy",
      "Include purposeful visuals and interactive prompts encouraging comments",
      "Attach a direct call to action routing visitors to landing pages",
    ],
    body: [
      "Social media optimization thrives on concise, useful posts paired with strong visuals and direct calls to action rather than repetitive automated updates.",
      "Engaging directly with comments and sharing relevant product updates builds real community trust alongside paid campaigns.",
    ],
    relatedHref: "/best-digital-marketing-company-in-chennai",
    relatedLabel: "Digital Marketing Chennai",
  },
  {
    id: "social-media-marketing-essentials",
    title: "Why Social Media Marketing Matters for Every Business",
    date: "October 2, 2024",
    category: "Social & Video",
    summary:
      "Social media marketing builds brand awareness, connects companies directly with customers, and supports consistent referral traffic and sales inquiries.",
    readTime: "3 min read",
    takeaways: [
      "Connects brands with active audiences on LinkedIn, Instagram, Facebook & X",
      "Amplifies content marketing, seasonal offers, and video launches",
      "Supports fast, transparent responses to customer questions and feedback",
    ],
    body: [
      "Social channels allow regional businesses to stay visible between purchase cycles, share new project launches, and build trust through human responsiveness.",
      "Coordinating social outreach with SEO and Google Ads reinforces credibility whenever prospects research your brand before calling.",
    ],
    relatedHref: "/best-digital-marketing-company-in-bhubaneswar",
    relatedLabel: "Digital Marketing Bhubaneswar",
  },
  {
    id: "holi-2022-brand-posts",
    title: "Top Digital Brand Campaigns & Creative Visual Takeaways",
    date: "October 2, 2024",
    category: "Social & Video",
    summary:
      "Highlights from memorable seasonal digital campaigns that paired festive creativity, clear brand identity, and timely audience engagement.",
    readTime: "3 min read",
    takeaways: [
      "Timely cultural moments drive natural shares when tied authentically to brand voice",
      "Clean graphic execution helps social creative stand out inside busy mobile feeds",
      "Seasonal campaigns work best alongside landing offers or email outreach",
    ],
    body: [
      "Seasonal campaign creatives give businesses natural opportunities to reconnect with subscribers via social feeds and email newsletters.",
      "Keeping messaging authentic, light on clutter, and aligned to real customer offers maximizes festive engagement without sacrificing brand tone.",
    ],
    relatedHref: "/best-digital-marketing-company-in-chennai",
    relatedLabel: "Explore Digital Marketing",
  },
];
