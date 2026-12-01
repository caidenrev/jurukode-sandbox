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
  title: "Daftar Harga Jasa Website, ERP, Aplikasi Mobile & AI",
  description:
    "Lihat 17 paket harga transparan JuruKode Technology di 7 kategori layanan B2B mulai Rp 1.000.000 hingga sistem enterprise custom. Konsultasi gratis via WhatsApp.",
  path: "/harga",
  keywords: [
    "harga jasa pembuatan website",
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
            Transparansi Investasi Digital
          </p>
          <h1 className="mt-3 max-w-[760px] text-[40px] leading-[1.1] font-normal tracking-[-0.03em] text-[#111827] sm:text-[48px]">
            Daftar Paket &amp; Estimasi Harga Pengembangan Sistem Bisnis
          </h1>
          <p className="mt-4 max-w-[620px] text-[14px] leading-[1.65] text-[#6B7280]">
            Semua paket dapat disesuaikan dengan SOP dan skala perusahaan Anda.
            Tidak ada checkout otomatis di website ini—klik tombol konsultasi
            untuk berdiskusi gratis bersama tim engineer kami via WhatsApp.
          </p>
        </div>
      </section>

      <PricingSection
        id="katalog-harga"
        headingTop={`${packages.length} Paket Layanan`}
        headingMuted={`Dalam ${categories.length} Kategori`}
        subtitle="Gunakan tab kategori untuk memfilter paket yang sesuai dengan kebutuhan bisnis Anda."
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
