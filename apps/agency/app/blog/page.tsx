import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";
import { getBlogCategories } from "@jurukode/content";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@jurukode/seo";
import { JsonLdScript, WhatsAppConsultationSplit } from "@jurukode/ui";
import { AGENCY_SITE_CONFIG, getAgencySiteUrl } from "@/data/site";
import { getAgencyBlogPosts, getAgencyResolvedSettings } from "@/lib/cms";

const siteUrl = getAgencySiteUrl();

export const metadata: Metadata = buildPageMetadata({
  siteUrl,
  siteName: AGENCY_SITE_CONFIG.brandName,
  title: "Blog & Panduan Digitalisasi Bisnis, ERP, dan API",
  description:
    "Artikel teknis dan panduan strategis seputar pembuatan website B2B, sistem ERP UMKM, integrasi payment gateway QRIS, dan automasi bisnis.",
  path: "/blog",
  keywords: [
    "blog digitalisasi bisnis",
    "panduan erp umkm",
    "integrasi payment gateway",
    "artikel software house",
  ],
});

export default async function BlogIndexPage() {
  const [posts, settings] = await Promise.all([
    getAgencyBlogPosts(),
    getAgencyResolvedSettings(),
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
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase">
            Wawasan &amp; Panduan Praktis
          </p>
          <h1 className="mt-3 max-w-[740px] text-[40px] leading-[1.1] font-normal tracking-[-0.03em] text-[#111827] sm:text-[48px]">
            Insight Arsitektur Digital untuk Pertumbuhan Bisnis
          </h1>
          <p className="mt-4 max-w-[600px] text-[14px] leading-[1.65] text-[#6B7280]">
            Artikel mendalam mengenai strategi pemilihan teknologi web, sistem
            ERP, payment gateway, dan automasi AI untuk tim operasional.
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
                <span className="inline-block rounded-full bg-[#EFF6FF] px-3 py-1 text-[10px] font-semibold tracking-[0.04em] text-[var(--brand-accent,#145CF2)] uppercase">
                  {post.category}
                </span>

                <h2 className="mt-4 text-[22px] leading-[1.3] font-medium text-[#111827]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-[var(--brand-accent,#145CF2)]"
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
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.05em] text-[var(--brand-accent,#145CF2)] uppercase hover:underline"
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
        heading="Ingin Konsultasikan Topik di Atas untuk Bisnis Anda?"
        subtitle="Tim engineer kami siap membantu memetakan solusi yang paling tepat guna dan hemat anggaran."
        whatsappPhone={phoneDigits}
        brandName={settings.brandName}
        contactItems={settings.contactItems}
        serviceOptions={[...AGENCY_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
