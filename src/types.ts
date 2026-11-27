export type BrandRoute = 'hub' | 'dr-certificate' | 'get-medical-certificate';

export interface SeaCountry {
  id: string;
  name: string;
  flag: string;
  currencyLabel: string;
  currencyCode: string;
  price: string;
  description: string;
  complianceBadge: string;
  applyLabel: string;
  keywords: string;
  fullSpan?: boolean;
}

export interface EuTerritory {
  id: string;
  name: string;
  localTerm: string;
  description: string;
  selfCertLimit: string;
  filingDeadline: string;
  keywords: string;
  featured: boolean;
}

export interface CertificatePortfolio {
  id: string;
  title: string;
  subtitle?: string;
  price?: string;
  altPrice?: string;
  icon: string;
  accentColor: 'primary' | 'secondary' | 'tertiary';
  description: string;
  bullets: string[];
  categoryLabel: string;
  ctaLabel: string;
}

export interface ClinicalGuide {
  id: string;
  brand: 'dr-certificate' | 'get-medical-certificate';
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  body: string[];
  jurisdiction: string;
}

export interface ClinicalCondition {
  id: string;
  name: string;
  category: string;
  typicalAbsence: string;
  summary: string;
  telehealthEligible: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface ClinicalToolItem {
  id: string;
  title: string;
  category: string;
  icon: string;
  badge: string;
  description: string;
  interactiveTab?: 'ssp' | 'rules' | 'fit-to-fly' | 'verify';
}

export interface IssuedCertificateRecord {
  referenceId: string;
  brand: 'dr-certificate' | 'get-medical-certificate';
  patientName: string;
  country: string;
  certificateType: string;
  issuedDate: string;
  validFrom: string;
  validTo: string;
  practitionerName: string;
  licenseNumber: string;
  status: 'Verified' | 'Pending Review';
  hash: string;
}

export type LegalDocKey =
  | 'terms-sea'
  | 'terms-eu'
  | 'privacy-sea'
  | 'privacy-eu'
  | 'refund-sea'
  | 'refund-eu'
  | 'verification-protocol'
  | 'eu-directive';
