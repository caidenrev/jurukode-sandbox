import path from "node:path";
import { getAllBlogPosts, getBlogPostBySlug } from "@jurukode/content";
import type { CmsSeedBundle, CmsSiteKey } from "@jurukode/db";
import { AGENCY_PORTFOLIO } from "../../agency/data/portfolio";
import { AGENCY_PACKAGES } from "../../agency/data/pricing";
import { AGENCY_SERVICE_LIST } from "../../agency/data/services";
import { AGENCY_SITE_CONFIG, getAgencyEmail, getAgencySiteUrl, getAgencyWhatsAppPhone } from "../../agency/data/site";
import { AGENCY_TEAM_MEMBERS } from "../../agency/data/team";
import { AGENCY_TESTIMONIALS } from "../../agency/data/testimonials";
import { JOKI_PORTFOLIO } from "../../joki/data/portfolio";
import { JOKI_PACKAGES } from "../../joki/data/pricing";
import { JOKI_SERVICE_LIST } from "../../joki/data/services";
import {
  JOKI_SITE_CONFIG,
  getJokiEmail,
  getJokiSiteUrl,
  getJokiWhatsAppPhone,
} from "../../joki/data/site";
import { JOKI_TESTIMONIALS } from "../../joki/data/testimonials";

async function readBlogSeedEntries(siteKey: CmsSiteKey, dirPath: string) {
  const summaries = await getAllBlogPosts(dirPath);
  const details = await Promise.all(
    summaries.map((item) => getBlogPostBySlug(dirPath, item.slug)),
  );
  return details
    .filter((item): item is NonNullable<typeof item> => item !== null)
    .map((item) => ({
      siteKey,
      slug: item.slug,
      title: item.title,
      description: item.description,
      publishedAt: item.publishedAt,
      category: item.category,
      keywords: item.keywords,
      author: item.author,
      readingTime: item.readingTime,
      content: item.content,
      isPublished: true,
    }));
}

