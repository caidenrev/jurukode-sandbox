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
import { toAgencyPortfolioDetailContent } from "@/data/portfolio";
import { AGENCY_SITE_CONFIG, getAgencySiteUrl } from "@/data/site";
import {
  getAgencyPortfolioItemBySlug,
  getAgencyPortfolios,
  getAgencyResolvedSettings,
} from "@/lib/cms";

const siteUrl = getAgencySiteUrl();

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const portfolios = await getAgencyPortfolios();
  return portfolios.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = await getAgencyPortfolioItemBySlug(slug);

  if (!item) {
    return buildPageMetadata({
      siteUrl,
      siteName: AGENCY_SITE_CONFIG.brandName,
      title: "Portofolio Tidak Ditemukan",
      description: AGENCY_SITE_CONFIG.description,
      path: `/portfolio/${slug}`,
      noIndex: true,
    });
  }

  return buildPageMetadata({
    siteUrl,
    siteName: AGENCY_SITE_CONFIG.brandName,
    title: `${item.title} — Studi Kasus ${item.clientName}`,
    description: item.description,
    path: `/portfolio/${item.slug}`,
    keywords: [
      item.categoryLabel.toLowerCase(),
      ...item.stack.map((tech) => tech.toLowerCase()),
      "studi kasus jurukode",
    ],
  });
}

export default async function AgencyPortfolioDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [item, settings] = await Promise.all([
    getAgencyPortfolioItemBySlug(slug),
    getAgencyResolvedSettings(),
  ]);

  if (!item) {
    notFound();
  }

  const detail = toAgencyPortfolioDetailContent(item);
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
        heading="Ingin Membangun Sistem Serupa untuk Bisnis Anda?"
        subtitle="Diskusikan kebutuhan proyek, timeline, dan estimasi arsitektur bersama tim engineer JuruKode via WhatsApp."
        whatsappPhone={phoneDigits}
        brandName={settings.brandName}
        contactItems={settings.contactItems}
        serviceOptions={[...AGENCY_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
