import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@jurukode/seo";
import {
  JsonLdScript,
  TestimonialGrid,
  WhatsAppConsultationSplit,
} from "@jurukode/ui";
import { JOKI_SITE_CONFIG, getJokiSiteUrl } from "@/data/site";
import { JOKI_TESTIMONIALS_SUMMARY } from "@/data/testimonials";
import { getJokiResolvedSettings, getJokiTestimonials } from "@/lib/cms";

const siteUrl = getJokiSiteUrl();

export const metadata: Metadata = buildPageMetadata({
  siteUrl,
  siteName: JOKI_SITE_CONFIG.brandName,
  title: "Testimoni Mahasiswa Pengguna Layanan JuruKode Joki",
  description:
    "Ulasan jujur mahasiswa Teknik Informatika, Sistem Informasi, dan Ilmu Komputer yang terbantu menyelesaikan tugas coding, ML, IoT, dan skripsi IT di JuruKode Joki.",
  path: "/testimonials",
});

export default async function JokiTestimonialsPage() {
  const [settings, testimonials] = await Promise.all([
    getJokiResolvedSettings(),
    getJokiTestimonials(),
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
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#4F46E5)] uppercase">
            Kepercayaan Mahasiswa Indonesia
          </p>
          <h1 className="mt-3 max-w-[740px] text-[40px] leading-[1.1] font-normal tracking-[-0.03em] text-[#111827] sm:text-[48px]">
            Pengalaman Mahasiswa Bersama JuruKode Joki
          </h1>
          <p className="mt-4 max-w-[600px] text-[14px] leading-[1.65] text-[#6B7280]">
            Prioritas kami bukan hanya kode berjalan tanpa error, tetapi juga
            memastikan Anda paham alurnya saat presentasi atau sidang.
          </p>
        </div>
      </section>

      <TestimonialGrid
        headingTop="Rating & Ulasan"
        headingMuted="Mahasiswa Terbantu"
        subtitle="Rangkuman feedback dari tugas praktikum, tugas besar, hingga sidang skripsi IT."
        summary={JOKI_TESTIMONIALS_SUMMARY}
        items={testimonials}
      />

      <WhatsAppConsultationSplit
        heading="Punya Deadline Tugas atau Jadwal Bimbingan?"
        subtitle="Diskusikan kebutuhan Anda secara gratis lewat WhatsApp agar pengerjaan langsung dijadwalkan."
        whatsappPhone={phoneDigits}
        brandName={settings.brandName}
        contactItems={settings.contactItems}
        serviceOptions={[...JOKI_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
