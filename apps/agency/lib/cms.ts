import { unstable_cache } from "next/cache";
import {
  getAllBlogPosts,
  getBlogPostBySlug,
  type BlogPostDetail,
  type BlogPostSummary,
} from "@jurukode/content";
import {
  CMS_CACHE_TAGS,
  fetchPublishedBlogPostBySlug,
  fetchPublishedBlogPosts,
  fetchPublishedPortfolioBySlug,
  fetchPublishedPortfolios,
  fetchPublishedPricingPackages,
  fetchPublishedServices,
  fetchPublishedTeamMembers,
  fetchPublishedTestimonials,
  fetchSiteSettings,
  isSupabaseConfigured,
  type CmsBlogPostRecord,
  type CmsPortfolioRecord,
  type CmsPricingPackageRecord,
  type CmsServiceRecord,
  type CmsTeamMemberRecord,
  type CmsTestimonialRecord,
} from "@jurukode/db";
import { buildWhatsAppUrl } from "@jurukode/seo";
import type { PricingPackage, TeamMemberItem, TestimonialItem } from "@jurukode/ui";
import {
  AGENCY_PORTFOLIO,
  getAgencyPortfolioBySlug,
  type AgencyPortfolioDetail,
} from "@/data/portfolio";
import {
  AGENCY_PACKAGES,
  AGENCY_PRICING_CATEGORIES,
  getPackagesByCategories,
} from "@/data/pricing";
import {
  AGENCY_SERVICE_LIST,
  AGENCY_SERVICES,
  type AgencyServiceDefinition,
  type AgencyServiceKey,
} from "@/data/services";
import {
  AGENCY_SITE_CONFIG,
  getAgencyContactItems,
  getAgencyEmail,
  getAgencySiteUrl,
  getAgencyWhatsAppPhone,
} from "@/data/site";
import { AGENCY_TEAM_MEMBERS } from "@/data/team";
import { AGENCY_TESTIMONIALS } from "@/data/testimonials";
import { getAgencyBlogDir } from "@/lib/blog";

const SITE_KEY = "agency" as const;

async function withCmsCache<T>(
  keyParts: string[],
  tag: string,
  fetcher: () => Promise<T>,
): Promise<T> {
  if (!isSupabaseConfigured()) {
    return fetcher();
  }
  try {
    return await unstable_cache(fetcher, keyParts, {
      tags: [tag, CMS_CACHE_TAGS.allForSite(SITE_KEY)],
      revalidate: 3600,
    })();
  } catch {
    return fetcher();
  }
}

function mapCmsPortfolioToAgency(row: CmsPortfolioRecord): AgencyPortfolioDetail {
  const validSegments: AgencyPortfolioDetail["segment"][] = [
    "Pemerintah",
    "Korporasi",
    "Agensi",
    "UMKM",
  ];
  const segment = validSegments.includes(
    row.segment as AgencyPortfolioDetail["segment"],
  )
    ? (row.segment as AgencyPortfolioDetail["segment"])
    : "Korporasi";

  return {
    id: row.slug,
    slug: row.slug,
    segment,
    category: row.category,
    categoryLabel: row.categoryLabel,
    clientName: row.entityLabel,
    launchDate: row.launchDate,
    publishedAt: row.publishedAt,
    impactMetric: row.impactMetric,
    ...(row.projectUrl
      ? { projectUrl: row.projectUrl, previewUrl: row.projectUrl }
      : {}),
    projectStatusLabel: row.projectStatusLabel,
    stack: row.stack,
    title: row.title,
    description: row.description,
    href: `/portfolio/${row.slug}`,
    ctaLabel: "LIHAT DETAIL PROYEK",
    image: {
      src: row.imageSrc,
      alt: row.imageAlt,
    },
    gallery:
      row.gallery.length > 0
        ? row.gallery
        : [{ src: row.imageSrc, alt: row.imageAlt }],
    relatedServiceHref: row.relatedServiceHref,
    relatedServiceLabel: row.relatedServiceLabel,
  };
}

