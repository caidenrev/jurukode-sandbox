import type { SupabaseClient } from "@supabase/supabase-js";
import type {
  FaqItem,
  PortfolioGalleryItem,
  ProblemSolutionPair,
  ServiceMetricItem,
} from "@jurukode/ui";
import { createSupabasePublicClient } from "./clients";
import type {
  CmsBlogPostRecord,
  CmsPortfolioRecord,
  CmsPricingPackageRecord,
  CmsSeedBundle,
  CmsServiceRecord,
  CmsSiteKey,
  CmsSiteSettingsRecord,
  CmsTeamMemberRecord,
  CmsTestimonialRecord,
} from "./types";
import { assertSafeSlug } from "./validation";

interface DbPortfolioRow {
  id: string;
  site_key: CmsSiteKey;
  slug: string;
  segment: string;
  category: string;
  category_label: string;
  entity_label: string;
  launch_date: string;
  published_at: string;
  title: string;
  description: string;
  impact_metric: string;
  project_url: string | null;
  project_status_label: string;
  stack: string[] | null;
  image_src: string;
  image_alt: string;
  gallery: PortfolioGalleryItem[] | null;
  related_service_href: string;
  related_service_label: string;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

interface DbBlogPostRow {
  id: string;
  site_key: CmsSiteKey;
  slug: string;
  title: string;
  description: string;
  published_at: string;
  category: string;
  keywords: string[] | null;
  author: string;
  reading_time: string;
  content: string;
  is_published: boolean;
  updated_at: string;
}

interface DbPricingRow {
  id: string;
  site_key: CmsSiteKey;
  package_key: string;
  name: string;
  category: string;
  price: number;
  price_label: string | null;
  description: string;
  features: string[] | null;
  recommended: boolean;
  turnaround: string | null;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

interface DbServiceRow {
  id: string;
  site_key: CmsSiteKey;
  service_key: string;
  slug: string;
  route_path: string;
  name: string;
  headline: string;
  meta_title: string;
  meta_description: string;
  keywords: string[] | null;
  hero_title_top: string;
  hero_title_highlight: string;
  hero_subtitle: string;
  hero_image_src: string;
  hero_image_alt: string;
  demo_variant: string | null;
  min_price: number;
  max_price: number;
  pricing_categories: string[] | null;
  metrics: ServiceMetricItem[] | null;
  deliverables: string[] | null;
  problem_solutions: ProblemSolutionPair[] | null;
  faqs: FaqItem[] | null;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

interface DbTestimonialRow {
  id: string;
  site_key: CmsSiteKey;
  item_key: string;
  quote: string;
  author: string;
  role: string | null;
  avatar_src: string | null;
  rating: number | string;
  chat_proof_label: string | null;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

interface DbSiteSettingsRow {
  site_key: CmsSiteKey;
  brand_name: string;
  legal_name: string;
  tagline: string;
  description: string;
  site_url: string;
  contact_email: string;
  whatsapp_phone: string;
  phone_display: string;
  address: string;
  operating_hours: string;
  announcement_items: string[] | null;
  updated_at: string;
}

interface DbTeamMemberRow {
  id: string;
  site_key: CmsSiteKey;
  member_key: string;
  name: string;
  role: string;
  division: string;
  bio: string;
  photo_src: string | null;
  photo_alt: string;
  linkedin_url: string | null;
  is_lead: boolean;
  sort_order: number;
  is_published: boolean;
  updated_at: string;
}

function asStringArray(value: unknown): string[] {
  return Array.isArray(value)
    ? value.filter((item): item is string => typeof item === "string")
    : [];
}

function mapPortfolioRow(row: DbPortfolioRow): CmsPortfolioRecord {
  return {
    id: row.id,
    siteKey: row.site_key,
    slug: row.slug,
    segment: row.segment,
    category: row.category,
    categoryLabel: row.category_label,
    entityLabel: row.entity_label,
    launchDate: row.launch_date,
    publishedAt: row.published_at,
    title: row.title,
    description: row.description,
    impactMetric: row.impact_metric,
    ...(row.project_url ? { projectUrl: row.project_url } : {}),
    projectStatusLabel: row.project_status_label,
    stack: asStringArray(row.stack),
    imageSrc: row.image_src,
    imageAlt: row.image_alt,
    gallery: Array.isArray(row.gallery) ? row.gallery : [],
    relatedServiceHref: row.related_service_href,
    relatedServiceLabel: row.related_service_label,
    sortOrder: row.sort_order,
    isPublished: row.is_published,
    updatedAt: row.updated_at,
  };
}

function toPortfolioDbPayload(record: CmsPortfolioRecord) {
  const slug = assertSafeSlug(record.slug, "slug");
  return {
    site_key: record.siteKey,
    slug,
    segment: record.segment.trim(),
    category: record.category.trim(),
    category_label: record.categoryLabel.trim(),
    entity_label: record.entityLabel.trim(),
    launch_date: record.launchDate.trim(),
    published_at: record.publishedAt.trim(),
    title: record.title.trim(),
    description: record.description.trim(),
    impact_metric: record.impactMetric.trim(),
    project_url: record.projectUrl?.trim() || null,
    project_status_label: record.projectStatusLabel.trim(),
    stack: record.stack,
    image_src: record.imageSrc.trim(),
    image_alt: record.imageAlt.trim(),
    gallery: record.gallery,
    related_service_href: record.relatedServiceHref.trim() || "/",
    related_service_label: record.relatedServiceLabel.trim() || "Lihat Layanan",
    sort_order: Number.isFinite(record.sortOrder) ? record.sortOrder : 0,
    is_published: Boolean(record.isPublished),
  };
}

function mapBlogPostRow(row: DbBlogPostRow): CmsBlogPostRecord {
  return {
    id: row.id,
    siteKey: row.site_key,
    slug: row.slug,
    title: row.title,
    description: row.description,
    publishedAt: row.published_at,
    category: row.category,
    keywords: asStringArray(row.keywords),
    author: row.author,
    readingTime: row.reading_time,
    content: row.content,
    isPublished: row.is_published,
    updatedAt: row.updated_at,
  };
}

function toBlogPostDbPayload(record: CmsBlogPostRecord) {
  const slug = assertSafeSlug(record.slug, "slug");
  return {
    site_key: record.siteKey,
    slug,
    title: record.title.trim(),
    description: record.description.trim(),
    published_at: record.publishedAt.trim(),
    category: record.category.trim(),
    keywords: record.keywords,
    author: record.author.trim() || "Tim Engineering JuruKode",
    reading_time: record.readingTime.trim() || "5 menit baca",
    content: record.content,
    is_published: Boolean(record.isPublished),
  };
}

function mapPricingRow(row: DbPricingRow): CmsPricingPackageRecord {
  return {
    id: row.id,
    siteKey: row.site_key,
    packageKey: row.package_key,
    name: row.name,
    category: row.category,
    price: row.price,
    ...(row.price_label ? { priceLabel: row.price_label } : {}),
    description: row.description,
    features: asStringArray(row.features),
    recommended: Boolean(row.recommended),
    ...(row.turnaround ? { turnaround: row.turnaround } : {}),
    sortOrder: row.sort_order,
    isPublished: row.is_published,
    updatedAt: row.updated_at,
  };
}

function toPricingDbPayload(record: CmsPricingPackageRecord) {
  const packageKey = assertSafeSlug(record.packageKey, "packageKey");
  return {
    site_key: record.siteKey,
    package_key: packageKey,
    name: record.name.trim(),
    category: record.category.trim(),
    price: Math.max(0, Math.round(Number(record.price) || 0)),
    price_label: record.priceLabel?.trim() || null,
    description: record.description.trim(),
    features: record.features,
    recommended: Boolean(record.recommended),
    turnaround: record.turnaround?.trim() || null,
    sort_order: Number.isFinite(record.sortOrder) ? record.sortOrder : 0,
    is_published: Boolean(record.isPublished),
  };
}

function mapServiceRow(row: DbServiceRow): CmsServiceRecord {
  return {
    id: row.id,
    siteKey: row.site_key,
    serviceKey: row.service_key,
    slug: row.slug,
    routePath: row.route_path,
    name: row.name,
    headline: row.headline,
    metaTitle: row.meta_title,
    metaDescription: row.meta_description,
    keywords: asStringArray(row.keywords),
    heroTitleTop: row.hero_title_top,
    heroTitleHighlight: row.hero_title_highlight,
    heroSubtitle: row.hero_subtitle,
    heroImageSrc: row.hero_image_src,
    heroImageAlt: row.hero_image_alt,
    ...(row.demo_variant ? { demoVariant: row.demo_variant } : {}),
    minPrice: row.min_price,
    maxPrice: row.max_price,
    pricingCategories: asStringArray(row.pricing_categories),
    metrics: Array.isArray(row.metrics) ? row.metrics : [],
    deliverables: asStringArray(row.deliverables),
    problemSolutions: Array.isArray(row.problem_solutions) ? row.problem_solutions : [],
    faqs: Array.isArray(row.faqs) ? row.faqs : [],
    sortOrder: row.sort_order,
    isPublished: row.is_published,
    updatedAt: row.updated_at,
  };
}

function toServiceDbPayload(record: CmsServiceRecord) {
  const serviceKey = assertSafeSlug(record.serviceKey, "serviceKey");
  const slug = assertSafeSlug(record.slug, "slug");
  return {
    site_key: record.siteKey,
    service_key: serviceKey,
    slug,
    route_path: record.routePath.trim(),
    name: record.name.trim(),
    headline: record.headline.trim(),
    meta_title: record.metaTitle.trim(),
    meta_description: record.metaDescription.trim(),
    keywords: record.keywords,
    hero_title_top: record.heroTitleTop.trim(),
    hero_title_highlight: record.heroTitleHighlight.trim(),
    hero_subtitle: record.heroSubtitle.trim(),
    hero_image_src: record.heroImageSrc.trim(),
    hero_image_alt: record.heroImageAlt.trim(),
    demo_variant: record.demoVariant?.trim() || null,
    min_price: Math.max(0, Math.round(Number(record.minPrice) || 0)),
    max_price: Math.max(0, Math.round(Number(record.maxPrice) || 0)),
    pricing_categories: record.pricingCategories,
    metrics: record.metrics,
    deliverables: record.deliverables,
    problem_solutions: record.problemSolutions,
    faqs: record.faqs,
    sort_order: Number.isFinite(record.sortOrder) ? record.sortOrder : 0,
    is_published: Boolean(record.isPublished),
  };
}

function mapTestimonialRow(row: DbTestimonialRow): CmsTestimonialRecord {
  return {
    id: row.id,
    siteKey: row.site_key,
    itemKey: row.item_key,
    quote: row.quote,
    author: row.author,
    ...(row.role ? { role: row.role } : {}),
    ...(row.avatar_src ? { avatarSrc: row.avatar_src } : {}),
    rating: Number(row.rating) || 5,
    ...(row.chat_proof_label ? { chatProofLabel: row.chat_proof_label } : {}),
    sortOrder: row.sort_order,
    isPublished: row.is_published,
    updatedAt: row.updated_at,
  };
}

function toTestimonialDbPayload(record: CmsTestimonialRecord) {
  const itemKey = assertSafeSlug(record.itemKey, "itemKey");
  return {
    site_key: record.siteKey,
    item_key: itemKey,
    quote: record.quote.trim(),
    author: record.author.trim(),
    role: record.role?.trim() || null,
    avatar_src: record.avatarSrc?.trim() || null,
    rating: Math.min(5, Math.max(1, Number(record.rating) || 5)),
    chat_proof_label: record.chatProofLabel?.trim() || null,
    sort_order: Number.isFinite(record.sortOrder) ? record.sortOrder : 0,
    is_published: Boolean(record.isPublished),
  };
}

function mapSettingsRow(row: DbSiteSettingsRow): CmsSiteSettingsRecord {
  return {
    siteKey: row.site_key,
    brandName: row.brand_name,
    legalName: row.legal_name,
    tagline: row.tagline,
    description: row.description,
    siteUrl: row.site_url,
    contactEmail: row.contact_email,
    whatsappPhone: row.whatsapp_phone,
    phoneDisplay: row.phone_display,
    address: row.address,
    operatingHours: row.operating_hours,
    announcementItems: asStringArray(row.announcement_items),
    updatedAt: row.updated_at,
  };
}

function mapTeamMemberRow(row: DbTeamMemberRow): CmsTeamMemberRecord {
  return {
    id: row.id,
    siteKey: row.site_key,
    memberKey: row.member_key,
    name: row.name,
    role: row.role,
    division: row.division,
    bio: row.bio,
    ...(row.photo_src ? { photoSrc: row.photo_src } : {}),
    ...(row.photo_alt ? { photoAlt: row.photo_alt } : {}),
    ...(row.linkedin_url ? { linkedinUrl: row.linkedin_url } : {}),
    isLead: Boolean(row.is_lead),
    sortOrder: row.sort_order,
    isPublished: row.is_published,
    updatedAt: row.updated_at,
  };
}

function toTeamMemberDbPayload(record: CmsTeamMemberRecord) {
  const memberKey = assertSafeSlug(record.memberKey, "memberKey");
  return {
    site_key: record.siteKey,
    member_key: memberKey,
    name: record.name.trim(),
    role: record.role.trim(),
    division: record.division.trim() || "Engineering",
    bio: record.bio.trim(),
    photo_src: record.photoSrc?.trim() || null,
    photo_alt: record.photoAlt?.trim() || "",
    linkedin_url: record.linkedinUrl?.trim() || null,
    is_lead: Boolean(record.isLead),
    sort_order: Number.isFinite(record.sortOrder) ? record.sortOrder : 0,
    is_published: Boolean(record.isPublished),
  };
}

function toSettingsDbPayload(record: CmsSiteSettingsRecord) {
  return {
    site_key: record.siteKey,
    brand_name: record.brandName.trim(),
    legal_name: record.legalName.trim(),
    tagline: record.tagline.trim(),
    description: record.description.trim(),
    site_url: record.siteUrl.trim(),
    contact_email: record.contactEmail.trim(),
    whatsapp_phone: record.whatsappPhone.trim(),
    phone_display: record.phoneDisplay.trim(),
    address: record.address.trim(),
    operating_hours: record.operatingHours.trim(),
    announcement_items: record.announcementItems,
  };
}

// ---------------------------------------------------------------------------
// Public Read Repositories (safe null return when unconfigured or empty)
// ---------------------------------------------------------------------------

export async function fetchPublishedPortfolios(
  siteKey: CmsSiteKey,
  client: SupabaseClient | null = createSupabasePublicClient(),
): Promise<CmsPortfolioRecord[] | null> {
  if (!client) return null;
  const { data, error } = await client
    .from("cms_portfolios")
    .select("*")
    .eq("site_key", siteKey)
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("published_at", { ascending: false });

  if (error || !data || data.length === 0) return null;
  return (data as DbPortfolioRow[]).map(mapPortfolioRow);
}

export async function fetchPublishedPortfolioBySlug(
  siteKey: CmsSiteKey,
  slug: string,
  client: SupabaseClient | null = createSupabasePublicClient(),
): Promise<CmsPortfolioRecord | null> {
  if (!client) return null;
  const { data, error } = await client
    .from("cms_portfolios")
    .select("*")
    .eq("site_key", siteKey)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error || !data) return null;
  return mapPortfolioRow(data as DbPortfolioRow);
}

export async function fetchPublishedBlogPosts(
  siteKey: CmsSiteKey,
  client: SupabaseClient | null = createSupabasePublicClient(),
): Promise<CmsBlogPostRecord[] | null> {
  if (!client) return null;
  const { data, error } = await client
    .from("cms_blog_posts")
    .select("*")
    .eq("site_key", siteKey)
    .eq("is_published", true)
    .order("published_at", { ascending: false });

  if (error || !data || data.length === 0) return null;
  return (data as DbBlogPostRow[]).map(mapBlogPostRow);
}

export async function fetchPublishedBlogPostBySlug(
  siteKey: CmsSiteKey,
  slug: string,
  client: SupabaseClient | null = createSupabasePublicClient(),
): Promise<CmsBlogPostRecord | null> {
  if (!client) return null;
  const { data, error } = await client
    .from("cms_blog_posts")
    .select("*")
    .eq("site_key", siteKey)
    .eq("slug", slug)
    .eq("is_published", true)
    .maybeSingle();

  if (error || !data) return null;
  return mapBlogPostRow(data as DbBlogPostRow);
}

export async function fetchPublishedPricingPackages(
  siteKey: CmsSiteKey,
  client: SupabaseClient | null = createSupabasePublicClient(),
): Promise<CmsPricingPackageRecord[] | null> {
  if (!client) return null;
  const { data, error } = await client
    .from("cms_pricing_packages")
    .select("*")
    .eq("site_key", siteKey)
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("price", { ascending: true });

  if (error || !data || data.length === 0) return null;
  return (data as DbPricingRow[]).map(mapPricingRow);
}

export async function fetchPublishedServices(
  siteKey: CmsSiteKey,
  client: SupabaseClient | null = createSupabasePublicClient(),
): Promise<CmsServiceRecord[] | null> {
  if (!client) return null;
  const { data, error } = await client
    .from("cms_services")
    .select("*")
    .eq("site_key", siteKey)
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return null;
  return (data as DbServiceRow[]).map(mapServiceRow);
}

export async function fetchPublishedTestimonials(
  siteKey: CmsSiteKey,
  client: SupabaseClient | null = createSupabasePublicClient(),
): Promise<CmsTestimonialRecord[] | null> {
  if (!client) return null;
  const { data, error } = await client
    .from("cms_testimonials")
    .select("*")
    .eq("site_key", siteKey)
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error || !data || data.length === 0) return null;
  return (data as DbTestimonialRow[]).map(mapTestimonialRow);
}

export async function fetchSiteSettings(
  siteKey: CmsSiteKey,
  client: SupabaseClient | null = createSupabasePublicClient(),
): Promise<CmsSiteSettingsRecord | null> {
  if (!client) return null;
  const { data, error } = await client
    .from("cms_site_settings")
    .select("*")
    .eq("site_key", siteKey)
    .maybeSingle();

  if (error || !data) return null;
  return mapSettingsRow(data as DbSiteSettingsRow);
}

export async function fetchPublishedTeamMembers(
  siteKey: CmsSiteKey,
  client: SupabaseClient | null = createSupabasePublicClient(),
): Promise<CmsTeamMemberRecord[] | null> {
  if (!client) return null;
  const { data, error } = await client
    .from("cms_team_members")
    .select("*")
    .eq("site_key", siteKey)
    .eq("is_published", true)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error || !data || data.length === 0) return null;
  return (data as DbTeamMemberRow[]).map(mapTeamMemberRow);
}

// ---------------------------------------------------------------------------
// Authenticated Admin CRUD Repositories
// ---------------------------------------------------------------------------

export async function adminListPortfolios(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
): Promise<CmsPortfolioRecord[]> {
  const { data, error } = await client
    .from("cms_portfolios")
    .select("*")
    .eq("site_key", siteKey)
    .order("sort_order", { ascending: true })
    .order("published_at", { ascending: false });

  if (error) throw new Error(error.message);
  return ((data ?? []) as DbPortfolioRow[]).map(mapPortfolioRow);
}

export async function adminUpsertPortfolio(
  client: SupabaseClient,
  record: CmsPortfolioRecord,
): Promise<CmsPortfolioRecord> {
  const payload = toPortfolioDbPayload(record);
  const { data, error } = await client
    .from("cms_portfolios")
    .upsert(payload, { onConflict: "site_key,slug" })
    .select("*")
    .single();

  if (error || !data) throw new Error(error?.message ?? "Gagal menyimpan portofolio.");
  return mapPortfolioRow(data as DbPortfolioRow);
}

export async function adminDeletePortfolio(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
  slug: string,
): Promise<void> {
  const { error } = await client
    .from("cms_portfolios")
    .delete()
    .eq("site_key", siteKey)
    .eq("slug", slug);
  if (error) throw new Error(error.message);
}

export async function adminListBlogPosts(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
): Promise<CmsBlogPostRecord[]> {
  const { data, error } = await client
    .from("cms_blog_posts")
    .select("*")
    .eq("site_key", siteKey)
    .order("published_at", { ascending: false });

  if (error) throw new Error(error.message);
  return ((data ?? []) as DbBlogPostRow[]).map(mapBlogPostRow);
}

export async function adminUpsertBlogPost(
  client: SupabaseClient,
  record: CmsBlogPostRecord,
): Promise<CmsBlogPostRecord> {
  const payload = toBlogPostDbPayload(record);
  const { data, error } = await client
    .from("cms_blog_posts")
    .upsert(payload, { onConflict: "site_key,slug" })
    .select("*")
    .single();

  if (error || !data) throw new Error(error?.message ?? "Gagal menyimpan artikel blog.");
  return mapBlogPostRow(data as DbBlogPostRow);
}

export async function adminDeleteBlogPost(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
  slug: string,
): Promise<void> {
  const { error } = await client
    .from("cms_blog_posts")
    .delete()
    .eq("site_key", siteKey)
    .eq("slug", slug);
  if (error) throw new Error(error.message);
}

export async function adminListPricingPackages(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
): Promise<CmsPricingPackageRecord[]> {
  const { data, error } = await client
    .from("cms_pricing_packages")
    .select("*")
    .eq("site_key", siteKey)
    .order("sort_order", { ascending: true })
    .order("price", { ascending: true });

  if (error) throw new Error(error.message);
  return ((data ?? []) as DbPricingRow[]).map(mapPricingRow);
}

export async function adminUpsertPricingPackage(
  client: SupabaseClient,
  record: CmsPricingPackageRecord,
): Promise<CmsPricingPackageRecord> {
  const payload = toPricingDbPayload(record);
  const { data, error } = await client
    .from("cms_pricing_packages")
    .upsert(payload, { onConflict: "site_key,package_key" })
    .select("*")
    .single();

  if (error || !data) throw new Error(error?.message ?? "Gagal menyimpan paket harga.");
  return mapPricingRow(data as DbPricingRow);
}

export async function adminDeletePricingPackage(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
  packageKey: string,
): Promise<void> {
  const { error } = await client
    .from("cms_pricing_packages")
    .delete()
    .eq("site_key", siteKey)
    .eq("package_key", packageKey);
  if (error) throw new Error(error.message);
}

export async function adminListServices(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
): Promise<CmsServiceRecord[]> {
  const { data, error } = await client
    .from("cms_services")
    .select("*")
    .eq("site_key", siteKey)
    .order("sort_order", { ascending: true });

  if (error) throw new Error(error.message);
  return ((data ?? []) as DbServiceRow[]).map(mapServiceRow);
}

export async function adminUpsertService(
  client: SupabaseClient,
  record: CmsServiceRecord,
): Promise<CmsServiceRecord> {
  const payload = toServiceDbPayload(record);
  const { data, error } = await client
    .from("cms_services")
    .upsert(payload, { onConflict: "site_key,service_key" })
    .select("*")
    .single();

  if (error || !data) throw new Error(error?.message ?? "Gagal menyimpan layanan.");
  return mapServiceRow(data as DbServiceRow);
}

export async function adminDeleteService(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
  serviceKey: string,
): Promise<void> {
  const { error } = await client
    .from("cms_services")
    .delete()
    .eq("site_key", siteKey)
    .eq("service_key", serviceKey);
  if (error) throw new Error(error.message);
}

export async function adminListTestimonials(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
): Promise<CmsTestimonialRecord[]> {
  const { data, error } = await client
    .from("cms_testimonials")
    .select("*")
    .eq("site_key", siteKey)
    .order("sort_order", { ascending: true });

  if (error) throw new Error(error.message);
  return ((data ?? []) as DbTestimonialRow[]).map(mapTestimonialRow);
}

export async function adminUpsertTestimonial(
  client: SupabaseClient,
  record: CmsTestimonialRecord,
): Promise<CmsTestimonialRecord> {
  const payload = toTestimonialDbPayload(record);
  const { data, error } = await client
    .from("cms_testimonials")
    .upsert(payload, { onConflict: "site_key,item_key" })
    .select("*")
    .single();

  if (error || !data) throw new Error(error?.message ?? "Gagal menyimpan testimoni.");
  return mapTestimonialRow(data as DbTestimonialRow);
}

export async function adminDeleteTestimonial(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
  itemKey: string,
): Promise<void> {
  const { error } = await client
    .from("cms_testimonials")
    .delete()
    .eq("site_key", siteKey)
    .eq("item_key", itemKey);
  if (error) throw new Error(error.message);
}

export async function adminGetSiteSettings(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
): Promise<CmsSiteSettingsRecord | null> {
  return fetchSiteSettings(siteKey, client);
}

export async function adminUpsertSiteSettings(
  client: SupabaseClient,
  record: CmsSiteSettingsRecord,
): Promise<CmsSiteSettingsRecord> {
  const payload = toSettingsDbPayload(record);
  const { data, error } = await client
    .from("cms_site_settings")
    .upsert(payload, { onConflict: "site_key" })
    .select("*")
    .single();

  if (error || !data) throw new Error(error?.message ?? "Gagal menyimpan pengaturan situs.");
  return mapSettingsRow(data as DbSiteSettingsRow);
}

export async function adminListTeamMembers(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
): Promise<CmsTeamMemberRecord[]> {
  const { data, error } = await client
    .from("cms_team_members")
    .select("*")
    .eq("site_key", siteKey)
    .order("sort_order", { ascending: true })
    .order("created_at", { ascending: true });

  if (error) throw new Error(error.message);
  return ((data ?? []) as DbTeamMemberRow[]).map(mapTeamMemberRow);
}

export async function adminUpsertTeamMember(
  client: SupabaseClient,
  record: CmsTeamMemberRecord,
): Promise<CmsTeamMemberRecord> {
  const payload = toTeamMemberDbPayload(record);
  const { data, error } = await client
    .from("cms_team_members")
    .upsert(payload, { onConflict: "site_key,member_key" })
    .select("*")
    .single();

  if (error || !data) throw new Error(error?.message ?? "Gagal menyimpan anggota tim.");
  return mapTeamMemberRow(data as DbTeamMemberRow);
}

export async function adminDeleteTeamMember(
  client: SupabaseClient,
  siteKey: CmsSiteKey,
  memberKey: string,
): Promise<void> {
  const { error } = await client
    .from("cms_team_members")
    .delete()
    .eq("site_key", siteKey)
    .eq("member_key", memberKey);
  if (error) throw new Error(error.message);
}

export async function adminSeedSiteContent(
  client: SupabaseClient,
  bundle: CmsSeedBundle,
): Promise<{
  portfolios: number;
  blogPosts: number;
  pricingPackages: number;
  services: number;
  testimonials: number;
  teamMembers: number;
  settingsUpdated: boolean;
}> {
  if (bundle.portfolios.length > 0) {
    const { error } = await client
      .from("cms_portfolios")
      .upsert(bundle.portfolios.map(toPortfolioDbPayload), {
        onConflict: "site_key,slug",
      });
    if (error) throw new Error(`Seed portfolios gagal: ${error.message}`);
  }

  if (bundle.blogPosts.length > 0) {
    const { error } = await client
      .from("cms_blog_posts")
      .upsert(bundle.blogPosts.map(toBlogPostDbPayload), {
        onConflict: "site_key,slug",
      });
    if (error) throw new Error(`Seed blog posts gagal: ${error.message}`);
  }

  if (bundle.pricingPackages.length > 0) {
    const { error } = await client
      .from("cms_pricing_packages")
      .upsert(bundle.pricingPackages.map(toPricingDbPayload), {
        onConflict: "site_key,package_key",
      });
    if (error) throw new Error(`Seed pricing gagal: ${error.message}`);
  }

  if (bundle.services.length > 0) {
    const { error } = await client
      .from("cms_services")
      .upsert(bundle.services.map(toServiceDbPayload), {
        onConflict: "site_key,service_key",
      });
    if (error) throw new Error(`Seed services gagal: ${error.message}`);
  }

  if (bundle.testimonials.length > 0) {
    const { error } = await client
      .from("cms_testimonials")
      .upsert(bundle.testimonials.map(toTestimonialDbPayload), {
        onConflict: "site_key,item_key",
      });
    if (error) throw new Error(`Seed testimonials gagal: ${error.message}`);
  }

  if (bundle.teamMembers.length > 0) {
    const { error } = await client
      .from("cms_team_members")
      .upsert(bundle.teamMembers.map(toTeamMemberDbPayload), {
        onConflict: "site_key,member_key",
      });
    if (error) {
      throw new Error(
        `Seed tim gagal (pastikan migrasi 002_cms_team_members.sql sudah dijalankan): ${error.message}`,
      );
    }
  }

  await adminUpsertSiteSettings(client, bundle.settings);

  return {
    portfolios: bundle.portfolios.length,
    blogPosts: bundle.blogPosts.length,
    pricingPackages: bundle.pricingPackages.length,
    services: bundle.services.length,
    testimonials: bundle.testimonials.length,
    teamMembers: bundle.teamMembers.length,
    settingsUpdated: true,
  };
}
