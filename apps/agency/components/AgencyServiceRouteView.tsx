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
import { AGENCY_SERVICES, type AgencyServiceKey } from "@/data/services";
import { AGENCY_SITE_CONFIG, getAgencySiteUrl } from "@/data/site";
import { AGENCY_TESTIMONIALS_SUMMARY } from "@/data/testimonials";
import {
  getAgencyPricingPackagesByCategories,
  getAgencyResolvedSettings,
  getAgencyServiceByKey,
  getAgencyTestimonials,
} from "@/lib/cms";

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

export async function generateAgencyServiceMetadata(
  key: AgencyServiceKey,
): Promise<Metadata> {
  const [service, settings] = await Promise.all([
    getAgencyServiceByKey(key),
    getAgencyResolvedSettings(),
  ]);

  return buildPageMetadata({
    siteUrl: settings.siteUrl,
    siteName: settings.brandName,
    title: service.seoTitle,
    description: service.seoDescription,
    path: service.slug,
    keywords: service.keywords,
  });
}

export async function AgencyServiceRouteView({
  serviceKey,
}: {
  serviceKey: AgencyServiceKey;
}) {
  const [service, settings, testimonials] = await Promise.all([
    getAgencyServiceByKey(serviceKey),
    getAgencyResolvedSettings(),
    getAgencyTestimonials(),
  ]);
  const siteUrl = settings.siteUrl;
  const phoneDigits = settings.phoneDigits;
  const waCta = settings.getWaCta(
    `Halo ${settings.brandName}, saya ingin konsultasi gratis mengenai layanan "${service.name}".`,
  );

  const packages = await getAgencyPricingPackagesByCategories(
    service.pricingCategories,
  );

  const serviceJsonLd = buildServiceJsonLd({
    name: service.name,
    description: service.seoDescription,
    providerName: settings.legalName,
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
          brandName: settings.brandName,
          whatsappPhone: phoneDigits,
        }}
        testimonials={{
          headingTop: "Kata Klien Bisnis",
          headingMuted: "Tentang Hasil Kerja Kami",
          subtitle:
            "Umpan balik nyata dari tim manajemen dan operasional perusahaan.",
          summary: AGENCY_TESTIMONIALS_SUMMARY,
          items: testimonials,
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
          brandName: settings.brandName,
          contactItems: settings.contactItems,
          serviceOptions: [...AGENCY_SITE_CONFIG.serviceOptionsForConsultation],
        }}
      />
    </>
  );
}
