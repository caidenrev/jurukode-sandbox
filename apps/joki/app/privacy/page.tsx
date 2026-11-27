import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@jurukode/seo";
import { JsonLdScript } from "@jurukode/ui";
import { JOKI_SITE_CONFIG, getJokiEmail, getJokiSiteUrl } from "@/data/site";

const siteUrl = getJokiSiteUrl();

export const metadata: Metadata = buildPageMetadata({
  siteUrl,
  siteName: JOKI_SITE_CONFIG.brandName,
  title: "Kebijakan Privasi",
  description:
    "Kebijakan privasi JuruKode Joki dalam menjaga kerahasiaan identitas mahasiswa, file tugas, naskah skripsi, dan repositori kode.",
  path: "/privacy",
});

export default function JokiPrivacyPage() {
  const email = getJokiEmail();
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
            Kebijakan Privasi JuruKode Joki
          </h1>
          <p>
            JuruKode Joki berkomitmen menjaga kerahasiaan penuh seluruh
            pengguna layanan di situs{" "}
            <strong className="text-[#111827]">joki.jurukode.id</strong>. Kami
            memahami betapa pentingnya privasi akademik dan keamanan file proyek
            Anda.
          </p>
          <h2 className="pt-2 text-[20px] font-medium text-[#111827]">
            1. Perlindungan Identitas &amp; Dokumen Tugas
          </h2>
          <p>
            Kami tidak mempublikasikan nama mahasiswa, asal kampus, NIM, atau
            judul spesifik tugas akhir Anda di portofolio publik maupun media
            sosial. Seluruh komunikasi konsultasi berlangsung privat melalui
            WhatsApp.
          </p>
          <h2 className="pt-2 text-[20px] font-medium text-[#111827]">
            2. Tanpa Checkout Publik &amp; Penyimpanan Kartu
          </h2>
          <p>
            Situs ini tidak menyediakan keranjang checkout maupun pemrosesan
            kartu kredit/payment gateway otomatis. Anda hanya mengirimkan ringkasan
            kebutuhan tugas langsung ke WhatsApp admin untuk verifikasi estimasi.
          </p>
          <h2 className="pt-2 text-[20px] font-medium text-[#111827]">
            3. Penghapusan File Setelah Serah Terima
          </h2>
          <p>
            Anda dapat meminta penghapusan arsip file tugas atau repositori
            sementara kapan saja setelah serah terima selesai melalui WhatsApp
            atau email{" "}
            <a
              href={`mailto:${email}`}
              className="font-medium text-[var(--brand-accent,#4F46E5)] underline"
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
