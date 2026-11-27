import { describe, expect, it } from "vitest";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildOfferCatalogJsonLd,
  buildOrganizationJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
  buildSitemapEntries,
  buildWhatsAppUrl,
  normalizeSiteUrl,
} from "../index";

describe("buildWhatsAppUrl", () => {
  it("normalizes Indonesian phone formats to 62-prefixed digits", () => {
    const fromZero = buildWhatsAppUrl({
      phone: "0851-2800-4772",
      brandName: "JuruKode",
    });
    expect(fromZero.startsWith("https://wa.me/6285128004772?text=")).toBe(true);

    const fromPlus = buildWhatsAppUrl({
      phone: "+62 851 2800 4772",
      brandName: "JuruKode",
    });
    expect(fromPlus.startsWith("https://wa.me/6285128004772?text=")).toBe(true);

    const fromRaw62 = buildWhatsAppUrl({
      phone: "6285128004772",
      brandName: "JuruKode",
    });
    expect(fromRaw62.startsWith("https://wa.me/6285128004772?text=")).toBe(true);

    const from0062 = buildWhatsAppUrl({
      phone: "0062 812-3456-7890",
      brandName: "JuruKode",
    });
    expect(from0062.startsWith("https://wa.me/6281234567890?text=")).toBe(true);
  });

  it("falls back to 6285100000000 when phone is missing, empty, or invalid", () => {
    const inputs = [undefined, "", "   ", "---", "abc", "0", "000", "0062"];

    for (const phone of inputs) {
      const url = buildWhatsAppUrl({
        phone,
        brandName: "JuruKode",
      });
      expect(url).not.toContain("undefined");
      expect(url.startsWith("https://wa.me/6285100000000?text=")).toBe(true);
    }
  });

  it("builds natural Indonesian consultation templates for each intent", () => {
    const defaultUrl = new URL(
      buildWhatsAppUrl({
        phone: "0851-2800-4772",
        brandName: "JuruKode",
      }),
    );
    expect(defaultUrl.searchParams.get("text")).toBe(
      "Halo JuruKode, saya ingin konsultasi gratis mengenai pembuatan sistem/proyek.",
    );

    const paketUrl = new URL(
      buildWhatsAppUrl({
        phone: "0851-2800-4772",
        brandName: "JuruKode",
        intent: "paket",
        itemName: "Paket Business Website",
      }),
    );
    expect(paketUrl.searchParams.get("text")).toBe(
      'Halo JuruKode, saya ingin konsultasi gratis mengenai paket "Paket Business Website".',
    );

    const layananUrl = new URL(
      buildWhatsAppUrl({
        phone: "0851-2800-4772",
        brandName: "JuruKode Joki",
        intent: "layanan",
        itemName: "Joki Skripsi IT",
      }),
    );
    expect(layananUrl.searchParams.get("text")).toBe(
      'Halo JuruKode Joki, saya ingin konsultasi gratis mengenai layanan "Joki Skripsi IT".',
    );

    const customUrl = new URL(
      buildWhatsAppUrl({
        phone: "0851-2800-4772",
        brandName: "JuruKode",
        intent: "paket",
        itemName: "Ignored",
        customText: "Halo admin, butuh info integrasi QRIS & VA\nTerima kasih!",
      }),
    );
    expect(customUrl.searchParams.get("text")).toBe(
      "Halo admin, butuh info integrasi QRIS & VA\nTerima kasih!",
    );

    const blankItemUrl = new URL(
      buildWhatsAppUrl({
        phone: "0851-2800-4772",
        brandName: "JuruKode",
        intent: "paket",
        itemName: "   ",
      }),
    );
    expect(blankItemUrl.searchParams.get("text")).toBe(
      "Halo JuruKode, saya ingin konsultasi gratis mengenai pembuatan sistem/proyek.",
    );
  });

  it("encodes special characters cleanly via encodeURIComponent", () => {
    const specialNames = [
      "API & Payment Gateway",
      "BAB 1–3",
      "Full Mobile App + REST API",
      "Backend / Cloud\nSetup",
    ];

    for (const itemName of specialNames) {
      const url = buildWhatsAppUrl({
        phone: "0851-2800-4772",
        brandName: "JuruKode",
        intent: "paket",
        itemName,
      });

      const rawQuery = url.split("?text=")[1];
      expect(rawQuery).toBeDefined();
      expect(decodeURIComponent(rawQuery!)).toBe(
        `Halo JuruKode, saya ingin konsultasi gratis mengenai paket "${itemName}".`,
      );
      expect(rawQuery).not.toContain("&");
      expect(rawQuery).not.toContain("+");
      expect(rawQuery).not.toContain("/");
    }
  });
});