function mapCmsBlogToDetail(row: CmsBlogPostRecord): BlogPostDetail {
  return {
    slug: row.slug,
    title: row.title,
    description: row.description,
    publishedAt: row.publishedAt,
    category: row.category,
    keywords: row.keywords,
    author: row.author,
    readingTime: row.readingTime,
    content: row.content,
  };
}

function mapCmsPricingToUi(row: CmsPricingPackageRecord): PricingPackage {
  return {
    id: row.packageKey,
    name: row.name,
    category: row.category,
    price: row.price,
    ...(row.priceLabel ? { priceLabel: row.priceLabel } : {}),
    description: row.description,
    features: row.features,
    recommended: row.recommended,
    ...(row.turnaround ? { turnaround: row.turnaround } : {}),
  };
}

function mapCmsTestimonialToUi(row: CmsTestimonialRecord): TestimonialItem {
  return {
    id: row.itemKey,
    quote: row.quote,
    author: row.author,
    ...(row.role ? { role: row.role } : {}),
    ...(row.avatarSrc ? { avatarSrc: row.avatarSrc } : {}),
    rating: row.rating,
    ...(row.chatProofLabel ? { chatProofLabel: row.chatProofLabel } : {}),
  };
}

function mapCmsTeamMemberToUi(row: CmsTeamMemberRecord): TeamMemberItem {
  return {
    id: row.memberKey,
    name: row.name,
    role: row.role,
    division: row.division,
    bio: row.bio,
    ...(row.photoSrc ? { photoSrc: row.photoSrc } : {}),
    ...(row.photoAlt ? { photoAlt: row.photoAlt } : {}),
    ...(row.linkedinUrl ? { linkedinUrl: row.linkedinUrl } : {}),
    isLead: Boolean(row.isLead),
  };
}

function mergeAgencyService(
  fallback: AgencyServiceDefinition,
  remote?: CmsServiceRecord,
): AgencyServiceDefinition {
  if (!remote) {
    return fallback;
  }
  return {
    ...fallback,
    slug: remote.routePath || fallback.slug,
    name: remote.name || fallback.name,
    seoTitle: remote.metaTitle || fallback.seoTitle,
    seoDescription: remote.metaDescription || fallback.seoDescription,
    keywords: remote.keywords.length > 0 ? remote.keywords : fallback.keywords,
    heroTitleTop: remote.heroTitleTop || fallback.heroTitleTop,
    heroTitleHighlight:
      remote.heroTitleHighlight || fallback.heroTitleHighlight,
    heroSubtitle: remote.heroSubtitle || fallback.heroSubtitle,
    heroImage: remote.heroImageSrc
      ? { src: remote.heroImageSrc, alt: remote.heroImageAlt }
      : fallback.heroImage,
    minPrice: remote.minPrice || fallback.minPrice,
    maxPrice: remote.maxPrice || fallback.maxPrice,
    pricingCategories:
      remote.pricingCategories.length > 0
        ? remote.pricingCategories
        : fallback.pricingCategories,
    metrics: remote.metrics.length > 0 ? remote.metrics : fallback.metrics,
    deliverables:
      remote.deliverables.length > 0
        ? remote.deliverables
        : fallback.deliverables,
    problemSolutions:
      remote.problemSolutions.length > 0
        ? remote.problemSolutions
        : fallback.problemSolutions,
    faqs: remote.faqs.length > 0 ? remote.faqs : fallback.faqs,
    demoVariant:
      (remote.demoVariant as AgencyServiceDefinition["demoVariant"]) ||
      fallback.demoVariant,
  };
}

export async function getAgencyPortfolios(): Promise<AgencyPortfolioDetail[]> {
  return withCmsCache(
    ["cms", SITE_KEY, "portfolios"],
    CMS_CACHE_TAGS.portfolios(SITE_KEY),
    async () => {
      try {
        const remote = await fetchPublishedPortfolios(SITE_KEY);
        if (remote && remote.length > 0) {
          return remote.map(mapCmsPortfolioToAgency);
        }
      } catch {
        // fallback to static catalog
      }
      return AGENCY_PORTFOLIO;
    },
  );
}

