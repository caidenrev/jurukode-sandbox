import fs from "node:fs";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import nextConfig from "../next.config";
import sitemap from "../app/sitemap";
import { JOKI_PACKAGES, JOKI_PRICING_CATEGORIES } from "../data/pricing";
import { JOKI_SERVICE_LIST, JOKI_SERVICES } from "../data/services";
import {
  JOKI_SITE_CONFIG,
  getJokiEcosystemLink,
  getJokiServiceMenu,
} from "../data/site";

const BLOG_DIR = path.resolve(__dirname, "../content/blog");
const ORIGINAL_WA_NUMBER = process.env.NEXT_PUBLIC_WA_NUMBER;
const ORIGINAL_JOKI_WA_NUMBER = process.env.NEXT_PUBLIC_JOKI_WA_NUMBER;

afterEach(() => {
  if (ORIGINAL_WA_NUMBER === undefined) {
    delete process.env.NEXT_PUBLIC_WA_NUMBER;
  } else {
    process.env.NEXT_PUBLIC_WA_NUMBER = ORIGINAL_WA_NUMBER;
  }

  if (ORIGINAL_JOKI_WA_NUMBER === undefined) {
    delete process.env.NEXT_PUBLIC_JOKI_WA_NUMBER;
  } else {
    process.env.NEXT_PUBLIC_JOKI_WA_NUMBER = ORIGINAL_JOKI_WA_NUMBER;
  }
});

describe("apps/joki student & skripsi storefront contracts", () => {
  it("exposes exact 44 packages across 11 categories with exact per-category counts and price bounds", () => {
    const expectedCategoryCounts: Array<[string, number]> = [
      ["Website & Web App", 4],
      ["Skripsi & TA IT", 8],
      ["Aplikasi Mobile", 4],
      ["AI & Machine Learning", 4],
      ["IoT & Hardware", 4],
      ["Desain UI/UX", 4],
      ["Coding & Tugas IT", 3],
      ["Database & Backend", 3],
      ["Diagram & Sistem", 3],
      ["Setup Domain & Hosting", 3],
      ["Paket Umum", 4],
    ];

    expect(JOKI_PRICING_CATEGORIES).toEqual(
      expectedCategoryCounts.map(([category]) => category),
    );
    expect(JOKI_PACKAGES).toHaveLength(44);

    for (const [category, expectedCount] of expectedCategoryCounts) {
      const count = JOKI_PACKAGES.filter(
        (pkg) => pkg.category === category,
      ).length;
      expect(count).toBe(expectedCount);
    }

    const prices = JOKI_PACKAGES.map((pkg) => pkg.price);
    expect(Math.min(...prices)).toBe(10_000);
    expect(Math.max(...prices)).toBe(3_600_000);
  });

  it("covers all 11 canonical SEO service routes matching the Layanan dropdown", () => {
    const expectedSlugs = [
      "/joki-web",
      "/joki-aplikasi",
      "/joki-iot",
      "/skripsi",
      "/joki-machine-learning",
      "/joki-tugas-it",
      "/joki-coding",
      "/joki-ui-ux",
      "/joki-diagram-sistem",
      "/joki-database-be",
      "/setup-domain-hosting",
    ];

    expect(JOKI_SERVICE_LIST).toHaveLength(11);
    expect(Object.keys(JOKI_SERVICES)).toHaveLength(11);

    const actualSlugs = JOKI_SERVICE_LIST.map((service) => service.slug);
    for (const slug of expectedSlugs) {
      expect(actualSlugs).toContain(slug);
    }

    const menuHrefs = [
      ...JOKI_SITE_CONFIG.serviceMenu.cards.map((card) => card.href),
      ...JOKI_SITE_CONFIG.serviceMenu.quickLinks.map((link) => link.href),
    ];
    for (const slug of expectedSlugs) {
      expect(menuHrefs).toContain(slug);
    }
  });

  it("configures permanent 301 redirect for /pricing -> /harga", async () => {
    expect(typeof nextConfig.redirects).toBe("function");
    const redirects = (await nextConfig.redirects?.()) ?? [];

    expect(redirects).toEqual(
      expect.arrayContaining([
        expect.objectContaining({
          source: "/pricing",
          destination: "/harga",
          permanent: true,
        }),
      ]),
    );
  });

  it("builds sitemap with all canonical routes, 11 service routes, and both starter MDX slugs while excluding /pricing", async () => {
    const mdxFiles = fs
      .readdirSync(BLOG_DIR)
      .filter((file) => file.endsWith(".mdx"));
    expect(mdxFiles.length).toBeGreaterThanOrEqual(2);

    const entries = await sitemap();
    const urls = entries.map((entry) => entry.url);

    const expectedPaths = [
      "/",
      "/harga",
      "/joki-web",
      "/joki-aplikasi",
      "/joki-iot",
      "/skripsi",
      "/joki-machine-learning",
      "/joki-tugas-it",
      "/joki-coding",
      "/joki-ui-ux",
      "/joki-diagram-sistem",
      "/joki-database-be",
      "/setup-domain-hosting",
      "/portfolio",
      "/portfolio/skripsi-web-akademik",
      "/portfolio/iot-smart-greenhouse",
      "/testimonials",
      "/blog",
      "/blog/panduan-memilih-stack-aplikasi-skripsi-it",
      "/blog/persiapan-sidang-skripsi-demo-aplikasi-lancar",
    ];

    for (const expectedPath of expectedPaths) {
      expect(
        urls.some((url) =>
          expectedPath === "/"
            ? url.endsWith("joki.jurukode.id/") ||
              url.endsWith("joki.jurukode.id")
            : url.endsWith(expectedPath),
        ),
      ).toBe(true);
    }

    expect(urls.some((url) => url.endsWith("/pricing"))).toBe(false);
  });

  it("enforces one-way ecosystem link to jurukode.id and supports NEXT_PUBLIC_AGENCY_URL override", () => {
    expect(JOKI_SITE_CONFIG.ecosystemLink).toEqual({
      label: "Situs oleh",
      brandText: "JuruKode",
      href: "https://jurukode.id",
    });

    const prevAgencyUrl = process.env.NEXT_PUBLIC_AGENCY_URL;
    process.env.NEXT_PUBLIC_AGENCY_URL = "https://jurukode.vercel.app";
    expect(getJokiEcosystemLink().href).toBe("https://jurukode.vercel.app");
    if (prevAgencyUrl === undefined) {
      delete process.env.NEXT_PUBLIC_AGENCY_URL;
    } else {
      process.env.NEXT_PUBLIC_AGENCY_URL = prevAgencyUrl;
    }
  });

  it("dynamically builds serviceMenu.footerLink.href using NEXT_PUBLIC_WA_NUMBER", () => {
    delete process.env.NEXT_PUBLIC_JOKI_WA_NUMBER;
    process.env.NEXT_PUBLIC_WA_NUMBER = "0812-3456-7890";

    const serviceMenu = getJokiServiceMenu();
    expect(serviceMenu.footerLink?.href).toMatch(
      /^https:\/\/wa\.me\/6281234567890\?text=/,
    );
  });
});