describe("normalizeSiteUrl", () => {
  it("trims whitespace and strips trailing slashes", () => {
    expect(
      normalizeSiteUrl("  https://jurukode.id///  ", "https://fallback.id"),
    ).toBe("https://jurukode.id");
    expect(
      normalizeSiteUrl("https://joki.jurukode.id/", "https://fallback.id"),
    ).toBe("https://joki.jurukode.id");
  });

  it("falls back to normalized fallbackUrl when rawUrl is missing or blank", () => {
    expect(normalizeSiteUrl(undefined, "https://jurukode.id/")).toBe(
      "https://jurukode.id",
    );
    expect(normalizeSiteUrl("   ", "  https://joki.jurukode.id/// ")).toBe(
      "https://joki.jurukode.id",
    );
  });
});

describe("buildPageMetadata", () => {
  it("formats canonical URLs cleanly for root and subpaths with zero double slashes", () => {
    const rootMeta = buildPageMetadata({
      siteUrl: "https://jurukode.id/",
      siteName: "JuruKode",
      title: "Jasa Pembuatan Website & Aplikasi Bisnis",
      description: "Software house UMKM dan korporasi.",
      path: "/",
      keywords: ["jasa pembuatan website", "software house UMKM"],
    });

    expect(rootMeta.alternates?.canonical).toBe("https://jurukode.id/");
    expect(rootMeta.openGraph).toMatchObject({
      title: "Jasa Pembuatan Website & Aplikasi Bisnis",
      description: "Software house UMKM dan korporasi.",
      url: "https://jurukode.id/",
      siteName: "JuruKode",
      locale: "id_ID",
      type: "website",
    });
    expect(rootMeta.twitter).toMatchObject({
      card: "summary_large_image",
    });
    expect(rootMeta.keywords).toEqual([
      "jasa pembuatan website",
      "software house UMKM",
    ]);
    expect(rootMeta.robots).toEqual({ index: true, follow: true });

    const subMeta = buildPageMetadata({
      siteUrl: "https://jurukode.id///",
      siteName: "JuruKode",
      title: "Jasa Pembuatan Website",
      description: "Layanan website profesional.",
      path: "//jasa-pembuatan-website/",
    });

    expect(subMeta.alternates?.canonical).toBe(
      "https://jurukode.id/jasa-pembuatan-website",
    );
    expect(subMeta.openGraph?.url).toBe(
      "https://jurukode.id/jasa-pembuatan-website",
    );
  });

  it("sets robots to noindex, nofollow when noIndex is true", () => {
    const meta = buildPageMetadata({
      siteUrl: "https://joki.jurukode.id",
      siteName: "JuruKode Joki",
      title: "Kebijakan Privasi",
      description: "Kebijakan privasi layanan.",
      path: "privacy",
      noIndex: true,
    });

    expect(meta.alternates?.canonical).toBe(
      "https://joki.jurukode.id/privacy",
    );
    expect(meta.robots).toEqual({ index: false, follow: false });
  });
});

