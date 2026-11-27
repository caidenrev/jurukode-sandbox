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
  AGENCY_PORTFOLIO,
  getAgencyPortfolioBySlug,
  toAgencyPortfolioDetailContent,
} from "@/data/portfolio";
import {
  AGENCY_SITE_CONFIG,
  getAgencyContactItems,
  getAgencySiteUrl,
  getAgencyWhatsAppPhone,
} from "@/data/site";

const siteUrl = getAgencySiteUrl();

export function generateStaticParams(): Array<{ slug: string }> {
  return AGENCY_PORTFOLIO.map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getAgencyPortfolioBySlug(slug);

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
  const item = getAgencyPortfolioBySlug(slug);

  if (!item) {
    notFound();
  }

  const detail = toAgencyPortfolioDetailContent(item);
  const phoneDigits = getAgencyWhatsAppPhone();

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${siteUrl}/` },
    { name: "Portofolio", url: `${siteUrl}/portfolio` },
    { name: item.title, url: `${siteUrl}/portfolio/${item.slug}` },
  ]);

  const creativeWorkJsonLd = buildCreativeWorkJsonLd({
    name: item.title,
    description: item.description,
    url: `${siteUrl}/portfolio/${item.slug}`,
    creatorName: AGENCY_SITE_CONFIG.legalName,
    datePublished: item.publishedAt,
    image: `${siteUrl}${item.image.src}`,
    keywords: [item.categoryLabel, ...item.stack],
  });

  return (
    <>
      <JsonLdScript data={[breadcrumbJsonLd, creativeWorkJsonLd]} />

      <PortfolioDetailView
        detail={detail}
        brandName={AGENCY_SITE_CONFIG.brandName}
        whatsappPhone={phoneDigits}
      />

      <WhatsAppConsultationSplit
        heading="Ingin Membangun Sistem Serupa untuk Bisnis Anda?"
        subtitle="Diskusikan kebutuhan proyek, timeline, dan estimasi arsitektur bersama tim engineer JuruKode via WhatsApp."
        whatsappPhone={phoneDigits}
        brandName={AGENCY_SITE_CONFIG.brandName}
        contactItems={getAgencyContactItems()}
        serviceOptions={[...AGENCY_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
