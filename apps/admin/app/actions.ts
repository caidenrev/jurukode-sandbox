"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import {
  adminDeleteBlogPost,
  adminDeletePortfolio,
  adminDeletePricingPackage,
  adminDeleteTeamMember,
  adminDeleteTestimonial,
  adminSeedSiteContent,
  adminUpsertBlogPost,
  adminUpsertPortfolio,
  adminUpsertPricingPackage,
  adminUpsertService,
  adminUpsertSiteSettings,
  adminUpsertTeamMember,
  adminUpsertTestimonial,
  CMS_CACHE_TAGS,
  isValidSiteKey,
  parseCommaList,
  parseCsvLineList,
  type CmsBlogPostRecord,
  type CmsPortfolioRecord,
  type CmsPricingPackageRecord,
  type CmsServiceRecord,
  type CmsSiteKey,
  type CmsSiteSettingsRecord,
  type CmsTeamMemberRecord,
  type CmsTestimonialRecord,
} from "@jurukode/db";
import type {
  FaqItem,
  PortfolioGalleryItem,
  ProblemSolutionPair,
  ServiceMetricItem,
} from "@jurukode/ui";
import { createAdminServerSupabase, requireAdminActionContext } from "@/lib/auth";
import { triggerSiteRevalidation } from "@/lib/revalidate";
import { buildSeedBundleForSite } from "@/lib/seed";

export interface ActionFeedback {
  ok: boolean;
  message: string;
}

function assertSiteKey(raw: unknown): CmsSiteKey {
  const val = String(raw ?? "");
  if (!isValidSiteKey(val)) {
    throw new Error("Site key tidak valid (harus 'agency' atau 'joki').");
  }
  return val;
}

function parseJsonField<T>(raw: string, fallback: T, label: string): T {
  const trimmed = raw.trim();
  if (!trimmed) return fallback;
  try {
    return JSON.parse(trimmed) as T;
  } catch {
    throw new Error(`Format JSON untuk ${label} tidak valid.`);
  }
}

export async function signOutAction() {
  const supabase = await createAdminServerSupabase();
  if (supabase) {
    await supabase.auth.signOut();
  }
  redirect("/login");
}

export async function seedSiteAction(
  siteKeyRaw: string,
): Promise<ActionFeedback> {
  try {
    const siteKey = assertSiteKey(siteKeyRaw);
    const { supabase } = await requireAdminActionContext();
    const bundle = await buildSeedBundleForSite(siteKey);
    const counts = await adminSeedSiteContent(supabase, bundle);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.allForSite(siteKey),
      CMS_CACHE_TAGS.portfolios(siteKey),
      CMS_CACHE_TAGS.blog(siteKey),
      CMS_CACHE_TAGS.pricing(siteKey),
      CMS_CACHE_TAGS.services(siteKey),
      CMS_CACHE_TAGS.testimonials(siteKey),
      CMS_CACHE_TAGS.teamMembers(siteKey),
      CMS_CACHE_TAGS.settings(siteKey),
    ]);
    revalidatePath("/", "layout");
    return {
      ok: true,
      message: `Seed ${siteKey} selesai (${counts.portfolios} portofolio, ${counts.blogPosts} artikel, ${counts.pricingPackages} paket, ${counts.services} layanan, ${counts.testimonials} testimoni, ${counts.teamMembers} anggota tim). ${sync.message}`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menjalankan seed data.",
    };
  }
}

export async function syncSiteCacheAction(
  siteKeyRaw: string,
): Promise<ActionFeedback> {
  try {
    const siteKey = assertSiteKey(siteKeyRaw);
    await requireAdminActionContext();
    const res = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.allForSite(siteKey),
      CMS_CACHE_TAGS.portfolios(siteKey),
      CMS_CACHE_TAGS.blog(siteKey),
      CMS_CACHE_TAGS.pricing(siteKey),
      CMS_CACHE_TAGS.services(siteKey),
      CMS_CACHE_TAGS.testimonials(siteKey),
      CMS_CACHE_TAGS.teamMembers(siteKey),
      CMS_CACHE_TAGS.settings(siteKey),
    ]);
    return { ok: res.ok, message: res.message };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal sinkronisasi cache.",
    };
  }
}

