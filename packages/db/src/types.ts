import type {
  FaqItem,
  PortfolioGalleryItem,
  ProblemSolutionPair,
  ServiceMetricItem,
} from "@jurukode/ui";

export type CmsSiteKey = "agency" | "joki";

export type CmsContentModule =
  | "portfolios"
  | "blog"
  | "pricing"
  | "services"
  | "testimonials"
  | "team"
  | "settings";

export const CMS_CACHE_TAGS = {
  portfolios: (siteKey: CmsSiteKey) => `cms:${siteKey}:portfolios`,
  blog: (siteKey: CmsSiteKey) => `cms:${siteKey}:blog`,
  pricing: (siteKey: CmsSiteKey) => `cms:${siteKey}:pricing`,
  services: (siteKey: CmsSiteKey) => `cms:${siteKey}:services`,
  testimonials: (siteKey: CmsSiteKey) => `cms:${siteKey}:testimonials`,
  teamMembers: (siteKey: CmsSiteKey) => `cms:${siteKey}:team`,
  settings: (siteKey: CmsSiteKey) => `cms:${siteKey}:settings`,
  allForSite: (siteKey: CmsSiteKey) => `cms:${siteKey}:all`,
} as const;

export interface CmsPortfolioRecord {
  id?: string;
  siteKey: CmsSiteKey;
  slug: string;
  segment: string;
  category: string;
  categoryLabel: string;
  entityLabel: string;
  launchDate: string;
  publishedAt: string;
  title: string;
  description: string;
  impactMetric: string;
  projectUrl?: string;
  projectStatusLabel: string;
  stack: string[];
  imageSrc: string;
  imageAlt: string;
  gallery: PortfolioGalleryItem[];
  relatedServiceHref: string;
  relatedServiceLabel: string;
  sortOrder: number;
  isPublished: boolean;
  updatedAt?: string;
}

export interface CmsBlogPostRecord {
  id?: string;
  siteKey: CmsSiteKey;
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  category: string;
  keywords: string[];
  author: string;
  readingTime: string;
  content: string;
  isPublished: boolean;
  updatedAt?: string;
}

export interface CmsPricingPackageRecord {
  id?: string;
  siteKey: CmsSiteKey;
  packageKey: string;
  name: string;
  category: string;
  price: number;
  priceLabel?: string;
  description: string;
  features: string[];
  recommended: boolean;
  turnaround?: string;
  sortOrder: number;
  isPublished: boolean;
  updatedAt?: string;
}

export interface CmsServiceRecord {
  id?: string;
  siteKey: CmsSiteKey;
  serviceKey: string;
  slug: string;
  routePath: string;
  name: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  heroTitleTop: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroImageSrc: string;
  heroImageAlt: string;
  demoVariant?: string;
  minPrice: number;
  maxPrice: number;
  pricingCategories: string[];
  metrics: ServiceMetricItem[];
  deliverables: string[];
  problemSolutions: ProblemSolutionPair[];
  faqs: FaqItem[];
  sortOrder: number;
  isPublished: boolean;
  updatedAt?: string;
}

export interface CmsTestimonialRecord {
  id?: string;
  siteKey: CmsSiteKey;
  itemKey: string;
  quote: string;
  author: string;
  role?: string;
  avatarSrc?: string;
  rating: number;
  chatProofLabel?: string;
  sortOrder: number;
  isPublished: boolean;
  updatedAt?: string;
}

export interface CmsTeamMemberRecord {
  id?: string;
  siteKey: CmsSiteKey;
  memberKey: string;
  name: string;
  role: string;
  division: string;
  bio: string;
  photoSrc?: string;
  photoAlt?: string;
  linkedinUrl?: string;
  isLead: boolean;
  sortOrder: number;
  isPublished: boolean;
  updatedAt?: string;
}

export interface CmsSiteSettingsRecord {
  siteKey: CmsSiteKey;
  brandName: string;
  legalName: string;
  tagline: string;
  description: string;
  siteUrl: string;
  contactEmail: string;
  whatsappPhone: string;
  phoneDisplay: string;
  address: string;
  operatingHours: string;
  announcementItems: string[];
  updatedAt?: string;
}

export interface CmsSeedBundle {
  siteKey: CmsSiteKey;
  portfolios: CmsPortfolioRecord[];
  blogPosts: CmsBlogPostRecord[];
  pricingPackages: CmsPricingPackageRecord[];
  services: CmsServiceRecord[];
  testimonials: CmsTestimonialRecord[];
  teamMembers: CmsTeamMemberRecord[];
  settings: CmsSiteSettingsRecord;
}
