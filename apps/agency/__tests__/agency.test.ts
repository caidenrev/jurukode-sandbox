import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import nextConfig from "../next.config";
import sitemap from "../app/sitemap";
import { AGENCY_PACKAGES, AGENCY_PRICING_CATEGORIES } from "../data/pricing";
import { AGENCY_PORTFOLIO } from "../data/portfolio";
import { AGENCY_SERVICES } from "../data/services";
import { getAgencyResolvedSettings } from "../lib/cms";
import {
  AGENCY_SITE_CONFIG,
  getAgencyJokiStorefrontUrl,
  getAgencyJokiWhatsAppCta,
  getAgencyNavLinks,
} from "../data/site";
import { AGENCY_TEAM_MEMBERS } from "../data/team";
import { AGENCY_TESTIMONIALS } from "../data/testimonials";

const BLOG_DIR = path.resolve(__dirname, "../content/blog");

describe("apps/agency B2B platform contracts", () => {
  it("exposes exact 17 B2B packages across 7 categories with expected price bounds", () => {
    expect(AGENCY_PRICING_CATEGORIES).toHaveLength(7);
    expect(AGENCY_PACKAGES).toHaveLength(17);

    const categoriesInPackages = new Set(AGENCY_PACKAGES.map((pkg) => pkg.category));
    expect(categoriesInPackages.size).toBe(7);

    const prices = AGENCY_PACKAGES.map((pkg) => pkg.price);
    expect(Math.min(...prices)).toBe(1_000_000);
    expect(Math.max(...prices)).toBe(15_000_000);
  });

  it("enforces 100% B2B isolation across data modules and MDX blog content", () => {
    const serializedData = JSON.stringify({
      site: AGENCY_SITE_CONFIG,
      packages: AGENCY_PACKAGES,
      services: AGENCY_SERVICES,
      portfolio: AGENCY_PORTFOLIO,
      testimonials: AGENCY_TESTIMONIALS,
      team: AGENCY_TEAM_MEMBERS,
    });

    expect(AGENCY_TEAM_MEMBERS.length).toBeGreaterThanOrEqual(4);
    expect(/joki|mahasiswa|skripsi/i.test(serializedData)).toBe(false);

    const mdxFiles = fs
      .readdirSync(BLOG_DIR)
      .filter((file) => file.endsWith(".mdx"));
    expect(mdxFiles.length).toBeGreaterThanOrEqual(2);

    for (const file of mdxFiles) {
      const content = fs.readFileSync(path.join(BLOG_DIR, file), "utf8");
      expect(/joki|mahasiswa|skripsi/i.test(content)).toBe(false);
    }
  });

  it("configures permanent 301 redirects for legacy/alias routes", async () => {
    expect(typeof nextConfig.redirects).toBe("function");
    const redirects = (await nextConfig.redirects?.()) ?? [];

    const expectedRedirects = [
      { source: "/pricing", destination: "/harga" },
      {
        source: "/services/website-development",
        destination: "/jasa-pembuatan-website",
      },
      {
        source: "/services/mobile-development",
        destination: "/jasa-pembuatan-aplikasi",
      },
      { source: "/services/ai-automation", destination: "/jasa-ai" },
      { source: "/jasa-desain-ui-ux", destination: "/services/ui-ux-design" },
    ];

    for (const expected of expectedRedirects) {
      expect(redirects).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            source: expected.source,
            destination: expected.destination,
            permanent: true,
          }),
        ]),
      );
    }
  });

  it("builds sitemap with all canonical B2B routes and blog slugs while excluding /pricing", async () => {
    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);

    const expectedPaths = [
      "/",
      "/harga",
      "/jasa-pembuatan-website",
      "/jasa-pembuatan-erp",
      "/jasa-pembuatan-aplikasi",
      "/jasa-ai",
      "/services/ui-ux-design",
      "/jasa-integrasi-payment-gateway",
      "/portfolio",
      "/portfolio/erp-distribusi",
      "/portfolio/ecommerce-qris",
      "/testimonials",
      "/about",
      "/blog",
      "/blog/panduan-memilih-website-umkm-vs-custom-app",
      "/blog/integrasi-payment-gateway-qris-va-bisnis",
    ];

    for (const expectedPath of expectedPaths) {
      expect(
        urls.some((url) =>
          expectedPath === "/"
            ? url.endsWith("jurukode.id/") || url.endsWith("jurukode.id")
            : url.endsWith(expectedPath),
        ),
      ).toBe(true);
    }

    expect(urls.some((url) => url.endsWith("/pricing"))).toBe(false);
  });

  it("exposes student-targeted JuruKode Joki nav shortcut and Gen-Z CTA URLs cleanly", () => {
    const navLinks = getAgencyNavLinks();
    const jokiNav = navLinks.find((item) => item.label === "JuruKode Joki");
    expect(jokiNav).toBeDefined();
    expect(jokiNav?.badge).toBe("Mahasiswa");
    expect(jokiNav?.external).toBe(true);
    expect(jokiNav?.href).toBe(getAgencyJokiStorefrontUrl());

    const waHref = getAgencyJokiWhatsAppCta();
    expect(waHref).toMatch(/^https:\/\/wa\.me\/62\d+\?text=/);
  });

  it("keeps resolved settings JSON-serializable while always providing getWaCta()", async () => {
    const settings = await getAgencyResolvedSettings();
    expect(typeof settings.getWaCta).toBe("function");
    expect(settings.getWaCta("Halo test")).toMatch(/^https:\/\/wa\.me\/62\d+\?text=/);
    expect(JSON.parse(JSON.stringify(settings.contactItems))).toEqual(
      settings.contactItems,
    );
  });
});