export async function savePortfolioAction(input: {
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
  stackCsv: string;
  imageSrc: string;
  imageAlt: string;
  gallery: PortfolioGalleryItem[];
  relatedServiceHref: string;
  relatedServiceLabel: string;
  sortOrder: number;
  isPublished: boolean;
}): Promise<ActionFeedback & { saved?: CmsPortfolioRecord }> {
  try {
    const siteKey = assertSiteKey(input.siteKey);
    const { supabase } = await requireAdminActionContext();

    const record: CmsPortfolioRecord = {
      siteKey,
      slug: input.slug,
      segment: input.segment,
      category: input.category,
      categoryLabel: input.categoryLabel,
      entityLabel: input.entityLabel,
      launchDate: input.launchDate,
      publishedAt: input.publishedAt || new Date().toISOString().slice(0, 10),
      title: input.title,
      description: input.description,
      impactMetric: input.impactMetric,
      ...(input.projectUrl?.trim() ? { projectUrl: input.projectUrl.trim() } : {}),
      projectStatusLabel: input.projectStatusLabel,
      stack: parseCommaList(input.stackCsv),
      imageSrc: input.imageSrc,
      imageAlt: input.imageAlt || input.title,
      gallery: input.gallery.filter((g) => g.src.trim().length > 0),
      relatedServiceHref: input.relatedServiceHref || "/",
      relatedServiceLabel: input.relatedServiceLabel || "Lihat Layanan",
      sortOrder: Number(input.sortOrder) || 0,
      isPublished: Boolean(input.isPublished),
    };

    const saved = await adminUpsertPortfolio(supabase, record);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.portfolios(siteKey),
      CMS_CACHE_TAGS.allForSite(siteKey),
    ]);
    revalidatePath("/portfolios");
    return {
      ok: true,
      saved,
      message: `Portofolio "${saved.title}" disimpan. ${sync.message}`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menyimpan portofolio.",
    };
  }
}

export async function deletePortfolioAction(
  siteKeyRaw: string,
  slug: string,
): Promise<ActionFeedback> {
  try {
    const siteKey = assertSiteKey(siteKeyRaw);
    const { supabase } = await requireAdminActionContext();
    await adminDeletePortfolio(supabase, siteKey, slug);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.portfolios(siteKey),
      CMS_CACHE_TAGS.allForSite(siteKey),
    ]);
    revalidatePath("/portfolios");
    return { ok: true, message: `Portofolio "${slug}" dihapus. ${sync.message}` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menghapus portofolio.",
    };
  }
}

export async function saveBlogPostAction(input: {
  siteKey: CmsSiteKey;
  slug: string;
  title: string;
  description: string;
  publishedAt: string;
  category: string;
  keywordsCsv: string;
  author: string;
  readingTime: string;
  content: string;
  isPublished: boolean;
}): Promise<ActionFeedback & { saved?: CmsBlogPostRecord }> {
  try {
    const siteKey = assertSiteKey(input.siteKey);
    const { supabase } = await requireAdminActionContext();
    const record: CmsBlogPostRecord = {
      siteKey,
      slug: input.slug,
      title: input.title,
      description: input.description,
      publishedAt: input.publishedAt || new Date().toISOString().slice(0, 10),
      category: input.category,
      keywords: parseCommaList(input.keywordsCsv),
      author: input.author || "Tim Engineering JuruKode",
      readingTime: input.readingTime || "5 menit baca",
      content: input.content,
      isPublished: Boolean(input.isPublished),
    };
    const saved = await adminUpsertBlogPost(supabase, record);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.blog(siteKey),
      CMS_CACHE_TAGS.allForSite(siteKey),
    ]);
    revalidatePath("/blog");
    return {
      ok: true,
      saved,
      message: `Artikel "${saved.title}" disimpan. ${sync.message}`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menyimpan artikel.",
    };
  }
}

export async function deleteBlogPostAction(
  siteKeyRaw: string,
  slug: string,
): Promise<ActionFeedback> {
  try {
    const siteKey = assertSiteKey(siteKeyRaw);
    const { supabase } = await requireAdminActionContext();
    await adminDeleteBlogPost(supabase, siteKey, slug);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.blog(siteKey),
      CMS_CACHE_TAGS.allForSite(siteKey),
    ]);
    revalidatePath("/blog");
    return { ok: true, message: `Artikel "${slug}" dihapus. ${sync.message}` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menghapus artikel.",
    };
  }
}

export async function savePricingPackageAction(input: {
  siteKey: CmsSiteKey;
  packageKey: string;
  name: string;
  category: string;
  price: number;
  priceLabel?: string;
  description: string;
  featuresLines: string;
  recommended: boolean;
  turnaround?: string;
  sortOrder: number;
  isPublished: boolean;
}): Promise<ActionFeedback & { saved?: CmsPricingPackageRecord }> {
  try {
    const siteKey = assertSiteKey(input.siteKey);
    const { supabase } = await requireAdminActionContext();
    const record: CmsPricingPackageRecord = {
      siteKey,
      packageKey: input.packageKey,
      name: input.name,
      category: input.category,
      price: Number(input.price) || 0,
      ...(input.priceLabel?.trim() ? { priceLabel: input.priceLabel.trim() } : {}),
      description: input.description,
      features: parseCsvLineList(input.featuresLines),
      recommended: Boolean(input.recommended),
      ...(input.turnaround?.trim() ? { turnaround: input.turnaround.trim() } : {}),
      sortOrder: Number(input.sortOrder) || 0,
      isPublished: Boolean(input.isPublished),
    };
    const saved = await adminUpsertPricingPackage(supabase, record);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.pricing(siteKey),
      CMS_CACHE_TAGS.allForSite(siteKey),
    ]);
    revalidatePath("/pricing");
    return {
      ok: true,
      saved,
      message: `Paket "${saved.name}" disimpan. ${sync.message}`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menyimpan paket harga.",
    };
  }
}