export async function buildSeedBundleForSite(
  siteKey: CmsSiteKey,
): Promise<CmsSeedBundle> {
  if (siteKey === "agency") {
    const blogDir = path.resolve(process.cwd(), "../agency/content/blog");
    const blogPosts = await readBlogSeedEntries("agency", blogDir);

    return {
      siteKey: "agency",
      portfolios: AGENCY_PORTFOLIO.map((item, idx) => ({
        siteKey: "agency",
        slug: item.slug,
        segment: item.segment,
        category: item.category,
        categoryLabel: item.categoryLabel,
        entityLabel: item.clientName,
        launchDate: item.launchDate,
        publishedAt: item.publishedAt,
        title: item.title,
        description: item.description,
        impactMetric: item.impactMetric,
        ...(item.projectUrl ? { projectUrl: item.projectUrl } : {}),
        projectStatusLabel: item.projectStatusLabel,
        stack: item.stack,
        imageSrc: item.image.src,
        imageAlt: item.image.alt,
        gallery: item.gallery,
        relatedServiceHref: item.relatedServiceHref,
        relatedServiceLabel: item.relatedServiceLabel,
        sortOrder: idx,
        isPublished: true,
      })),
      blogPosts,
      pricingPackages: AGENCY_PACKAGES.map((pkg, idx) => ({
        siteKey: "agency",
        packageKey: pkg.id,
        name: pkg.name,
        category: pkg.category,
        price: pkg.price,
        ...(pkg.priceLabel ? { priceLabel: pkg.priceLabel } : {}),
        description: pkg.description,
        features: pkg.features,
        recommended: Boolean(pkg.recommended),
        ...(pkg.turnaround ? { turnaround: pkg.turnaround } : {}),
        sortOrder: idx,
        isPublished: true,
      })),
      services: AGENCY_SERVICE_LIST.map((svc, idx) => ({
        siteKey: "agency",
        serviceKey: svc.key,
        slug: svc.key,
        routePath: svc.slug,
        name: svc.name,
        headline: svc.heroTitleTop,
        metaTitle: svc.seoTitle,
        metaDescription: svc.seoDescription,
        keywords: svc.keywords,
        heroTitleTop: svc.heroTitleTop,
        heroTitleHighlight: svc.heroTitleHighlight,
        heroSubtitle: svc.heroSubtitle,
        heroImageSrc: svc.heroImage.src,
        heroImageAlt: svc.heroImage.alt,
        demoVariant: svc.demoVariant,
        minPrice: svc.minPrice,
        maxPrice: svc.maxPrice,
        pricingCategories: svc.pricingCategories,
        metrics: svc.metrics,
        deliverables: svc.deliverables,
        problemSolutions: svc.problemSolutions,
        faqs: svc.faqs,
        sortOrder: idx,
        isPublished: true,
      })),
      testimonials: AGENCY_TESTIMONIALS.map((item, idx) => ({
        siteKey: "agency",
        itemKey: item.id,
        quote: item.quote,
        author: item.author,
        ...(item.role ? { role: item.role } : {}),
        ...(item.avatarSrc ? { avatarSrc: item.avatarSrc } : {}),
        rating: item.rating,
        ...(item.chatProofLabel ? { chatProofLabel: item.chatProofLabel } : {}),
        sortOrder: idx,
        isPublished: true,
      })),
      teamMembers: AGENCY_TEAM_MEMBERS.map((member, idx) => ({
        siteKey: "agency",
        memberKey: member.id,
        name: member.name,
        role: member.role,
        division: member.division,
        bio: member.bio,
        ...(member.photoSrc ? { photoSrc: member.photoSrc } : {}),
        ...(member.photoAlt ? { photoAlt: member.photoAlt } : {}),
        ...(member.linkedinUrl ? { linkedinUrl: member.linkedinUrl } : {}),
        isLead: Boolean(member.isLead),
        sortOrder: idx,
        isPublished: true,
      })),
      settings: {
        siteKey: "agency",
        brandName: AGENCY_SITE_CONFIG.brandName,
        legalName: AGENCY_SITE_CONFIG.legalName,
        tagline: AGENCY_SITE_CONFIG.tagline,
        description: AGENCY_SITE_CONFIG.description,
        siteUrl: getAgencySiteUrl(),
        contactEmail: getAgencyEmail(),
        whatsappPhone: getAgencyWhatsAppPhone(),
        phoneDisplay: AGENCY_SITE_CONFIG.defaultPhoneDisplay,
        address: AGENCY_SITE_CONFIG.address,
        operatingHours: AGENCY_SITE_CONFIG.operatingHours,
        announcementItems: [...AGENCY_SITE_CONFIG.announcementItems],
      },
    };
  }

  const blogDir = path.resolve(process.cwd(), "../joki/content/blog");
  const blogPosts = await readBlogSeedEntries("joki", blogDir);

  return {
    siteKey: "joki",
    portfolios: JOKI_PORTFOLIO.map((item, idx) => ({
      siteKey: "joki",
      slug: item.slug,
      segment: item.segment,
      category: item.category,
      categoryLabel: item.categoryLabel,
      entityLabel: item.campusLevel,
      launchDate: item.launchDate,
      publishedAt: item.publishedAt,
      title: item.title,
      description: item.description,
      impactMetric: item.outcomeMetric,
      ...(item.projectUrl ? { projectUrl: item.projectUrl } : {}),
      projectStatusLabel: item.projectStatusLabel,
      stack: item.stack,
      imageSrc: item.image.src,
      imageAlt: item.image.alt,
      gallery: item.gallery,
      relatedServiceHref: item.relatedServiceHref,
      relatedServiceLabel: item.relatedServiceLabel,
      sortOrder: idx,
      isPublished: true,
    })),
    blogPosts,
    pricingPackages: JOKI_PACKAGES.map((pkg, idx) => ({
      siteKey: "joki",
      packageKey: pkg.id,
      name: pkg.name,
      category: pkg.category,
      price: pkg.price,
      ...(pkg.priceLabel ? { priceLabel: pkg.priceLabel } : {}),
      description: pkg.description,
      features: pkg.features,
      recommended: Boolean(pkg.recommended),
      ...(pkg.turnaround ? { turnaround: pkg.turnaround } : {}),
      sortOrder: idx,
      isPublished: true,
    })),
    services: JOKI_SERVICE_LIST.map((svc, idx) => ({
      siteKey: "joki",
      serviceKey: svc.key,
      slug: svc.key,
      routePath: svc.slug,
      name: svc.name,
      headline: svc.heroTitleTop,
      metaTitle: svc.seoTitle,
      metaDescription: svc.seoDescription,
      keywords: svc.keywords,
      heroTitleTop: svc.heroTitleTop,
      heroTitleHighlight: svc.heroTitleHighlight,
      heroSubtitle: svc.heroSubtitle,
      heroImageSrc: svc.heroImage.src,
      heroImageAlt: svc.heroImage.alt,
      minPrice: svc.minPrice,
      maxPrice: svc.maxPrice,
      pricingCategories: svc.pricingCategories,
      metrics: svc.metrics,
      deliverables: svc.deliverables,
      problemSolutions: svc.problemSolutions,
      faqs: svc.faqs,
      sortOrder: idx,
      isPublished: true,
    })),
    testimonials: JOKI_TESTIMONIALS.map((item, idx) => ({
      siteKey: "joki",
      itemKey: item.id,
      quote: item.quote,
      author: item.author,
      ...(item.role ? { role: item.role } : {}),
      ...(item.avatarSrc ? { avatarSrc: item.avatarSrc } : {}),
      rating: item.rating,
      ...(item.chatProofLabel ? { chatProofLabel: item.chatProofLabel } : {}),
      sortOrder: idx,
      isPublished: true,
    })),
    teamMembers: [],
    settings: {
      siteKey: "joki",
      brandName: JOKI_SITE_CONFIG.brandName,
      legalName: JOKI_SITE_CONFIG.legalName,
      tagline: JOKI_SITE_CONFIG.tagline,
      description: JOKI_SITE_CONFIG.description,
      siteUrl: getJokiSiteUrl(),
      contactEmail: getJokiEmail(),
      whatsappPhone: getJokiWhatsAppPhone(),
      phoneDisplay: JOKI_SITE_CONFIG.defaultPhoneDisplay,
      address: JOKI_SITE_CONFIG.address,
      operatingHours: JOKI_SITE_CONFIG.operatingHours,
      announcementItems: [...JOKI_SITE_CONFIG.announcementItems],
    },
  };
}
