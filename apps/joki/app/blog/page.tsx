import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { getBlogCategories } from "@jurukode/content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@jurukode/seo";
import { JsonLdScript, WhatsAppConsultationSplit } from "@jurukode/ui";
import { JOKI_SITE_CONFIG, getJokiSiteUrl } from "@/data/site";
import { getJokiBlogPosts, getJokiResolvedSettings } from "@/lib/cms";

const siteUrl = getJokiSiteUrl();

export const metadata: Metadata = buildPageMetadata({
  siteUrl,
  siteName: JOKI_SITE_CONFIG.brandName,
  title: "Blog & Panduan Skripsi IT, Stack Coding, dan Persiapan Sidang",
  description:
    "Kumpulan tips praktis mahasiswa IT seputar memilih tech stack aplikasi skripsi, persiapan demo program agar bebas error, hingga trik debugging cepat.",
  path: "/blog",
  keywords: [
    "blog skripsi it",
    "tips sidang skripsi informatika",
    "memilih stack aplikasi skripsi",
    "panduan coding mahasiswa",
  ],
});

export default async function JokiBlogIndexPage() {
  const [posts, settings] = await Promise.all([
    getJokiBlogPosts(),
    getJokiResolvedSettings(),
  ]);
  const categories = getBlogCategories(posts);
  const phoneDigits = settings.phoneDigits;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${settings.siteUrl}/` },
    { name: "Blog", url: `${settings.siteUrl}/blog` },
  ]);

  return (
    <>
      <JsonLdScript data={breadcrumbJsonLd} />

      <section className="w-full border-b border-[#ECEEF2] bg-[#F3F4F6] py-16">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#4F46E5)] uppercase">
            Panduan Kuliah &amp; Tugas Akhir
          </p>
          <h1 className="mt-3 max-w-[740px] text-[40px] leading-[1.1] font-normal tracking-[-0.03em] text-[#111827] sm:text-[48px]">
            Tips Skripsi IT, Coding &amp; Persiapan Demo Aplikasi
          </h1>
          <p className="mt-4 max-w-[600px] text-[14px] leading-[1.65] text-[#6B7280]">
            Artikel ringkas dan aplikatif untuk membantu mahasiswa Informatika
            dan Sistem Informasi memilih teknologi yang tepat serta sukses saat
            sidang.
          </p>

          {categories.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <span
                  key={cat.name}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#ECEEF2] bg-white px-4 py-1.5 text-[11px] font-medium text-[#374151]"
                >
                  <span>{cat.name}</span>
                  <span className="rounded-full bg-[#F3F4F6] px-2 py-0.5 text-[10px] font-semibold text-[#111827]">
                    {cat.count}
                  </span>
                </span>
              ))}
            </div>
          )}
        </div>
      </section>

      <section className="w-full bg-white py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-6 px-6 md:grid-cols-2 lg:px-10">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="flex flex-col justify-between rounded-[12px] border border-[#ECEEF2] bg-white p-7 transition-shadow hover:shadow-md"
            >
              <div>
                <span className="inline-block rounded-full bg-[#EEF2FF] px-3 py-1 text-[10px] font-semibold tracking-[0.04em] text-[var(--brand-accent,#4F46E5)] uppercase">
                  {post.category}
                </span>

                <h2 className="mt-4 text-[22px] leading-[1.3] font-medium text-[#111827]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-[var(--brand-accent,#4F46E5)]"
                  >
                    {post.title}
                  </Link>
                </h2>

                <p className="mt-3 text-[13px] leading-[1.65] text-[#6B7280]">
                  {post.description}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#ECEEF2] pt-4">
                <div className="flex items-center gap-4 text-[11px] text-[#6B7280]">
                  <span className="inline-flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{post.publishedAt}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{post.readingTime}</span>
                  </span>
                </div>

                <Link
                  href={`/blog/${post.slug}`}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.05em] text-[var(--brand-accent,#4F46E5)] uppercase hover:underline"
                >
                  <span>Baca Artikel</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <WhatsAppConsultationSplit
        heading="Butuh Bantuan Eksekusi Proyek atau Skripsi Anda?"
        subtitle="Konsultasikan topik penelitian atau tugas pemrograman Anda secara gratis via WhatsApp."
        whatsappPhone={phoneDigits}
        brandName={settings.brandName}
        contactItems={settings.contactItems}
        serviceOptions={[...JOKI_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
