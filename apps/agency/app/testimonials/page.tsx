import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@jurukode/seo";
import {
  JsonLdScript,
  TestimonialGrid,
  WhatsAppConsultationSplit,
} from "@jurukode/ui";
import { AGENCY_SITE_CONFIG, getAgencySiteUrl } from "@/data/site";
import { AGENCY_TESTIMONIALS_SUMMARY } from "@/data/testimonials";
import { getAgencyResolvedSettings, getAgencyTestimonials } from "@/lib/cms";

const siteUrl = getAgencySiteUrl();

export const metadata: Metadata = buildPageMetadata({
  siteUrl,
  siteName: AGENCY_SITE_CONFIG.brandName,
  title: "Testimoni Klien Bisnis & Mitra Korporasi JuruKode",
  description:
    "Ulasan nyata pelaku UMKM, agensi, dan manajemen perusahaan setelah bekerja sama dengan JuruKode Technology untuk website, ERP, AI, dan payment gateway.",
  path: "/testimonials",
});

export default async function TestimonialsPage() {
  const [settings, testimonials] = await Promise.all([
    getAgencyResolvedSettings(),
    getAgencyTestimonials(),
  ]);
  const phoneDigits = settings.phoneDigits;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${settings.siteUrl}/` },
    { name: "Testimoni", url: `${settings.siteUrl}/testimonials` },
  ]);

  return (
    <>
      <JsonLdScript data={breadcrumbJsonLd} />

      <section className="w-full border-b border-[#ECEEF2] bg-white py-16">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase">
            Kepercayaan Mitra Usaha
          </p>
          <h1 className="mt-3 max-w-[740px] text-[40px] leading-[1.1] font-normal tracking-[-0.03em] text-[#111827] sm:text-[48px]">
            Pengalaman Klien Bersama Tim Engineering JuruKode
          </h1>
          <p className="mt-4 max-w-[600px] text-[14px] leading-[1.65] text-[#6B7280]">
            Keberhasilan proyek diukur dari seberapa lancar sistem dipakai oleh
            tim Anda setiap hari setelah diluncurkan.
          </p>
        </div>
      </section>

      <TestimonialGrid
        headingTop="Rating & Ulasan"
        headingMuted="Klien Bisnis Terverifikasi"
        subtitle="Rangkuman evaluasi pasca-serah terima proyek pengembangan sistem."
        summary={AGENCY_TESTIMONIALS_SUMMARY}
        items={testimonials}
      />

      <WhatsAppConsultationSplit
        heading="Siap Memulai Proyek Digitalisasi Berikutnya?"
        subtitle="Hubungi kami via WhatsApp untuk sesi konsultasi gratis mengenai ruang lingkup dan estimasi pengerjaan."
        whatsappPhone={phoneDigits}
        brandName={settings.brandName}
        contactItems={settings.contactItems}
        serviceOptions={[...AGENCY_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
