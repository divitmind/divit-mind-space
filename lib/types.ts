// Site Settings Types from Sanity

export interface SocialLink {
  platform: string;
  url: string;
  icon: string | null;
}

export interface ContactInfo {
  phone: string;
  phoneLink: string;
  whatsapp: string;
  email: string;
  address: string;
  addressShort: string;
  mapLink: string;
  workingHours: string;
}

export interface TrustMetrics {
  familiesCount: string;
  specialistsCount: string;
  servicesCount: string;
  googleRating: string;
  googleReviewsUrl: string;
}

export const APPROVED_METRICS: TrustMetrics & { approach: string } = {
  familiesCount: "200+",
  specialistsCount: "10+",
  servicesCount: "30",
  googleRating: "4.9 / 5",
  googleReviewsUrl: "",
  approach: "Holistic Family Approach",
};

export interface FooterContent {
  tagline: string;
  description: string;
}

export interface QuickLink {
  label: string;
  href: string;
}

export interface NavigationSettings {
  quickLinks: QuickLink[];
  headerCtaText: string;
  headerCtaMobileText: string;
  headerCtaLink: string;
  joinTeamText: string;
}

export interface ServiceCategoryCard {
  title: string;
  outcome: string;
  href: string;
  icon: "clipboard" | "heart" | "compass" | "graduation" | "activity" | "stethoscope";
}

export interface WhoNeedsItCard {
  title: string;
  description: string;
  icon: "users" | "building" | "briefcase";
}

export interface HomepageSettings {
  heroDescription: string;
  rollingAudiences: string[];
  rollingSchools: string[];
  ctaPrimary: string;
  ctaSecondary: string;
  faqTitle: string;
  faqSubtitle: string;
  faqs: FAQ[];
  heroImage?: {
    asset: { url: string };
    alt?: string;
  };
  heroImageAlt?: string;
  missionStatement?: string;
  serviceCategories?: ServiceCategoryCard[];
  whoNeedsItTitle?: string;
  whoNeedsIt?: WhoNeedsItCard[];
}

export interface ServicesPageSettings {
  allServicesDescription: string;
  assessmentsDescription: string;
  therapyDescription: string;
  guidanceDescription: string;
  programsDescription: string;
}

export interface ProcessStep {
  title: string;
  description: string;
}

export interface FAQ {
  question: string;
  answer: string;
}

export interface ContactPageSettings {
  heroTitle: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  processTitle: string;
  processSubtitle: string;
  processSteps: ProcessStep[];
  faqTitle: string;
  faqs: FAQ[];
  qrCode?: {
    asset: { _ref: string };
  };
  trustBadge1?: string;
  trustBadge2?: string;
}

export interface AboutPageSettings {
  faqs: FAQ[];
}

export interface CareersPageSettings {
  faqs: FAQ[];
}

export interface SiteSettings {
  contact: ContactInfo;
  socialLinks: SocialLink[];
  metrics: TrustMetrics;
  footer: FooterContent;
  navigation: NavigationSettings;
  homepage: HomepageSettings;
  servicesPage: ServicesPageSettings;
  contactPage: ContactPageSettings;
  aboutPage: AboutPageSettings;
  careersPage: CareersPageSettings;
}