export async function deletePricingPackageAction(
  siteKeyRaw: string,
  packageKey: string,
): Promise<ActionFeedback> {
  try {
    const siteKey = assertSiteKey(siteKeyRaw);
    const { supabase } = await requireAdminActionContext();
    await adminDeletePricingPackage(supabase, siteKey, packageKey);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.pricing(siteKey),
      CMS_CACHE_TAGS.allForSite(siteKey),
    ]);
    revalidatePath("/pricing");
    return { ok: true, message: `Paket "${packageKey}" dihapus. ${sync.message}` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menghapus paket.",
    };
  }
}

export async function saveServiceAction(input: {
  siteKey: CmsSiteKey;
  serviceKey: string;
  slug: string;
  routePath: string;
  name: string;
  headline: string;
  metaTitle: string;
  metaDescription: string;
  keywordsCsv: string;
  heroTitleTop: string;
  heroTitleHighlight: string;
  heroSubtitle: string;
  heroImageSrc: string;
  heroImageAlt: string;
  demoVariant?: string;
  minPrice: number;
  maxPrice: number;
  pricingCategoriesCsv: string;
  metricsJson: string;
  deliverablesLines: string;
  problemSolutionsJson: string;
  faqsJson: string;
  sortOrder: number;
  isPublished: boolean;
}): Promise<ActionFeedback & { saved?: CmsServiceRecord }> {
  try {
    const siteKey = assertSiteKey(input.siteKey);
    const { supabase } = await requireAdminActionContext();
    const record: CmsServiceRecord = {
      siteKey,
      serviceKey: input.serviceKey,
      slug: input.slug,
      routePath: input.routePath,
      name: input.name,
      headline: input.headline || input.heroTitleTop,
      metaTitle: input.metaTitle,
      metaDescription: input.metaDescription,
      keywords: parseCommaList(input.keywordsCsv),
      heroTitleTop: input.heroTitleTop,
      heroTitleHighlight: input.heroTitleHighlight,
      heroSubtitle: input.heroSubtitle,
      heroImageSrc: input.heroImageSrc,
      heroImageAlt: input.heroImageAlt,
      ...(input.demoVariant?.trim() ? { demoVariant: input.demoVariant.trim() } : {}),
      minPrice: Number(input.minPrice) || 0,
      maxPrice: Number(input.maxPrice) || 0,
      pricingCategories: parseCommaList(input.pricingCategoriesCsv),
      metrics: parseJsonField<ServiceMetricItem[]>(
        input.metricsJson,
        [],
        "Metrics",
      ),
      deliverables: parseCsvLineList(input.deliverablesLines),
      problemSolutions: parseJsonField<ProblemSolutionPair[]>(
        input.problemSolutionsJson,
        [],
        "Problem & Solution",
      ),
      faqs: parseJsonField<FaqItem[]>(input.faqsJson, [], "FAQ"),
      sortOrder: Number(input.sortOrder) || 0,
      isPublished: Boolean(input.isPublished),
    };
    const saved = await adminUpsertService(supabase, record);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.services(siteKey),
      CMS_CACHE_TAGS.allForSite(siteKey),
    ]);
    revalidatePath("/services");
    return {
      ok: true,
      saved,
      message: `Layanan "${saved.name}" diperbarui. ${sync.message}`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menyimpan layanan.",
    };
  }
}

export async function saveTestimonialAction(input: {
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
}): Promise<ActionFeedback & { saved?: CmsTestimonialRecord }> {
  try {
    const siteKey = assertSiteKey(input.siteKey);
    const { supabase } = await requireAdminActionContext();
    const record: CmsTestimonialRecord = {
      siteKey,
      itemKey: input.itemKey,
      quote: input.quote,
      author: input.author,
      ...(input.role?.trim() ? { role: input.role.trim() } : {}),
      ...(input.avatarSrc?.trim() ? { avatarSrc: input.avatarSrc.trim() } : {}),
      rating: Number(input.rating) || 5,
      ...(input.chatProofLabel?.trim()
        ? { chatProofLabel: input.chatProofLabel.trim() }
        : {}),
      sortOrder: Number(input.sortOrder) || 0,
      isPublished: Boolean(input.isPublished),
    };
    const saved = await adminUpsertTestimonial(supabase, record);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.testimonials(siteKey),
      CMS_CACHE_TAGS.allForSite(siteKey),
    ]);
    revalidatePath("/testimonials");
    return {
      ok: true,
      saved,
      message: `Testimoni "${saved.author}" disimpan. ${sync.message}`,
    };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menyimpan testimoni.",
    };
  }
}

