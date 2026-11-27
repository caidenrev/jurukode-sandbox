import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, Calendar, Clock, User } from "lucide-react";
import { getAllBlogPosts, getBlogPostBySlug } from "@jurukode/content";
import {
  buildArticleJsonLd,
  buildBreadcrumbJsonLd,
  buildPageMetadata,
} from "@jurukode/seo";
import { JsonLdScript, WhatsAppConsultationSplit } from "@jurukode/ui";
import {
  JOKI_SITE_CONFIG,
  getJokiContactItems,
  getJokiSiteUrl,
  getJokiWhatsAppPhone,
} from "@/data/site";
import { getJokiBlogDir } from "@/lib/blog";

const siteUrl = getJokiSiteUrl();

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const posts = await getAllBlogPosts(getJokiBlogDir());
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(getJokiBlogDir(), slug);
  if (!post) {
    return buildPageMetadata({
      siteUrl,
      siteName: JOKI_SITE_CONFIG.brandName,
      title: "Artikel Tidak Ditemukan",
      description: JOKI_SITE_CONFIG.description,
      path: `/blog/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    siteUrl,
    siteName: JOKI_SITE_CONFIG.brandName,
    title: post.title,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
  });
}

export default async function JokiBlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(getJokiBlogDir(), slug);

  if (!post) {
    notFound();
  }

  const phoneDigits = getJokiWhatsAppPhone();

  const articleJsonLd = buildArticleJsonLd({
    title: post.title,
    description: post.description,
    url: `${siteUrl}/blog/${post.slug}`,
    publishedAt: post.publishedAt,
    authorName: post.author || JOKI_SITE_CONFIG.legalName,
    publisherName: JOKI_SITE_CONFIG.legalName,
  });

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${siteUrl}/` },
    { name: "Blog", url: `${siteUrl}/blog` },
    { name: post.title, url: `${siteUrl}/blog/${post.slug}` },
  ]);

  return (
    <>
      <JsonLdScript data={[articleJsonLd, breadcrumbJsonLd]} />

      <article className="w-full bg-white py-16">
        <div className="mx-auto max-w-[780px] px-6">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#6B7280] hover:text-[var(--brand-accent,#4F46E5)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Kembali ke Daftar Artikel</span>
          </Link>

          <div className="mt-6">
            <span className="inline-block rounded-full bg-[#EEF2FF] px-3 py-1 text-[10px] font-semibold tracking-[0.05em] text-[var(--brand-accent,#4F46E5)] uppercase">
              {post.category}
            </span>

            <h1 className="mt-4 text-[34px] leading-[1.18] font-medium tracking-[-0.025em] text-[#111827] sm:text-[42px]">
              {post.title}
            </h1>

            <p className="mt-4 text-[15px] leading-[1.65] text-[#6B7280]">
              {post.description}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-5 border-y border-[#ECEEF2] py-3.5 text-[12px] text-[#6B7280]">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{post.author || JOKI_SITE_CONFIG.legalName}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{post.publishedAt}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{post.readingTime}</span>
              </span>
            </div>
          </div>

          <div className="mt-10 space-y-5 text-[15px] leading-[1.8] text-[#374151] [&_h2]:mt-8 [&_h2]:text-[22px] [&_h2]:font-semibold [&_h2]:text-[#111827] [&_li]:ml-5 [&_li]:list-disc [&_ol>li]:list-decimal [&_strong]:font-semibold [&_strong]:text-[#111827] [&_ul]:space-y-2 [&_ol]:space-y-2">
            <MDXRemote source={post.content} />
          </div>
        </div>
      </article>

      <WhatsAppConsultationSplit
        heading="Butuh Pendampingan Proyek atau Skripsi IT?"
        subtitle="Diskusikan topik atau kendala coding Anda secara gratis bersama tim JuruKode Joki melalui WhatsApp."
        whatsappPhone={phoneDigits}
        brandName={JOKI_SITE_CONFIG.brandName}
        contactItems={getJokiContactItems()}
        serviceOptions={[...JOKI_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
