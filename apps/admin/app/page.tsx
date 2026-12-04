import Link from "next/link";
import { AdminShell } from "@/components/AdminShell";
import { OverviewActions } from "@/components/OverviewActions";
import { requireAdminPageSession, resolveSiteKey } from "@/lib/auth";
import { loadDashboardBundle } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function AdminOverviewPage({
  searchParams,
}: {
  searchParams: Promise<{ site?: string }>;
}) {
  await requireAdminPageSession();
  const params = await searchParams;
  const siteKey = resolveSiteKey(params.site);
  const bundle = await loadDashboardBundle(siteKey);

  const statCards = [
    {
      label: "Portofolio Proyek",
      count: bundle.portfolios.length,
      href: `/portfolios?site=${siteKey}`,
      hint: "Kelola gambar, galeri, tag stack & deskripsi",
    },
    {
      label: "Artikel Blog MDX",
      count: bundle.blogPosts.length,
      href: `/blog?site=${siteKey}`,
      hint: "Tulis & sunting konten Markdown/MDX + SEO",
    },
    {
      label: "Paket Harga",
      count: bundle.pricingPackages.length,
      href: `/pricing?site=${siteKey}`,
      hint: "Atur nominal IDR, fitur & badge rekomendasi",
    },
    {
      label: "Halaman Layanan",
      count: bundle.services.length,
      href: `/services?site=${siteKey}`,
      hint: "Edit copy hero, deliverables, metrik & FAQ",
    },
    {
      label: "Testimoni Klien",
      count: bundle.testimonials.length,
      href: `/testimonials?site=${siteKey}`,
      hint: "Kelola ulasan & rating yang tampil di publik",
    },
    {
      label: "Tim & Organisasi",
      count: bundle.teamMembers.length,
      href: `/team?site=${siteKey}`,
      hint: "Atur siapa yang tampil di grid organisasi Tentang, foto & jabatan",
    },
    {
      label: "Pengaturan & WA CTA",
      count: bundle.settings.announcementItems.length,
      href: `/settings?site=${siteKey}`,
      hint: "Nomor WhatsApp, email, tagline & announcement bar",
    },
  ];

  return (
    <AdminShell
      siteKey={siteKey}
      configured={bundle.configured}
      fromDatabase={bundle.fromDatabase}
      userEmail={bundle.userEmail}
      title="Overview Konten & Sinkronisasi"
      subtitle="Pusat kendali pribadi untuk situs publik JuruKode Agency & JuruKode Joki."
    >
      <div className="space-y-8">
        <div className="rounded-[14px] border border-[#ECEEF2] bg-white p-6">
          <h2 className="text-[16px] font-semibold text-[#111827]">
            Kontrol Database &amp; Cache Publik
          </h2>
          <p className="mt-1 text-[13px] text-[#6B7280]">
            Gunakan tombol Seed saat pertama kali menghubungkan database
            Supabase agar seluruh data statis terimpor otomatis. Setiap
            perubahan akan langsung memicu sinkronisasi cache di situs publik.
          </p>
          <div className="mt-5">
            <OverviewActions siteKey={siteKey} configured={bundle.configured} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {statCards.map((card) => (
            <Link
              key={card.label}
              href={card.href}
              className="group rounded-[14px] border border-[#ECEEF2] bg-white p-5 transition-all hover:border-[#145CF2]/40 hover:shadow-xs"
            >
              <div className="flex items-center justify-between">
                <span className="text-[12px] font-medium text-[#6B7280]">
                  {card.label}
                </span>
                <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[11px] font-semibold text-[#145CF2]">
                  {card.count} item
                </span>
              </div>
              <p className="mt-3 text-[13px] leading-[1.55] text-[#374151] group-hover:text-[#111827]">
                {card.hint}
              </p>
            </Link>
          ))}
        </div>

        <div className="rounded-[14px] border border-[#ECEEF2] bg-white p-6 text-[13px] leading-[1.65] text-[#4B5563]">
          <h2 className="text-[15px] font-semibold text-[#111827]">
            Kesiapan Migrasi ke AWS &amp; Isolasi Keamanan
          </h2>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            <li>
              Skema tabel <code className="font-mono">cms_*</code> memakai tipe
              PostgreSQL standar agar siap dipindah langsung ke AWS RDS
              PostgreSQL.
            </li>
            <li>
              Upload media diisolasi lewat adapter{" "}
              <code className="font-mono">MediaStorageAdapter</code> di{" "}
              <code className="font-mono">@jurukode/db</code> sehingga mudah
              diganti ke AWS S3 + CloudFront di masa depan.
            </li>
            <li>
              Tidak ada tautan, tombol login, maupun kredensial studio yang
              diekspos ke aplikasi publik JuruKode Agency maupun JuruKode Joki.
            </li>
          </ul>
        </div>
      </div>
    </AdminShell>
  );
}
