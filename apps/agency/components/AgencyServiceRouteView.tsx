import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@jurukode/seo";
import { JsonLdScript, ServicePageTemplate } from "@jurukode/ui";
import { ServiceInteractiveDemos } from "@/components/ServiceInteractiveDemos";
import {
  ServiceShowcaseVisuals,
  type ServiceShowcaseVariant,
} from "@/components/ServiceShowcaseVisuals";

const HERO_SHOWCASE_VARIANT: Record<AgencyServiceKey, ServiceShowcaseVariant> = {
  website: "website",
  erp: "erp",
  mobile: "mobile",
  ai: "ai",
  uiux: "uiux",
  payment: "api",
};
import { getPackagesByCategories } from "@/data/pricing";
import { AGENCY_SERVICES, type AgencyServiceKey } from "@/data/services";
import {
  AGENCY_SITE_CONFIG,
  getAgencyContactItems,
  getAgencySiteUrl,
  getAgencyWhatsAppCta,
  getAgencyWhatsAppPhone,
} from "@/data/site";
import {
  AGENCY_TESTIMONIALS,
  AGENCY_TESTIMONIALS_SUMMARY,
} from "@/data/testimonials";

export function buildAgencyServiceMetadata(key: AgencyServiceKey): Metadata {
  const service = AGENCY_SERVICES[key];
  const siteUrl = getAgencySiteUrl();

  return buildPageMetadata({
    siteUrl,
    siteName: AGENCY_SITE_CONFIG.brandName,
    title: service.seoTitle,
    description: service.seoDescription,
    path: service.slug,
    keywords: service.keywords,
  });
}

export function AgencyServiceRouteView({
  serviceKey,
}: {
  serviceKey: AgencyServiceKey;
}) {
  const service = AGENCY_SERVICES[serviceKey];
  const siteUrl = getAgencySiteUrl();
  const phoneDigits = getAgencyWhatsAppPhone();
  const waCta = getAgencyWhatsAppCta(
    `Halo JuruKode, saya ingin konsultasi gratis mengenai layanan "${service.name}".`,
  );

  const packages = getPackagesByCategories(service.pricingCategories);

  const serviceJsonLd = buildServiceJsonLd({
    name: service.name,
    description: service.seoDescription,
    providerName: AGENCY_SITE_CONFIG.legalName,
    providerUrl: siteUrl,
    url: `${siteUrl}${service.slug}`,
    minPrice: service.minPrice,
    maxPrice: service.maxPrice,
  });

  const faqJsonLd = buildFaqJsonLd(service.faqs);

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${siteUrl}/` },
    { name: service.name, url: `${siteUrl}${service.slug}` },
  ]);

  return (
    <>
      <JsonLdScript data={[serviceJsonLd, faqJsonLd, breadcrumbJsonLd]} />

      <ServicePageTemplate
        hero={{
          title: (
            <>
              {service.heroTitleTop}{" "}
              <span className="text-[var(--brand-accent,#145CF2)]">
                {service.heroTitleHighlight}
              </span>
            </>
          ),
          subtitle: service.heroSubtitle,
          primaryCta: {
            label: "Konsultasi Gratis via WA",
            href: waCta,
          },
          secondaryCta: {
            label: "Lihat Paket Harga",
            href: "#harga",
          },
          ratingProof: {
            avatars: [
              { src: "/images/avatar-1.svg", alt: "Klien JuruKode" },
              { src: "/images/avatar-2.svg", alt: "Mitra Bisnis JuruKode" },
            ],
            stars: 5,
            ratingText: "4.9 / 5 • Garansi & source code penuh milik klien",
          },
          heroImage: service.heroImage,
          visual: (
            <div
              className={`flex h-full w-full items-center justify-center px-6 py-10 lg:px-8 lg:py-12 ${
                serviceKey === "mobile"
                  ? "bg-gradient-to-br from-[#145CF2] to-[#0B42B8]"
                  : "bg-[#F3F4F6]"
              }`}
            >
              <div className="w-full max-w-[640px]">
                <ServiceShowcaseVisuals
                  variant={HERO_SHOWCASE_VARIANT[serviceKey]}
                  size={serviceKey === "mobile" ? "hero" : "compact"}
                />
              </div>
            </div>
          ),
        }}
        metrics={service.metrics}
        demoSlot={<ServiceInteractiveDemos variant={service.demoVariant} />}
        deliverables={service.deliverables}
        problemSolutions={service.problemSolutions}
        pricing={{
          id: "harga",
          headingTop: "Pilihan Paket",
          headingMuted: service.pricingCategories[0] ?? "Layanan Terkait",
          subtitle:
            "Setiap paket dapat disesuaikan dengan skala dan kompleksitas integrasi perusahaan Anda.",
          categories: service.pricingCategories,
          packages,
          initialCategory: service.pricingCategories[0],
          brandName: AGENCY_SITE_CONFIG.brandName,
          whatsappPhone: phoneDigits,
        }}
        testimonials={{
          headingTop: "Kata Klien Bisnis",
          headingMuted: "Tentang Hasil Kerja Kami",
          subtitle:
            "Umpan balik nyata dari tim manajemen dan operasional perusahaan.",
          summary: AGENCY_TESTIMONIALS_SUMMARY,
          items: AGENCY_TESTIMONIALS,
        }}
        faqs={{
          headingTop: "Pertanyaan Teknis",
          headingMuted: "& Alur Pengerjaan",
          subtitle: `Informasi penting sebelum memulai proyek ${service.name.toLowerCase()}.`,
          items: service.faqs,
        }}
        consultation={{
          heading: `Konsultasikan ${service.name}`,
          subtitle:
            "Kirimkan gambaran kebutuhan bisnis Anda dan tim engineer kami akan membalas dengan estimasi solusi via WhatsApp.",
          whatsappPhone: phoneDigits,
          brandName: AGENCY_SITE_CONFIG.brandName,
          contactItems: getAgencyContactItems(),
          serviceOptions: [...AGENCY_SITE_CONFIG.serviceOptionsForConsultation],
        }}
      />
    </>
  );
}