describe("JSON-LD builders", () => {
  it("builds Organization JSON-LD", () => {
    const org = buildOrganizationJsonLd({
      name: "JuruKode",
      url: "https://jurukode.id",
      logoUrl: "https://jurukode.id/logo.png",
      email: "hello@jurukode.id",
      telephone: "+6285128004772",
      sameAs: ["https://instagram.com/jurukode.id"],
    });

    expect(org).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "JuruKode",
      url: "https://jurukode.id",
      logo: "https://jurukode.id/logo.png",
      email: "hello@jurukode.id",
      telephone: "+6285128004772",
      sameAs: ["https://instagram.com/jurukode.id"],
    });
  });

  it("builds Service JSON-LD with minPrice and optional maxPrice", () => {
    const rangeService = buildServiceJsonLd({
      name: "Jasa Pembuatan Website",
      description: "Website bisnis modern dan SEO-friendly.",
      providerName: "JuruKode",
      providerUrl: "https://jurukode.id",
      url: "https://jurukode.id/jasa-pembuatan-website",
      minPrice: 2000000,
      maxPrice: 5000000,
    });

    expect(rangeService).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Service",
      name: "Jasa Pembuatan Website",
      areaServed: "ID",
      url: "https://jurukode.id/jasa-pembuatan-website",
      provider: {
        "@type": "Organization",
        name: "JuruKode",
        url: "https://jurukode.id",
      },
      offers: {
        priceCurrency: "IDR",
        lowPrice: 2000000,
        highPrice: 5000000,
      },
    });

    const singleService = buildServiceJsonLd({
      name: "Maintenance Website",
      description: "Cloud maintenance bulanan.",
      providerName: "JuruKode",
      providerUrl: "https://jurukode.id",
      url: "https://jurukode.id/harga",
      minPrice: 1000000,
    });

    expect(singleService).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Service",
      offers: {
        "@type": "Offer",
        priceCurrency: "IDR",
        price: 1000000,
      },
    });
  });

  it("builds OfferCatalog JSON-LD with IDR currency", () => {
    const catalog = buildOfferCatalogJsonLd({
      name: "Daftar Harga JuruKode",
      providerName: "JuruKode",
      url: "https://jurukode.id/harga",
      offers: [
        {
          name: "Paket Starter Website",
          price: 2000000,
          category: "Website & Company Profile",
        },
        {
          name: "Custom ERP & CRM Enterprise",
          price: 12000000,
          category: "Sistem Informasi & ERP",
        },
      ],
    });

    expect(catalog["@context"]).toBe("https://schema.org");
    expect(catalog["@type"]).toBe("OfferCatalog");
    expect(catalog.name).toBe("Daftar Harga JuruKode");
    expect(catalog.url).toBe("https://jurukode.id/harga");
    const items = catalog.itemListElement as Array<Record<string, unknown>>;
    expect(items).toHaveLength(2);
    expect(items[0]).toMatchObject({
      "@type": "Offer",
      name: "Paket Starter Website",
      category: "Website & Company Profile",
      price: 2000000,
      priceCurrency: "IDR",
    });
    expect(items[1]).toMatchObject({
      "@type": "Offer",
      name: "Custom ERP & CRM Enterprise",
      price: 12000000,
      priceCurrency: "IDR",
    });
  });

  it("builds FAQPage JSON-LD", () => {
    const faq = buildFaqJsonLd([
      {
        question: "Berapa lama pembuatan website?",
        answer: "Rata-rata 7 sampai 14 hari kerja.",
      },
    ]);

    expect(faq).toEqual({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "Berapa lama pembuatan website?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Rata-rata 7 sampai 14 hari kerja.",
          },
        },
      ],
    });
  });

  it("builds Article JSON-LD", () => {
    const article = buildArticleJsonLd({
      title: "Tips Memilih Software House untuk UMKM",
      description: "Panduan praktis digitalisasi bisnis.",
      url: "https://jurukode.id/blog/tips-software-house",
      publishedAt: "2026-11-26",
      authorName: "Tim JuruKode",
      publisherName: "JuruKode",
    });

    expect(article).toMatchObject({
      "@context": "https://schema.org",
      "@type": "Article",
      headline: "Tips Memilih Software House untuk UMKM",
      description: "Panduan praktis digitalisasi bisnis.",
      url: "https://jurukode.id/blog/tips-software-house",
      datePublished: "2026-11-26",
      author: {
        name: "Tim JuruKode",
      },
      publisher: {
        "@type": "Organization",
        name: "JuruKode",
      },
    });
  });

  it("builds BreadcrumbList JSON-LD", () => {
    const breadcrumb = buildBreadcrumbJsonLd([
      { name: "Beranda", url: "https://jurukode.id/" },
      { name: "Harga", url: "https://jurukode.id/harga" },
    ]);

    expect(breadcrumb).toEqual({
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Beranda",
          item: "https://jurukode.id/",
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Harga",
          item: "https://jurukode.id/harga",
        },
      ],
    });
  });
});

describe("buildSitemapEntries", () => {
  it("normalizes siteUrl and route paths into MetadataRoute.Sitemap entries", () => {
    const entries = buildSitemapEntries("https://jurukode.id///", [
      {
        path: "/",
        lastModified: "2026-11-26",
        changeFrequency: "weekly",
        priority: 1,
      },
      {
        path: "harga",
        changeFrequency: "monthly",
        priority: 0.9,
      },
      {
        path: "//jasa-pembuatan-website/",
      },
    ]);

    expect(entries).toEqual([
      {
        url: "https://jurukode.id/",
        lastModified: "2026-11-26",
        changeFrequency: "weekly",
        priority: 1,
      },
      {
        url: "https://jurukode.id/harga",
        changeFrequency: "monthly",
        priority: 0.9,
      },
      {
        url: "https://jurukode.id/jasa-pembuatan-website",
      },
    ]);
  });
});