export async function deleteTestimonialAction(
  siteKeyRaw: string,
  itemKey: string,
): Promise<ActionFeedback> {
  try {
    const siteKey = assertSiteKey(siteKeyRaw);
    const { supabase } = await requireAdminActionContext();
    await adminDeleteTestimonial(supabase, siteKey, itemKey);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.testimonials(siteKey),
      CMS_CACHE_TAGS.allForSite(siteKey),
    ]);
    revalidatePath("/testimonials");
    return { ok: true, message: `Testimoni "${itemKey}" dihapus. ${sync.message}` };
  } catch (err) {
    return {
      ok: false,
      message: err instanceof Error ? err.message : "Gagal menghapus testimoni.",
    };
  }
}

export async function saveSiteSettingsAction(input: {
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
  announcementLines: string;
}): Promise<ActionFeedback & { saved?: CmsSiteSettingsRecord }> {
  try {
    const siteKey = assertSiteKey(input.siteKey);
    const { supabase } = await requireAdminActionContext();
    const record: CmsSiteSettingsRecord = {
      siteKey,
      brandName: input.brandName,
      legalName: input.legalName,
      tagline: input.tagline,
      description: input.description,
      siteUrl: input.siteUrl,
      contactEmail: input.contactEmail,
      whatsappPhone: input.whatsappPhone,
      phoneDisplay: input.phoneDisplay,
      address: input.address,
      operatingHours: input.operatingHours,
      announcementItems: parseCsvLineList(input.announcementLines),
    };
    const saved = await adminUpsertSiteSettings(supabase, record);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.settings(siteKey),
      CMS_CACHE_TAGS.allForSite(siteKey),
    ]);
    revalidatePath("/settings");
    return {
      ok: true,
      saved,
      message: `Pengaturan situs "${saved.brandName}" disimpan. ${sync.message}`,
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Gagal menyimpan pengaturan situs.",
    };
  }
}

export async function saveTeamMemberAction(input: {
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
}): Promise<ActionFeedback & { saved?: CmsTeamMemberRecord }> {
  try {
    const siteKey = assertSiteKey(input.siteKey);
    const { supabase } = await requireAdminActionContext();
    const record: CmsTeamMemberRecord = {
      siteKey,
      memberKey: input.memberKey,
      name: input.name,
      role: input.role,
      division: input.division || "Engineering",
      bio: input.bio,
      ...(input.photoSrc?.trim() ? { photoSrc: input.photoSrc.trim() } : {}),
      ...(input.photoAlt?.trim() ? { photoAlt: input.photoAlt.trim() } : {}),
      ...(input.linkedinUrl?.trim()
        ? { linkedinUrl: input.linkedinUrl.trim() }
        : {}),
      isLead: Boolean(input.isLead),
      sortOrder: Number(input.sortOrder) || 0,
      isPublished: Boolean(input.isPublished),
    };
    const saved = await adminUpsertTeamMember(supabase, record);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.teamMembers(siteKey),
      CMS_CACHE_TAGS.allForSite(siteKey),
    ]);
    revalidatePath("/team");
    return {
      ok: true,
      saved,
      message: `Anggota tim "${saved.name}" disimpan. ${sync.message}`,
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Gagal menyimpan anggota tim.",
    };
  }
}

export async function deleteTeamMemberAction(
  siteKeyRaw: string,
  memberKey: string,
): Promise<ActionFeedback> {
  try {
    const siteKey = assertSiteKey(siteKeyRaw);
    const { supabase } = await requireAdminActionContext();
    await adminDeleteTeamMember(supabase, siteKey, memberKey);
    const sync = await triggerSiteRevalidation(siteKey, [
      CMS_CACHE_TAGS.teamMembers(siteKey),
      CMS_CACHE_TAGS.allForSite(siteKey),
    ]);
    revalidatePath("/team");
    return {
      ok: true,
      message: `Anggota tim "${memberKey}" dihapus. ${sync.message}`,
    };
  } catch (err) {
    return {
      ok: false,
      message:
        err instanceof Error ? err.message : "Gagal menghapus anggota tim.",
    };
  }
}
