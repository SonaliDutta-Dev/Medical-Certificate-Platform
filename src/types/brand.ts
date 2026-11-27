export type BrandId = 'dr-certificate' | 'get-medical-certificate';

export interface BrandTheme {
  headerShadow: string;
  brandText: string;
  brandBg: string;
  brandHoverBg: string;
  brandOnBg: string;
  brandShadow: string;
  softBg: string;
  softHoverBg: string;
  badgeBg: string;
  badgeText: string;
  accentText: string;
  accentIcon: string;
  ringFocus: string;
  cardBorderActive: string;
  cardBgActive: string;
  heroGlowPrimary: string;
  heroGlowSecondary: string;
  stepCircleClasses: [string, string, string];
  serviceButtonClass: string;
}

export interface BrandNavLink {
  label: string;
  action: 'scroll' | 'guides' | 'conditions' | 'tools' | 'legal' | 'external';
  target: string;
}

export interface CountryCoverageItem {
  id: string;
  name: string;
  badgeText: string;
  priceDisplay: string;
  description: string;
  secondaryMetaLabel: string;
  secondaryMetaValue: string;
  keywords: string;
  featured?: boolean;
  fullSpan?: boolean;
  externalUrl?: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle?: string;
  priceDisplay?: string;
  icon: string;
  description: string;
  bullets: string[];
  categoryLabel: string;
  ctaLabel: string;
  externalUrl: string;
}

export interface GuideItem {
  id: string;
  category: string;
  readTime: string;
  title: string;
  jurisdiction: string;
  excerpt: string;
  body: string[];
  externalUrl?: string;
}

export interface ConditionItem {
  id: string;
  name: string;
  category: string;
  typicalNote: string;
  summary: string;
}

export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
}

export interface LegalDocEntry {
  id: string;
  label: string;
  title: string;
  jurisdiction: string;
  paragraphs: string[];
  externalUrl: string;
}

export interface HeroMetric {
  label: string;
  value: string;
  description: string;
  icon: string;
}

export interface HowItWorksStep {
  numberLabel: string;
  title: string;
  description: string;
  footerLabel: string;
  footerIcon: string;
}

export interface BrandConfig {
  id: BrandId;
  slug: '/dr-certificate' | '/get-medical-certificate';
  brandName: string;
  shortMark: string;
  logoIcon: string;
  tagline: string;
  regionLabel: string;
  officialSiteUrl: string;
  officialEmail: string;
  applicationFormUrl: string;
  metadata: {
    title: string;
    description: string;
  };
  theme: BrandTheme;
  navLinks: BrandNavLink[];
  primaryCtaLabel: string;
  hero: {
    eyebrow: string;
    eyebrowMeta: string;
    secondaryBadge: string;
    headlinePrefix: string;
    headlineHighlight: string;
    subtitle: string;
    primaryCta: string;
    secondaryCtaLabel: string;
    secondaryCtaAction: 'scroll-countries' | 'open-tools';
    microProofs: Array<{ icon: string; text: string }>;
    centerpiece: {
      eyebrow: string;
      title: string;
      statusBadge: string;
      metrics: [HeroMetric, HeroMetric, HeroMetric];
      footerText: string;
      footerLinkLabel: string;
      footerLinkTarget: string;
    };
  };
  countriesSection: {
    id: string;
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    initialFeaturedOnly: boolean;
    expandLabel?: string;
    collapseLabel?: string;
    expandHelper?: string;
    collapseHelper?: string;
    emptySearchMessage: string;
    items: CountryCoverageItem[];
  };
  servicesSection: {
    id: string;
    badge: string;
    title: string;
    subtitle: string;
    items: ServiceItem[];
    columns: 2 | 3;
  };
  howItWorksSection: {
    id: string;
    badge: string;
    title: string;
    subtitle: string;
    steps: [HowItWorksStep, HowItWorksStep, HowItWorksStep];
    ctaBanner: {
      title: string;
      subtitle: string;
      buttonLabel: string;
    };
  };
  toolsSection?: {
    id: string;
    badge: string;
    title: string;
    subtitle: string;
    externalToolsUrl: string;
    externalToolsLabel: string;
    featuredTools: Array<{
      id: 'note-checker' | 'ssp' | 'rules' | 'fit-to-fly';
      title: string;
      category: string;
      icon: string;
      badge: string;
      description: string;
    }>;
  };
  resourcesSection: {
    id: string;
    badge: string;
    title: string;
    subtitle: string;
    externalLabel: string;
    externalUrl: string;
    guides: GuideItem[];
    conditionsTitle?: string;
    conditions?: ConditionItem[];
  };
  faqSection: {
    id: string;
    badge: string;
    title: string;
    subtitle: string;
    items: FaqEntry[];
  };
  emergencyNotice: {
    title: string;
    description: string;
    highlights: string[];
    badgeTop: string;
    badgeMain: string;
  };
  applicationModal: {
    title: string;
    subtitle: string;
    pricingNote: string;
    consultationNote: string;
    limitationsBullets: string[];
    redirectButtonLabel: string;
  };
  footer: {
    description: string;
    entityDetails: Array<{ label: string; value: string }>;
    resourcesHeading: string;
    legalHeading: string;
    emergencyDisclaimer: string;
    copyright: string;
  };
  legalDocs: LegalDocEntry[];
}
