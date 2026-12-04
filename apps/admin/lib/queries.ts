import {
  adminGetSiteSettings,
  adminListBlogPosts,
  adminListPortfolios,
  adminListPricingPackages,
  adminListServices,
  adminListTeamMembers,
  adminListTestimonials,
  type CmsBlogPostRecord,
  type CmsPortfolioRecord,
  type CmsPricingPackageRecord,
  type CmsServiceRecord,
  type CmsSiteKey,
  type CmsSiteSettingsRecord,
  type CmsTeamMemberRecord,
  type CmsTestimonialRecord,
} from "@jurukode/db";
import { getAdminAuthState } from "./auth";
import { buildSeedBundleForSite } from "./seed";

export interface DashboardBundleData {
  configured: boolean;
  isAdmin: boolean;
  userEmail: string | null;
  siteKey: CmsSiteKey;
  fromDatabase: boolean;
  portfolios: CmsPortfolioRecord[];
  blogPosts: CmsBlogPostRecord[];
  pricingPackages: CmsPricingPackageRecord[];
  services: CmsServiceRecord[];
  testimonials: CmsTestimonialRecord[];
  teamMembers: CmsTeamMemberRecord[];
  settings: CmsSiteSettingsRecord;
}

export async function loadDashboardBundle(
  siteKey: CmsSiteKey,
): Promise<DashboardBundleData> {
  const auth = await getAdminAuthState();
  const seed = await buildSeedBundleForSite(siteKey);

  if (!auth.configured || !auth.supabase || !auth.isAdmin) {
    return {
      configured: auth.configured,
      isAdmin: auth.isAdmin,
      userEmail: auth.user?.email ?? null,
      siteKey,
      fromDatabase: false,
      portfolios: seed.portfolios,
      blogPosts: seed.blogPosts,
      pricingPackages: seed.pricingPackages,
      services: seed.services,
      testimonials: seed.testimonials,
      teamMembers: seed.teamMembers,
      settings: seed.settings,
    };
  }

  try {
    const [
      portfolios,
      blogPosts,
      pricingPackages,
      services,
      testimonials,
      teamMembers,
      settings,
    ] = await Promise.all([
      adminListPortfolios(auth.supabase, siteKey),
      adminListBlogPosts(auth.supabase, siteKey),
      adminListPricingPackages(auth.supabase, siteKey),
      adminListServices(auth.supabase, siteKey),
      adminListTestimonials(auth.supabase, siteKey),
      adminListTeamMembers(auth.supabase, siteKey).catch(() => []),
      adminGetSiteSettings(auth.supabase, siteKey),
    ]);

    const hasAnyRows =
      portfolios.length > 0 ||
      blogPosts.length > 0 ||
      pricingPackages.length > 0 ||
      services.length > 0 ||
      testimonials.length > 0 ||
      teamMembers.length > 0 ||
      Boolean(settings);

    return {
      configured: true,
      isAdmin: true,
      userEmail: auth.user?.email ?? null,
      siteKey,
      fromDatabase: hasAnyRows,
      portfolios: portfolios.length > 0 ? portfolios : seed.portfolios,
      blogPosts: blogPosts.length > 0 ? blogPosts : seed.blogPosts,
      pricingPackages:
        pricingPackages.length > 0 ? pricingPackages : seed.pricingPackages,
      services: services.length > 0 ? services : seed.services,
      testimonials:
        testimonials.length > 0 ? testimonials : seed.testimonials,
      teamMembers: teamMembers.length > 0 ? teamMembers : seed.teamMembers,
      settings: settings ?? seed.settings,
    };
  } catch {
    return {
      configured: true,
      isAdmin: true,
      userEmail: auth.user?.email ?? null,
      siteKey,
      fromDatabase: false,
      portfolios: seed.portfolios,
      blogPosts: seed.blogPosts,
      pricingPackages: seed.pricingPackages,
      services: seed.services,
      testimonials: seed.testimonials,
      teamMembers: seed.teamMembers,
      settings: seed.settings,
    };
  }
}
