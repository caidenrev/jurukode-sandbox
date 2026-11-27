import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  buildBreadcrumbJsonLd,
  buildCreativeWorkJsonLd,
  buildPageMetadata,
} from "@jurukode/seo";
import {
  JsonLdScript,
  PortfolioDetailView,
  WhatsAppConsultationSplit,
} from "@jurukode/ui";
import {
  JOKI_PORTFOLIO,
  getJokiPortfolioBySlug,
  toJokiPortfolioDetailContent,
} from "@/data/portfolio";
import {
  JOKI_SITE_CONFIG,
  getJokiContactItems,
  getJokiSiteUrl,
  getJokiWhatsAppPhone,
} from "@/data/site";

const siteUrl = getJokiSiteUrl();

export function generateStaticParams(): Array<{ slug: string }> {
  return JOKI_PORTFOLIO.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getJokiPortfolioBySlug(slug);

  if (!item) {
    return buildPageMetadata({
      siteUrl,
      siteName: JOKI_SITE_CONFIG.brandName,
      title: "Portofolio Tidak Ditemukan",
      description: JOKI_SITE_CONFIG.description,
      path: `/portfolio/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    siteUrl,
    siteName: JOKI_SITE_CONFIG.brandName,
    title: `${item.title} — Contoh Proyek ${item.campusLevel}`,
    description: item.description,
    path: `/portfolio/${item.slug}`,
    keywords: [
      item.categoryLabel.toLowerCase(),
      ...item.stack.map((tech) => tech.toLowerCase()),
      "contoh proyek jurukode joki",
    ],
  });
}

export default async function JokiPortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getJokiPortfolioBySlug(slug);

  if (!item) {
    notFound();
  }

  const detail = toJokiPortfolioDetailContent(item);
  const phoneDigits = getJokiWhatsAppPhone();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${siteUrl}/` },
    { name: "Portofolio", url: `${siteUrl}/portfolio` },
    { name: item.title, url: `${siteUrl}/portfolio/${item.slug}` },
  ]);

  const creativeWorkJsonLd = buildCreativeWorkJsonLd({
    name: item.title,
    description: item.description,
    url: `${siteUrl}/portfolio/${item.slug}`,
    creatorName: JOKI_SITE_CONFIG.legalName,
    datePublished: item.publishedAt,
    image: `${siteUrl}${item.image.src}`,
    keywords: [item.categoryLabel, ...item.stack],
  });

  return (
    <>
      <JsonLdScript data={[breadcrumbJsonLd, creativeWorkJsonLd]} />

      <PortfolioDetailView
        detail={detail}
        brandName={JOKI_SITE_CONFIG.brandName}
        whatsappPhone={phoneDigits}
      />

      <WhatsAppConsultationSplit
        heading="Butuh Bantuan Proyek atau Skripsi Seperti Ini?"
        subtitle="Kirim judul, modul praktikum, atau ketentuan tugas Anda lewat WhatsApp—konsultasi dan estimasi biaya 100% gratis."
        whatsappPhone={phoneDigits}
        brandName={JOKI_SITE_CONFIG.brandName}
        contactItems={getJokiContactItems()}
        serviceOptions={[...JOKI_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
