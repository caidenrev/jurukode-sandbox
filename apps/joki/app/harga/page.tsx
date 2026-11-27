import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  buildOfferCatalogJsonLd,
  buildPageMetadata,
} from "@jurukode/seo";
import {
  JsonLdScript,
  PricingSection,
  WhatsAppConsultationSplit,
} from "@jurukode/ui";
import { JOKI_PACKAGES, JOKI_PRICING_CATEGORIES } from "@/data/pricing";
import {
  JOKI_SITE_CONFIG,
  getJokiContactItems,
  getJokiSiteUrl,
  getJokiWhatsAppPhone,
} from "@/data/site";

const siteUrl = getJokiSiteUrl();

export const metadata: Metadata = buildPageMetadata({
  siteUrl,
  siteName: JOKI_SITE_CONFIG.brandName,
  title: "Daftar 44 Paket Harga Joki IT, Skripsi, Web, Mobile, IoT & ML",
  description:
    "Cek 44 paket harga transparan JuruKode Joki dalam 11 kategori mulai Rp 10.000 hingga Skripsi Full Rp 3.600.000. Konsultasi gratis via WhatsApp tanpa checkout ribet.",
  path: "/harga",
  keywords: [
    "harga joki tugas it",
    "biaya joki skripsi informatika",
    "tarif joki coding mahasiswa",
    "harga joki website dan ml",
  ],
});

export default function JokiHargaPage() {
  const phoneDigits = getJokiWhatsAppPhone();

  const offerCatalogJsonLd = buildOfferCatalogJsonLd({
    name: "Katalog 44 Paket Harga JuruKode Joki",
    providerName: JOKI_SITE_CONFIG.legalName,
    url: `${siteUrl}/harga`,
    offers: JOKI_PACKAGES.map((pkg) => ({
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
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#4F46E5)] uppercase">
            Harga Transparan Ramah Mahasiswa
          </p>
          <h1 className="mt-3 max-w-[760px] text-[40px] leading-[1.1] font-normal tracking-[-0.03em] text-[#111827] sm:text-[48px]">
            Daftar 44 Paket Harga Joki Tugas IT, Coding &amp; Skripsi
          </h1>
          <p className="mt-4 max-w-[640px] text-[14px] leading-[1.65] text-[#6B7280]">
            Mulai dari Rp 10.000 untuk fix bug cepat hingga pendampingan Skripsi
            Full. Tidak ada payment gateway otomatis di situs ini—pilih paket
            lalu konsultasi gratis terlebih dahulu via WhatsApp.
          </p>
        </div>
      </section>

      <PricingSection
        id="katalog-harga"
        headingTop="44 Paket Lengkap"
        headingMuted="Dalam 10+1 Kategori"
        subtitle="Pilih tab kategori untuk memfilter paket yang sesuai dengan tugas atau skripsi Anda."
        categories={[...JOKI_PRICING_CATEGORIES]}
        packages={JOKI_PACKAGES}
        pageSize={8}
        brandName={JOKI_SITE_CONFIG.brandName}
        whatsappPhone={phoneDigits}
      />

      <WhatsAppConsultationSplit
        heading="Bingung Pilih Paket yang Paling Hemat?"
        subtitle="Kirimkan soal tugas, modul praktikum, atau judul skripsi Anda via WhatsApp agar kami bantu pilihkan paket terbaik."
        whatsappPhone={phoneDigits}
        brandName={JOKI_SITE_CONFIG.brandName}
        contactItems={getJokiContactItems()}
        serviceOptions={[...JOKI_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
