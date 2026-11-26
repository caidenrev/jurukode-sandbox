import type { Metadata } from "next";
import { buildOfferCatalogJsonLd, buildPageMetadata, buildBreadcrumbJsonLd } from "@jurukode/seo";
import {
  JsonLdScript,
  PricingSection,
  WhatsAppConsultationSplit,
} from "@jurukode/ui";
import { AGENCY_PACKAGES, AGENCY_PRICING_CATEGORIES } from "@/data/pricing";
import {
  AGENCY_SITE_CONFIG,
  getAgencyContactItems,
  getAgencySiteUrl,
  getAgencyWhatsAppPhone,
} from "@/data/site";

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

export default function HargaPage() {
  const phoneDigits = getAgencyWhatsAppPhone();

  const offerCatalogJsonLd = buildOfferCatalogJsonLd({
    name: "Katalog Layanan & Harga JuruKode Technology",
    providerName: AGENCY_SITE_CONFIG.legalName,
    url: `${siteUrl}/harga`,
    offers: AGENCY_PACKAGES.map((pkg) => ({
      name: pkg.name,
      price: pkg.price,
      category: pkg.category,
    })),
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${siteUrl}/` },
    { name: "Harga", url: `${siteUrl}/harga` },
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
        headingTop="17 Paket Layanan"
        headingMuted="Dalam 7 Kategori"
        subtitle="Gunakan tab kategori untuk memfilter paket yang sesuai dengan kebutuhan bisnis Anda."
        categories={[...AGENCY_PRICING_CATEGORIES]}
        packages={AGENCY_PACKAGES}
        pageSize={8}
        brandName={AGENCY_SITE_CONFIG.brandName}
        whatsappPhone={phoneDigits}
      />

      <WhatsAppConsultationSplit
        heading="Butuh Penawaran Custom atau Gabungan Modul?"
        subtitle="Kirimkan ringkasan kebutuhan proyek Anda agar tim kami menyusun proposal ruang lingkup dan estimasi biaya yang tepat."
        whatsappPhone={phoneDigits}
        brandName={AGENCY_SITE_CONFIG.brandName}
        contactItems={getAgencyContactItems()}
        serviceOptions={[...AGENCY_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
