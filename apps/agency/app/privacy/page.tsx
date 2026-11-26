import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@jurukode/seo";
import { JsonLdScript } from "@jurukode/ui";
import {
  AGENCY_SITE_CONFIG,
  getAgencyEmail,
  getAgencySiteUrl,
} from "@/data/site";

const siteUrl = getAgencySiteUrl();

export const metadata: Metadata = buildPageMetadata({
  siteUrl,
  siteName: AGENCY_SITE_CONFIG.brandName,
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi JuruKode Technology terkait pengelolaan data konsultasi klien dan keamanan informasi proyek bisnis.",
  path: "/privacy",
});

export default function PrivacyPage() {
  const email = getAgencyEmail();
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${siteUrl}/` },
    { name: "Kebijakan Privasi", url: `${siteUrl}/privacy` },
  ]);

  return (
    <>
      <JsonLdScript data={breadcrumbJsonLd} />
      <section className="w-full bg-white py-16">
        <div className="mx-auto max-w-[820px] space-y-6 px-6 text-[14px] leading-[1.75] text-[#374151]">
          <h1 className="text-[36px] leading-[1.15] font-normal tracking-[-0.03em] text-[#111827]">
            Kebijakan Privasi JuruKode Technology
          </h1>
          <p>
            JuruKode Technology menghormati privasi setiap calon klien, mitra
            usaha, dan pengunjung situs{" "}
            <strong className="text-[#111827]">jurukode.id</strong>. Dokumen ini
            menjelaskan bagaimana informasi yang Anda kirimkan saat konsultasi
            dikelola dan dilindungi.
          </p>
          <h2 className="pt-2 text-[20px] font-medium text-[#111827]">
            1. Data yang Dikumpulkan
          </h2>
          <p>
            Kami tidak melakukan transaksi pembayaran langsung di situs web ini.
            Data yang Anda sampaikan melalui tautan konsultasi WhatsApp maupun
            formulir pembaruan email hanya mencakup nama, kontak bisnis, dan
            ringkasan kebutuhan sistem.
          </p>
          <h2 className="pt-2 text-[20px] font-medium text-[#111827]">
            2. Kerahasiaan Dokumen &amp; Kode Klien
          </h2>
          <p>
            Seluruh dokumen SOP, akses API, kredensial server, dan materi bisnis
            klien dijaga kerahasiaannya dan hanya digunakan oleh tim engineer
            yang menangani proyek terkait. Kami bersedia menandatangani
            Perjanjian Kerahasiaan (NDA) sesuai permintaan perusahaan.
          </p>
          <h2 className="pt-2 text-[20px] font-medium text-[#111827]">
            3. Kontak Pertanyaan Privasi
          </h2>
          <p>
            Apabila Anda ingin memperbarui atau menghapus data kontak yang
            pernah dikirimkan, silakan hubungi kami melalui email{" "}
            <a
              href={`mailto:${email}`}
              className="font-medium text-[var(--brand-accent,#145CF2)] underline"
            >
              {email}
            </a>
            .
          </p>
        </div>
      </section>
    </>
  );
}
