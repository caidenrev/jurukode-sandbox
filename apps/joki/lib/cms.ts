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
  fetchPublishedTestimonials,
  fetchSiteSettings,
  isSupabaseConfigured,
  type CmsBlogPostRecord,
  type CmsPortfolioRecord,
  type CmsPricingPackageRecord,
  type CmsServiceRecord,
  type CmsTestimonialRecord,
} from "@jurukode/db";
import { buildWhatsAppUrl } from "@jurukode/seo";
import type { PricingPackage, TestimonialItem } from "@jurukode/ui";
import {
  JOKI_PORTFOLIO,
  getJokiPortfolioBySlug,
  type JokiPortfolioDetail,
} from "@/data/portfolio";
import {
  JOKI_PACKAGES,
  JOKI_PRICING_CATEGORIES,
  getJokiPackagesByCategories,
} from "@/data/pricing";
import {
  JOKI_SERVICE_LIST,
  JOKI_SERVICES,
  type JokiServiceDefinition,
  type JokiServiceKey,
} from "@/data/services";
import {
  JOKI_SITE_CONFIG,
  getJokiContactItems,
  getJokiEmail,
  getJokiSiteUrl,
  getJokiWhatsAppPhone,
} from "@/data/site";
import { JOKI_TESTIMONIALS } from "@/data/testimonials";
import { getJokiBlogDir } from "@/lib/blog";

const SITE_KEY = "joki" as const;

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

function mapCmsPortfolioToJoki(row: CmsPortfolioRecord): JokiPortfolioDetail {
  const validSegments: JokiPortfolioDetail["segment"][] = [
    "Skripsi IT",
    "Web & Mobile",
    "IoT",
    "Machine Learning",
    "Tugas Kuliah",
  ];
  const segment = validSegments.includes(
    row.segment as JokiPortfolioDetail["segment"],
  )
    ? (row.segment as JokiPortfolioDetail["segment"])
    : "Skripsi IT";

  return {
    id: row.slug,
    slug: row.slug,
    segment,
    category: row.category,
    categoryLabel: row.categoryLabel,
    campusLevel: row.entityLabel,
    launchDate: row.launchDate,
    publishedAt: row.publishedAt,
    outcomeMetric: row.impactMetric,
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

function mergeJokiService(
  fallback: JokiServiceDefinition,
  remote?: CmsServiceRecord,
): JokiServiceDefinition {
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
  };
}

export async function getJokiPortfolios(): Promise<JokiPortfolioDetail[]> {
  return withCmsCache(
    ["cms", SITE_KEY, "portfolios"],
    CMS_CACHE_TAGS.portfolios(SITE_KEY),
    async () => {
      try {
        const remote = await fetchPublishedPortfolios(SITE_KEY);
        if (remote && remote.length > 0) {
          return remote.map(mapCmsPortfolioToJoki);
        }
      } catch {
        // fallback to static catalog
      }
      return JOKI_PORTFOLIO;
    },
  );
}

export async function getJokiPortfolioItemBySlug(
  slug: string,
): Promise<JokiPortfolioDetail | undefined> {
  return withCmsCache(
    ["cms", SITE_KEY, "portfolio", slug],
    CMS_CACHE_TAGS.portfolios(SITE_KEY),
    async () => {
      try {
        const remote = await fetchPublishedPortfolioBySlug(SITE_KEY, slug);
        if (remote) {
          return mapCmsPortfolioToJoki(remote);
        }
      } catch {
        // fallback to static catalog
      }
      return getJokiPortfolioBySlug(slug);
    },
  );
}

export async function getJokiBlogPosts(): Promise<BlogPostSummary[]> {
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
      return getAllBlogPosts(getJokiBlogDir());
    },
  );
}

export async function getJokiBlogPost(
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
      return getBlogPostBySlug(getJokiBlogDir(), slug);
    },
  );
}

export async function getJokiPricingData(): Promise<{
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
        categories: [...JOKI_PRICING_CATEGORIES],
        packages: JOKI_PACKAGES,
      };
    },
  );
}

export async function getJokiPricingPackagesByCategories(
  categories: string[],
): Promise<PricingPackage[]> {
  const { packages } = await getJokiPricingData();
  const filtered = packages.filter((pkg) => categories.includes(pkg.category));
  return filtered.length > 0
    ? filtered
    : getJokiPackagesByCategories(categories);
}

export async function getJokiServiceList(): Promise<JokiServiceDefinition[]> {
  return withCmsCache(
    ["cms", SITE_KEY, "services"],
    CMS_CACHE_TAGS.services(SITE_KEY),
    async () => {
      try {
        const remote = await fetchPublishedServices(SITE_KEY);
        if (remote && remote.length > 0) {
          const byKey = new Map(remote.map((item) => [item.serviceKey, item]));
          return JOKI_SERVICE_LIST.map((base) =>
            mergeJokiService(base, byKey.get(base.key)),
          );
        }
      } catch {
        // fallback to static services
      }
      return JOKI_SERVICE_LIST;
    },
  );
}

export async function getJokiServiceByKey(
  key: JokiServiceKey,
): Promise<JokiServiceDefinition> {
  const list = await getJokiServiceList();
  return list.find((s) => s.key === key) ?? JOKI_SERVICES[key];
}

export async function getJokiTestimonials(): Promise<TestimonialItem[]> {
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
      return JOKI_TESTIMONIALS;
    },
  );
}

export async function getJokiResolvedSettings() {
  const data = await withCmsCache(
    ["cms", SITE_KEY, "settings"],
    CMS_CACHE_TAGS.settings(SITE_KEY),
    async () => {
      const defaultEmail = getJokiEmail();
      const defaultPhone = getJokiWhatsAppPhone();
      const defaultSiteUrl = getJokiSiteUrl();
      let remote: Awaited<ReturnType<typeof fetchSiteSettings>> = null;
      try {
        remote = await fetchSiteSettings(SITE_KEY);
      } catch {
        remote = null;
      }

      const brandName = remote?.brandName || JOKI_SITE_CONFIG.brandName;
      const legalName = remote?.legalName || JOKI_SITE_CONFIG.legalName;
      const tagline = remote?.tagline || JOKI_SITE_CONFIG.tagline;
      const description = remote?.description || JOKI_SITE_CONFIG.description;
      const siteUrl = remote?.siteUrl || defaultSiteUrl;
      const email = remote?.contactEmail || defaultEmail;
      const phoneDigits = remote?.whatsappPhone || defaultPhone;
      const phoneDisplay =
        remote?.phoneDisplay || JOKI_SITE_CONFIG.defaultPhoneDisplay;
      const address = remote?.address || JOKI_SITE_CONFIG.address;
      const operatingHours =
        remote?.operatingHours || JOKI_SITE_CONFIG.operatingHours;
      const announcementItems =
        remote && remote.announcementItems.length > 0
          ? remote.announcementItems
          : [...JOKI_SITE_CONFIG.announcementItems];

      const defaultWaHref = buildWhatsAppUrl({
        phone: phoneDigits,
        brandName,
        intent: "konsultasi",
      });

      const defaultContacts = getJokiContactItems();
      const contactItems = remote
        ? [
            { label: "WhatsApp Admin", value: phoneDisplay, href: defaultWaHref },
            { label: "Email Support", value: email, href: `mailto:${email}` },
            { label: "Area Layanan", value: address },
            { label: "Jam Aktif", value: operatingHours },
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
