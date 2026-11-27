import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@jurukode/seo";
import { JsonLdScript } from "@jurukode/ui";
import { JOKI_SITE_CONFIG, getJokiSiteUrl } from "@/data/site";

const siteUrl = getJokiSiteUrl();

export const metadata: Metadata = buildPageMetadata({
  siteUrl,
  siteName: JOKI_SITE_CONFIG.brandName,
  title: "Syarat & Ketentuan Layanan",
  description:
    "Syarat dan ketentuan pengerjaan tugas coding, web, aplikasi mobile, IoT, Machine Learning, dan pendampingan skripsi di JuruKode Joki.",
  path: "/terms",
});

export default function JokiTermsPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${siteUrl}/` },
    { name: "Syarat & Ketentuan", url: `${siteUrl}/terms` },
  ]);

  return (
    <>
      <JsonLdScript data={breadcrumbJsonLd} />
      <section className="w-full bg-white py-16">
        <div className="mx-auto max-w-[820px] space-y-6 px-6 text-[14px] leading-[1.75] text-[#374151]">
          <h1 className="text-[36px] leading-[1.15] font-normal tracking-[-0.03em] text-[#111827]">
            Syarat &amp; Ketentuan Layanan
          </h1>
          <p>
            Ketentuan berikut berlaku untuk seluruh layanan pengerjaan tugas IT,
            pembuatan program, desain UI/UX, diagram sistem, dan pendampingan
            skripsi di <strong className="text-[#111827]">JuruKode Joki</strong>.
          </p>
          <h2 className="pt-2 text-[20px] font-medium text-[#111827]">
            1. Konsultasi Brief &amp; Estimasi Harga
          </h2>
          <p>
            Daftar harga yang tertera pada halaman harga bersifat{" "}
            <strong className="text-[#111827]">&ldquo;Mulai dari&rdquo;</strong>.
            Tarif final dan tenggat waktu disepakati secara transparan bersama
            admin via WhatsApp setelah meninjau detail soal, modul, atau proposal
            Anda.
          </p>
          <h2 className="pt-2 text-[20px] font-medium text-[#111827]">
            2. Kebijakan Revisi &amp; Pendampingan
          </h2>
          <p>
            Revisi berlaku untuk penyesuaian bug, perbaikan tampilan, atau
            catatan pembimbing yang masih berada dalam ruang lingkup fitur yang
            disepakati di awal. Penambahan modul baru di luar kesepakatan akan
            diinformasikan sebagai penyesuaian terpisah.
          </p>
          <h2 className="pt-2 text-[20px] font-medium text-[#111827]">
            3. Tanggung Jawab Penggunaan &amp; Pemahaman
          </h2>
          <p>
            Kami menyediakan komentar kode, panduan instalasi, dan sesi
            penjelasan agar pengguna memahami cara kerja program saat
            presentasi, responsi, atau sidang.
          </p>
        </div>
      </section>
    </>
  );
}
