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
import { toJokiPortfolioDetailContent } from "@/data/portfolio";
import { JOKI_SITE_CONFIG, getJokiSiteUrl } from "@/data/site";
import {
  getJokiPortfolioItemBySlug,
  getJokiPortfolios,
  getJokiResolvedSettings,
} from "@/lib/cms";

const siteUrl = getJokiSiteUrl();

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const portfolios = await getJokiPortfolios();
  return portfolios.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getJokiPortfolioItemBySlug(slug);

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
  const [item, settings] = await Promise.all([
    getJokiPortfolioItemBySlug(slug),
    getJokiResolvedSettings(),
  ]);

  if (!item) {
    notFound();
  }

  const detail = toJokiPortfolioDetailContent(item);
  const phoneDigits = settings.phoneDigits;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${settings.siteUrl}/` },
    { name: "Portofolio", url: `${settings.siteUrl}/portfolio` },
    { name: item.title, url: `${settings.siteUrl}/portfolio/${item.slug}` },
  ]);

  const creativeWorkJsonLd = buildCreativeWorkJsonLd({
    name: item.title,
    description: item.description,
    url: `${settings.siteUrl}/portfolio/${item.slug}`,
    creatorName: settings.legalName,
    datePublished: item.publishedAt,
    image: item.image.src.startsWith("http")
      ? item.image.src
      : `${settings.siteUrl}${item.image.src}`,
    keywords: [item.categoryLabel, ...item.stack],
  });

  return (
    <>
      <JsonLdScript data={[breadcrumbJsonLd, creativeWorkJsonLd]} />

      <PortfolioDetailView
        detail={detail}
        brandName={settings.brandName}
        whatsappPhone={phoneDigits}
      />

      <WhatsAppConsultationSplit
        heading="Butuh Bantuan Proyek atau Skripsi Seperti Ini?"
        subtitle="Kirim judul, modul praktikum, atau ketentuan tugas Anda lewat WhatsApp—konsultasi dan estimasi biaya 100% gratis."
        whatsappPhone={phoneDigits}
        brandName={settings.brandName}
        contactItems={settings.contactItems}
        serviceOptions={[...JOKI_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
