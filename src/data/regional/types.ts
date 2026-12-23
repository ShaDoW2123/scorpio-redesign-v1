export type StageIconKind =
  | "code"
  | "layout"
  | "palette"
  | "sliders"
  | "search"
  | "barChart"
  | "server"
  | "shield"
  | "globe"
  | "users"
  | "cpu"
  | "fileCheck";

export interface StageStepCard {
  icon: StageIconKind;
  title: string;
  detail: string;
}

export interface RegionalFaqItem {
  id: string;
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export interface RegionalNavEntry {
  indexLabel: string;
  shortLabel: string;
  slug: string;
  city: "Chennai" | "Bhubaneswar" | "Chennai & India";
}

export interface RegionalPageData {
  slug: string;
  legacyPhpPath: string;
  stageCode: string;
  metaTitle: string;
  metaDescription: string;
  heroTitle: string;
  heroHighlight: string;
  heroLeadBold: string;
  heroLead: string;
  heroPrimaryCta: string;
  quoteOption: string;
  contextHeading: string;
  contextSubtitle: string;
  contextParagraphs: string[];
  deckHeading: string;
  deckSubtitle: string;
  deckCards: StageStepCard[];
  deliverablesHeading: string;
  deliverablesSubtitle: string;
  deliverables: string[];
  toolsHeading: string;
  tools: string[];
  scopeMetaHeading: string;
  scopeMetaValue: string;
  faqHeading: string;
  faqLead: string;
  faqs: RegionalFaqItem[];
  proofPlateIds?: string[];
}
