import type { ReactNode } from "react";

export type BrandVariant = "agency" | "joki";

export interface NavLinkItem {
  label: string;
  href: string;
  external?: boolean;
  badge?: string;
}

export interface MegaMenuCardItem {
  title: string;
  description: string;
  href: string;
  badge?: string;
  icon?: ReactNode;
}

export interface ServiceMenuConfig {
  label: string;
  cards: MegaMenuCardItem[];
  quickLinks?: NavLinkItem[];
  quickLinksTitle?: string;
  footerLink?: NavLinkItem;
}

export interface PortfolioMenuConfig {
  label: string;
  cards: MegaMenuCardItem[];
  segments?: string[];
  footerLink?: NavLinkItem;
}

export interface HeroAvatarItem {
  src: string;
  alt: string;
}

export interface PartnerItem {
  name: string;
  subtitle?: string;
  icon?: ReactNode;
  image?: {
    src: string;
    alt: string;
    className?: string;
  };
  showLabel?: boolean;
}

export interface ServiceExplorerItem {
  id: string;
  title: string;
  description: string;
  href: string;
  ctaLabel?: string;
  icon?: ReactNode;
  primaryVisual: {
    src: string;
    alt: string;
  };
  secondaryVisual: {
    src: string;
    alt: string;
  };
  visualContent?: ReactNode;
}

export interface AboutMetricCard {
  title: string;
  value: string;
  description: string;
  visual?: ReactNode;
}

export interface NumberedFeatureItem {
  id: string;
  number: string;
  title: string;
  description: string;
  href: string;
  ctaLabel?: string;
  visual?: ReactNode;
  image: {
    src: string;
    alt: string;
  };
}

export interface ProcessStepItem {
  stepLabel: string;
  title: string;
  description: string;
  icon?: ReactNode;
  visual?: ReactNode;
}

export interface WhyChooseUsItem {
  title: string;
  description: string;
  icon?: ReactNode;
  visual?: ReactNode;
  href?: string;
}

export interface ShowcaseItem {
  id: string;
  category: string;
  title: string;
  description: string;
  href: string;
  ctaLabel?: string;
  previewUrl?: string;
  image: {
    src: string;
    alt: string;
  };
}

export interface PortfolioMetadataField {
  label: string;
  value: string;
  href?: string;
  external?: boolean;
}

export interface PortfolioGalleryItem {
  src: string;
  alt: string;
}

export interface PortfolioDetailContent {
  slug: string;
  title: string;
  category: string;
  description: string;
  previewUrl?: string;
  metadata: PortfolioMetadataField[];
  tags: string[];
  gallery: PortfolioGalleryItem[];
  relatedServiceHref?: string;
  relatedServiceLabel?: string;
}

export interface PricingPackage {
  id: string;
  name: string;
  category: string;
  price: number;
  priceLabel?: string;
  description: string;
  features: string[];
  recommended?: boolean;
  turnaround?: string;
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role?: string;
  avatarSrc?: string;
  rating: number;
  chatProofLabel?: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ContactInfoItem {
  label: string;
  value: string;
  icon?: ReactNode;
  href?: string;
}

export interface FooterLinkColumn {
  title: string;
  links: NavLinkItem[];
}

export type SocialPlatform =
  | "instagram"
  | "tiktok"
  | "linkedin"
  | "github"
  | "youtube"
  | "whatsapp"
  | "x";

export interface SocialLinkItem {
  label: string;
  href: string;
  platform: SocialPlatform;
}

export interface ServiceMetricItem {
  label: string;
  value: string;
  description?: string;
}

export interface ProblemSolutionPair {
  problem: string;
  solution: string;
}

export interface TeamMemberItem {
  id: string;
  name: string;
  role: string;
  division: string;
  bio: string;
  photoSrc?: string;
  photoAlt?: string;
  linkedinUrl?: string;
  isLead?: boolean;
}