export async function getAgencyPortfolioItemBySlug(
  slug: string,
): Promise<AgencyPortfolioDetail | undefined> {
  return withCmsCache(
    ["cms", SITE_KEY, "portfolio", slug],
    CMS_CACHE_TAGS.portfolios(SITE_KEY),
    async () => {
      try {
        const remote = await fetchPublishedPortfolioBySlug(SITE_KEY, slug);
        if (remote) {
          return mapCmsPortfolioToAgency(remote);
        }
      } catch {
        // fallback to static catalog
      }
      return getAgencyPortfolioBySlug(slug);
    },
  );
}

export async function getAgencyBlogPosts(): Promise<BlogPostSummary[]> {
  return withCmsCache(
    ["cms", SITE_KEY, "blog-list"],
    CMS_CACHE_TAGS.blog(SITE_KEY),
    async () => {
      try {
        const remote = await fetchPublishedBlogPosts(SITE_KEY);
        if (remote && remote.length > 0) {
          return remote.map((row) => {
            const detail = mapCmsBlogToDetail(row);
            return {
              slug: detail.slug,
              title: detail.title,
              description: detail.description,
              publishedAt: detail.publishedAt,
              category: detail.category,
              keywords: detail.keywords,
              author: detail.author,
              readingTime: detail.readingTime,
            };
          });
        }
      } catch {
        // fallback to local MDX files
      }
      return getAllBlogPosts(getAgencyBlogDir());
    },
  );
}

export async function getAgencyBlogPost(
  slug: string,
): Promise<BlogPostDetail | null> {
  return withCmsCache(
    ["cms", SITE_KEY, "blog-post", slug],
    CMS_CACHE_TAGS.blog(SITE_KEY),
    async () => {
      try {
        const remote = await fetchPublishedBlogPostBySlug(SITE_KEY, slug);
        if (remote) {
          return mapCmsBlogToDetail(remote);
        }
      } catch {
        // fallback to local MDX files
      }
      return getBlogPostBySlug(getAgencyBlogDir(), slug);
    },
  );
}

export async function getAgencyPricingData(): Promise<{
  categories: string[];
  packages: PricingPackage[];
}> {
  return withCmsCache(
    ["cms", SITE_KEY, "pricing"],
    CMS_CACHE_TAGS.pricing(SITE_KEY),
    async () => {
      try {
        const remote = await fetchPublishedPricingPackages(SITE_KEY);
        if (remote && remote.length > 0) {
          const packages = remote.map(mapCmsPricingToUi);
          const categories = Array.from(new Set(packages.map((p) => p.category)));
          return { categories, packages };
        }
      } catch {
        // fallback to static packages
      }
      return {
        categories: [...AGENCY_PRICING_CATEGORIES],
        packages: AGENCY_PACKAGES,
      };
    },
  );
}

export async function getAgencyPricingPackagesByCategories(
  categories: string[],
): Promise<PricingPackage[]> {
  const { packages } = await getAgencyPricingData();
  const filtered = packages.filter((pkg) => categories.includes(pkg.category));
  return filtered.length > 0 ? filtered : getPackagesByCategories(categories);
}

export async function getAgencyServiceList(): Promise<AgencyServiceDefinition[]> {
  return withCmsCache(
    ["cms", SITE_KEY, "services"],
    CMS_CACHE_TAGS.services(SITE_KEY),
    async () => {
      try {
        const remote = await fetchPublishedServices(SITE_KEY);
        if (remote && remote.length > 0) {
          const byKey = new Map(remote.map((item) => [item.serviceKey, item]));
          return AGENCY_SERVICE_LIST.map((base) =>
            mergeAgencyService(base, byKey.get(base.key)),
          );
        }
      } catch {
        // fallback to static services
      }
      return AGENCY_SERVICE_LIST;
    },
  );
}

