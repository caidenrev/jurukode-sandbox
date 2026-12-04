import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  assertSafeSlug,
  buildMediaObjectKey,
  fetchPublishedBlogPosts,
  fetchPublishedPortfolios,
  fetchPublishedPricingPackages,
  fetchPublishedServices,
  fetchPublishedTeamMembers,
  fetchPublishedTestimonials,
  fetchSiteSettings,
  isAdminUser,
  isSupabaseConfigured,
  normalizeSlug,
  timingSafeTokenMatch,
  validateUploadInput,
} from "../index";

describe("@jurukode/db schema, security, and fallback", () => {
  const originalAdminEmails = process.env.ADMIN_EMAILS;
  const originalSupabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const originalSupabaseAnon = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  afterEach(() => {
    process.env.ADMIN_EMAILS = originalAdminEmails;
    process.env.NEXT_PUBLIC_SUPABASE_URL = originalSupabaseUrl;
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = originalSupabaseAnon;
  });

  it("includes explicit GRANTs, strict app_metadata RLS, and media storage policies in SQL migration", () => {
    const sqlPath = path.resolve(
      process.cwd(),
      "../../supabase/migrations/001_cms_schema.sql",
    );
    const sql = fs.readFileSync(sqlPath, "utf8");

    expect(sql).toContain("CREATE TABLE IF NOT EXISTS public.cms_portfolios");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS public.cms_blog_posts");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS public.cms_pricing_packages");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS public.cms_services");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS public.cms_testimonials");
    expect(sql).toContain("CREATE TABLE IF NOT EXISTS public.cms_site_settings");

    expect(sql).toContain("GRANT SELECT ON");
    expect(sql).toContain("GRANT INSERT, UPDATE, DELETE ON");
    expect(sql).toContain("TO anon, authenticated;");
    expect(sql).toContain("(auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'");
    expect(sql).toContain("INSERT INTO storage.buckets");
    expect(sql).toContain("'media'");

    expect(sql).not.toMatch(/auth\.role\(\)/i);
    expect(sql).not.toMatch(/user_metadata/i);

    const teamSqlPath = path.resolve(
      process.cwd(),
      "../../supabase/migrations/002_cms_team_members.sql",
    );
    const teamSql = fs.readFileSync(teamSqlPath, "utf8");
    expect(teamSql).toContain("CREATE TABLE IF NOT EXISTS public.cms_team_members");
    expect(teamSql).toContain("GRANT SELECT ON public.cms_team_members TO anon, authenticated;");
    expect(teamSql).toContain("GRANT INSERT, UPDATE, DELETE ON public.cms_team_members TO authenticated;");
    expect(teamSql).toContain("(auth.jwt() -> 'app_metadata' ->> 'role') = 'admin'");
    expect(teamSql).not.toMatch(/auth\.role\(\)/i);
    expect(teamSql).not.toMatch(/user_metadata/i);
  });

  it("returns null safely across public repositories when Supabase is unconfigured", async () => {
    delete process.env.NEXT_PUBLIC_SUPABASE_URL;
    delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

    expect(isSupabaseConfigured()).toBe(false);
    expect(await fetchPublishedPortfolios("agency", null)).toBeNull();
    expect(await fetchPublishedBlogPosts("agency", null)).toBeNull();
    expect(await fetchPublishedPricingPackages("joki", null)).toBeNull();
    expect(await fetchPublishedServices("agency", null)).toBeNull();
    expect(await fetchPublishedTestimonials("joki", null)).toBeNull();
    expect(await fetchPublishedTeamMembers("agency", null)).toBeNull();
    expect(await fetchSiteSettings("agency", null)).toBeNull();
  });

  it("verifies admin role strictly via app_metadata and optional ADMIN_EMAILS", () => {
    delete process.env.ADMIN_EMAILS;

    expect(isAdminUser(null)).toBe(false);
    expect(
      isAdminUser({
        email: "fake@example.com",
        app_metadata: {},
      }),
    ).toBe(false);
    expect(
      isAdminUser({
        email: "admin@jurukode.id",
        app_metadata: { role: "admin" },
      }),
    ).toBe(true);

    process.env.ADMIN_EMAILS = "owner@jurukode.id, cofounder@jurukode.id";
    expect(
      isAdminUser({
        email: "other@jurukode.id",
        app_metadata: { role: "admin" },
      }),
    ).toBe(false);
    expect(
      isAdminUser({
        email: "Owner@JuruKode.id",
        app_metadata: { role: "admin" },
      }),
    ).toBe(true);
  });

  it("normalizes and validates slugs, upload rules, and revalidation tokens", () => {
    expect(normalizeSlug("ERP Gudang & Retail 2026!")).toBe(
      "erp-gudang-retail-2026",
    );
    expect(assertSafeSlug("SaaS HRIS Multi-Cabang")).toBe("saas-hris-multi-cabang");
    expect(() => assertSafeSlug("!!!")).toThrow();

    expect(timingSafeTokenMatch("secret-123", "secret-123")).toBe(true);
    expect(timingSafeTokenMatch("secret-123", "secret-999")).toBe(false);
    expect(timingSafeTokenMatch(undefined, "secret-123")).toBe(false);

    const key = buildMediaObjectKey({
      siteKey: "agency",
      folder: "portfolio",
      filename: "Hero Screenshot Final.PNG",
      contentType: "image/png",
    });
    expect(key).toMatch(/^agency\/portfolio\/[a-z0-9-]+-hero-screenshot-final\.png$/);

    expect(() =>
      validateUploadInput({
        siteKey: "agency",
        folder: "portfolio",
        filename: "malware.exe",
        contentType: "application/x-msdownload",
        data: new Uint8Array([1, 2, 3]),
      }),
    ).toThrow();
  });
});
