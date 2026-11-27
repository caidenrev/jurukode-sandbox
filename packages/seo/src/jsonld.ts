const SCHEMA_CONTEXT = "https://schema.org";

export interface OrganizationJsonLdInput {
  name: string;
  url: string;
  logoUrl: string;
  email: string;
  telephone: string;
  sameAs?: string[];
}

export interface ServiceJsonLdInput {
  name: string;
  description: string;
  providerName: string;
  providerUrl: string;
  url: string;
  minPrice: number;
  maxPrice?: number;
}

export interface OfferCatalogItemInput {
  name: string;
  price: number;
  category: string;
}

export interface OfferCatalogJsonLdInput {
  name: string;
  providerName: string;
  url: string;
  offers: OfferCatalogItemInput[];
}

export interface FaqItemInput {
  question: string;
  answer: string;
}

export interface ArticleJsonLdInput {
  title: string;
  description: string;
  url: string;
  publishedAt: string;
  authorName: string;
  publisherName: string;
}

export interface BreadcrumbItemInput {
  name: string;
  url: string;
}

export interface CreativeWorkJsonLdInput {
  name: string;
  description: string;
  url: string;
  creatorName: string;
  datePublished?: string;
  image?: string;
  keywords?: string[];
}

/**
 * Builds Schema.org `Organization` JSON-LD metadata.
 */
export function buildOrganizationJsonLd(
  input: OrganizationJsonLdInput,
): Record<string, unknown> {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "Organization",
    name: input.name,
    url: input.url,
    logo: input.logoUrl,
    email: input.email,
    telephone: input.telephone,
    ...(input.sameAs && input.sameAs.length > 0
      ? { sameAs: input.sameAs }
      : {}),
  };
}

/**
 * Builds Schema.org `Service` JSON-LD with Indonesian (`ID`) areaServed
 * and IDR offer or price range.
 */
export function buildServiceJsonLd(
  input: ServiceJsonLdInput,
): Record<string, unknown> {
  const offers =
    input.maxPrice !== undefined
      ? {
          "@type": "AggregateOffer",
          priceCurrency: "IDR",
          lowPrice: input.minPrice,
          highPrice: input.maxPrice,
        }
      : {
          "@type": "Offer",
          priceCurrency: "IDR",
          price: input.minPrice,
        };

  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "Service",
    name: input.name,
    description: input.description,
    url: input.url,
    areaServed: "ID",
    provider: {
      "@type": "Organization",
      name: input.providerName,
      url: input.providerUrl,
    },
    offers,
  };
}

/**
 * Builds Schema.org `OfferCatalog` JSON-LD with IDR-denominated offers.
 */
export function buildOfferCatalogJsonLd(
  input: OfferCatalogJsonLdInput,
): Record<string, unknown> {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "OfferCatalog",
    name: input.name,
    url: input.url,
    provider: {
      "@type": "Organization",
      name: input.providerName,
    },
    itemListElement: input.offers.map((offer, index) => ({
      "@type": "Offer",
      position: index + 1,
      name: offer.name,
      category: offer.category,
      price: offer.price,
      priceCurrency: "IDR",
      itemOffered: {
        "@type": "Service",
        name: offer.name,
        category: offer.category,
      },
    })),
  };
}

/**
 * Builds Schema.org `FAQPage` JSON-LD from Q&A items.
 */
export function buildFaqJsonLd(items: FaqItemInput[]): Record<string, unknown> {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * Builds Schema.org `Article` JSON-LD for blog posts.
 */
export function buildArticleJsonLd(
  input: ArticleJsonLdInput,
): Record<string, unknown> {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "Article",
    headline: input.title,
    description: input.description,
    url: input.url,
    datePublished: input.publishedAt,
    dateModified: input.publishedAt,
    author: {
      "@type": "Person",
      name: input.authorName,
    },
    publisher: {
      "@type": "Organization",
      name: input.publisherName,
    },
  };
}

/**
 * Builds Schema.org `BreadcrumbList` JSON-LD from ordered navigation items.
 */
export function buildBreadcrumbJsonLd(
  items: BreadcrumbItemInput[],
): Record<string, unknown> {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Builds Schema.org `CreativeWork` JSON-LD for portfolio case-study detail pages.
 */
export function buildCreativeWorkJsonLd(
  input: CreativeWorkJsonLdInput,
): Record<string, unknown> {
  return {
    "@context": SCHEMA_CONTEXT,
    "@type": "CreativeWork",
    name: input.name,
    description: input.description,
    url: input.url,
    ...(input.datePublished ? { datePublished: input.datePublished } : {}),
    ...(input.image ? { image: input.image } : {}),
    ...(input.keywords && input.keywords.length > 0
      ? { keywords: input.keywords.join(", ") }
      : {}),
    creator: {
      "@type": "Organization",
      name: input.creatorName,
    },
  };
}