export async function getAgencyServiceByKey(
  key: AgencyServiceKey,
): Promise<AgencyServiceDefinition> {
  const list = await getAgencyServiceList();
  return list.find((s) => s.key === key) ?? AGENCY_SERVICES[key];
}

export async function getAgencyTestimonials(): Promise<TestimonialItem[]> {
  return withCmsCache(
    ["cms", SITE_KEY, "testimonials"],
    CMS_CACHE_TAGS.testimonials(SITE_KEY),
    async () => {
      try {
        const remote = await fetchPublishedTestimonials(SITE_KEY);
        if (remote && remote.length > 0) {
          return remote.map(mapCmsTestimonialToUi);
        }
      } catch {
        // fallback to static testimonials
      }
      return AGENCY_TESTIMONIALS;
    },
  );
}

export async function getAgencyTeamMembers(): Promise<TeamMemberItem[]> {
  return withCmsCache(
    ["cms", SITE_KEY, "team"],
    CMS_CACHE_TAGS.teamMembers(SITE_KEY),
    async () => {
      try {
        const remote = await fetchPublishedTeamMembers(SITE_KEY);
        if (remote && remote.length > 0) {
          return remote.map(mapCmsTeamMemberToUi);
        }
      } catch {
        // fallback to static team members
      }
      return AGENCY_TEAM_MEMBERS;
    },
  );
}

export async function getAgencyResolvedSettings() {
  const data = await withCmsCache(
    ["cms", SITE_KEY, "settings"],
    CMS_CACHE_TAGS.settings(SITE_KEY),
    async () => {
      const defaultEmail = getAgencyEmail();
      const defaultPhone = getAgencyWhatsAppPhone();
      const defaultSiteUrl = getAgencySiteUrl();
      let remote: Awaited<ReturnType<typeof fetchSiteSettings>> = null;
      try {
        remote = await fetchSiteSettings(SITE_KEY);
      } catch {
        remote = null;
      }

      const brandName = remote?.brandName || AGENCY_SITE_CONFIG.brandName;
      const legalName = remote?.legalName || AGENCY_SITE_CONFIG.legalName;
      const tagline = remote?.tagline || AGENCY_SITE_CONFIG.tagline;
      const description = remote?.description || AGENCY_SITE_CONFIG.description;
      const siteUrl = remote?.siteUrl || defaultSiteUrl;
      const email = remote?.contactEmail || defaultEmail;
      const phoneDigits = remote?.whatsappPhone || defaultPhone;
      const phoneDisplay =
        remote?.phoneDisplay || AGENCY_SITE_CONFIG.defaultPhoneDisplay;
      const address = remote?.address || AGENCY_SITE_CONFIG.address;
      const operatingHours =
        remote?.operatingHours || AGENCY_SITE_CONFIG.operatingHours;
      const announcementItems =
        remote && remote.announcementItems.length > 0
          ? remote.announcementItems
          : [...AGENCY_SITE_CONFIG.announcementItems];

      const defaultWaHref = buildWhatsAppUrl({
        phone: phoneDigits,
        brandName,
        intent: "konsultasi",
      });

      const defaultContacts = getAgencyContactItems();
      const contactItems = remote
        ? [
            { label: "WhatsApp Sales", value: phoneDisplay, href: defaultWaHref },
            { label: "Email Resmi", value: email, href: `mailto:${email}` },
            { label: "Lokasi", value: address },
            { label: "Jam Operasional", value: operatingHours },
          ]
        : defaultContacts;

      return {
        brandName,
        legalName,
        tagline,
        description,
        siteUrl,
        email,
        phoneDigits,
        phoneDisplay,
        address,
        operatingHours,
        announcementItems,
        contactItems,
      };
    },
  );

  return {
    ...data,
    getWaCta: (customText?: string) =>
      buildWhatsAppUrl({
        phone: data.phoneDigits,
        brandName: data.brandName,
        intent: "konsultasi",
        customText,
      }),
  };
}
