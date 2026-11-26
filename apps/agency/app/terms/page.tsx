import type { Metadata } from "next";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@jurukode/seo";
import { JsonLdScript } from "@jurukode/ui";
import { AGENCY_SITE_CONFIG, getAgencySiteUrl } from "@/data/site";

const siteUrl = getAgencySiteUrl();

export const metadata: Metadata = buildPageMetadata({
  siteUrl,
  siteName: AGENCY_SITE_CONFIG.brandName,
  title: "Syarat & Ketentuan Layanan",
  description:
    "Syarat dan ketentuan kerja sama pengembangan software B2B di JuruKode Technology mencakup ruang lingkup, pembayaran bertahap, revisi, dan garansi.",
  path: "/terms",
});

export default function TermsPage() {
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
            Ketentuan berikut mengatur kerja sama pengembangan website, sistem
            informasi, aplikasi mobile, desain UI/UX, integrasi API, serta
            pemeliharaan bersama{" "}
            <strong className="text-[#111827]">JuruKode Technology</strong>.
          </p>
          <h2 className="pt-2 text-[20px] font-medium text-[#111827]">
            1. Kesepakatan Ruang Lingkup (Scope of Work)
          </h2>
          <p>
            Setiap proyek diawali dengan konsultasi gratis melalui WhatsApp
            untuk menyepakati fitur, estimasi jadwal, dan rincian biaya. Harga
            paket yang tercantum pada halaman harga merupakan estimasi awal
            (&ldquo;Mulai dari&rdquo;) dan dapat disesuaikan dengan kebutuhan
            integrasi spesifik.
          </p>
          <h2 className="pt-2 text-[20px] font-medium text-[#111827]">
            2. Kepemilikan Source Code &amp; Hak Cipta
          </h2>
          <p>
            Setelah pelunasan tahap akhir diselesaikan, hak kepemilikan penuh
            atas source code custom, skema database, serta aset desain yang
            dibuat khusus untuk proyek diserahkan sepenuhnya kepada klien.
          </p>
          <h2 className="pt-2 text-[20px] font-medium text-[#111827]">
            3. Uji Terima (UAT) &amp; Garansi Bug
          </h2>
          <p>
            Klien mendapatkan kesempatan pengujian pada lingkungan staging
            sebelum peluncuran produksi serta garansi perbaikan bug fungsional
            sesuai durasi paket yang disepakati tanpa biaya tambahan.
          </p>
        </div>
      </section>
    </>
  );
}
