import type { SanityImageObject } from "@sanity/image-url";

export type SanityImageWithAlt = SanityImageObject & {
  alt?: string;
};

export type HeroContent = {
  eyebrow?: string;
  headline: string;
  subheadline?: string;
  supportingText?: string;
  ctaLabel?: string;
  ctaHref?: string;
  motifCaption?: string;
  backgroundImage?: SanityImageWithAlt;
};

export type QuoteBlock = {
  quote: string;
  attribution?: string;
};

export type HeroSectionBlock = {
  _key: string;
  _type: "heroSection";
  hero: HeroContent;
};

export type MeaningSectionBlock = {
  _key: string;
  _type: "meaningSection";
  eyebrow?: string;
  title: string;
  body?: string;
  quote?: QuoteBlock;
};

export type CapabilityGroupBlock = {
  title: string;
  summary?: string;
  signals?: string[];
};

export type CapabilitiesSectionBlock = {
  _key: string;
  _type: "capabilitiesSection";
  eyebrow?: string;
  title: string;
  introduction?: string;
  groups: CapabilityGroupBlock[];
};

export type ProjectSignalBlock = {
  title: string;
  descriptor?: string;
  category?: string;
  image?: SanityImageWithAlt;
};

export type SignalsSectionBlock = {
  _key: string;
  _type: "signalsSection";
  eyebrow?: string;
  title: string;
  introduction?: string;
  signals: ProjectSignalBlock[];
};

export type PhilosophyPillar = { title: string; body?: string };

export type PhilosophyContent = {
  eyebrow?: string;
  title: string;
  introduction?: string;
  pillars?: PhilosophyPillar[];
  quote?: QuoteBlock;
};

export type BuildPhilosophySectionBlock = {
  _key: string;
  _type: "buildPhilosophySection";
  content: PhilosophyContent;
};

export type ExperimentItem = { title: string; note?: string };

export type ExperimentsSectionBlock = {
  _key: string;
  _type: "experimentsSection";
  eyebrow?: string;
  title: string;
  lead?: string;
  items?: ExperimentItem[];
};

export type HomepageSection =
  | HeroSectionBlock
  | MeaningSectionBlock
  | CapabilitiesSectionBlock
  | SignalsSectionBlock
  | BuildPhilosophySectionBlock
  | ExperimentsSectionBlock;

export type SeoFields = {
  metaTitle?: string;
  metaDescription?: string;
  keywords?: string[];
  ogImage?: SanityImageWithAlt;
};

export type FooterSignatureData = {
  inscription?: string;
  sealPhrase?: string;
  poweredPrefix?: string;
  brandName?: string;
  glyphLabel?: string;
  monogramImage?: SanityImageWithAlt;
};

export type SiteSettingsData = {
  siteTitle?: string;
  defaultSeo?: SeoFields;
  footer?: FooterSignatureData;
};

export type HomepageData = {
  title?: string;
  slug?: { current?: string };
  seo?: SeoFields;
  sections?: HomepageSection[];
};
