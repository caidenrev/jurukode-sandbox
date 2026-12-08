import type { Metadata } from "next";
import { buildOfferCatalogJsonLd, buildPageMetadata, buildBreadcrumbJsonLd } from "@jurukode/seo";
import {
  JsonLdScript,
  PricingSection,
  WhatsAppConsultationSplit,
} from "@jurukode/ui";
import { AGENCY_SITE_CONFIG, getAgencySiteUrl } from "@/data/site";
import { getAgencyPricingData, getAgencyResolvedSettings } from "@/lib/cms";

const siteUrl = getAgencySiteUrl();

export const metadata: Metadata = buildPageMetadata({
  siteUrl,
  siteName: AGENCY_SITE_CONFIG.brandName,
  title: "Daftar Harga Jasa Website Mulai Rp 200rb, Landing Page, ERP & AI",
  description:
    "Upscale bisnis mulai Rp 200.000! Lihat 20 paket harga transparan JuruKode Technology: Starter Landing Page tanpa hosting/domain, Company Profile, ERP, Aplikasi Mobile & AI.",
  path: "/harga",
  keywords: [
    "harga jasa pembuatan website",
    "harga website 200rb",
    "jasa pembuatan website murah",
    "harga landing page umkm",
    "biaya pembuatan sistem erp",
    "harga jasa aplikasi mobile",
    "paket software house indonesia",
  ],
});

export default async function HargaPage() {
  const [settings, { categories, packages }] = await Promise.all([
    getAgencyResolvedSettings(),
    getAgencyPricingData(),
  ]);
  const phoneDigits = settings.phoneDigits;

  const offerCatalogJsonLd = buildOfferCatalogJsonLd({
    name: "Katalog Layanan & Harga JuruKode Technology",
    providerName: settings.legalName,
    url: `${settings.siteUrl}/harga`,
    offers: packages.map((pkg) => ({
      name: pkg.name,
      price: pkg.price,
      category: pkg.category,
    })),
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${settings.siteUrl}/` },
    { name: "Harga", url: `${settings.siteUrl}/harga` },
  ]);

  return (
    <>
      <JsonLdScript data={[offerCatalogJsonLd, breadcrumbJsonLd]} />

      <section className="w-full border-b border-[#ECEEF2] bg-[#F3F4F6] py-16">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase">
            Upscale Bisnis Mulai Rp 200 Ribu
          </p>
          <h1 className="mt-3 max-w-[760px] text-[40px] leading-[1.1] font-normal tracking-[-0.03em] text-[#111827] sm:text-[48px]">
            Daftar Paket &amp; Estimasi Harga Pengembangan Sistem Bisnis
          </h1>
          <p className="mt-4 max-w-[620px] text-[14px] leading-[1.65] text-[#6B7280]">
            Tersedia mulai Starter Landing Page Rp 200.000 (tanpa domain &amp;
            hosting) hingga Company Profile, ERP, dan aplikasi enterprise custom.
            Semua dapat disesuaikan dengan skala bisnis Anda via WhatsApp.
          </p>
        </div>
      </section>

      <PricingSection
        id="katalog-harga"
        headingTop={`${packages.length} Paket Layanan`}
        headingMuted={`Dalam ${categories.length} Kategori`}
        subtitle="Gunakan tab kategori untuk memfilter paket. Semua domain & akun cloud didaftarkan atas nama klien tanpa biaya perpanjangan tersembunyi."
        categories={categories}
        packages={packages}
        pageSize={8}
        brandName={settings.brandName}
        whatsappPhone={phoneDigits}
      />

      <WhatsAppConsultationSplit
        heading="Butuh Penawaran Custom atau Gabungan Modul?"
        subtitle="Kirimkan ringkasan kebutuhan proyek Anda agar tim kami menyusun proposal ruang lingkup dan estimasi biaya yang tepat."
        whatsappPhone={phoneDigits}
        brandName={settings.brandName}
        contactItems={settings.contactItems}
        serviceOptions={[...AGENCY_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
