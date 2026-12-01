import type { Metadata } from "next";
import {
  buildBreadcrumbJsonLd,
  buildFaqJsonLd,
  buildPageMetadata,
  buildServiceJsonLd,
} from "@jurukode/seo";
import { JsonLdScript, ServicePageTemplate } from "@jurukode/ui";
import { JOKI_SERVICES, type JokiServiceKey } from "@/data/services";
import { JOKI_SITE_CONFIG, getJokiSiteUrl } from "@/data/site";
import { JOKI_TESTIMONIALS_SUMMARY } from "@/data/testimonials";
import {
  getJokiPricingPackagesByCategories,
  getJokiResolvedSettings,
  getJokiServiceByKey,
  getJokiTestimonials,
} from "@/lib/cms";

export function buildJokiServiceMetadata(key: JokiServiceKey): Metadata {
  const service = JOKI_SERVICES[key];
  const siteUrl = getJokiSiteUrl();

  return buildPageMetadata({
    siteUrl,
    siteName: JOKI_SITE_CONFIG.brandName,
    title: service.seoTitle,
    description: service.seoDescription,
    path: service.slug,
    keywords: service.keywords,
  });
}

export async function generateJokiServiceMetadata(
  key: JokiServiceKey,
): Promise<Metadata> {
  const [service, settings] = await Promise.all([
    getJokiServiceByKey(key),
    getJokiResolvedSettings(),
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

export async function JokiServiceRouteView({
  serviceKey,
}: {
  serviceKey: JokiServiceKey;
}) {
  const [service, settings, testimonials] = await Promise.all([
    getJokiServiceByKey(serviceKey),
    getJokiResolvedSettings(),
    getJokiTestimonials(),
  ]);
  const siteUrl = settings.siteUrl;
  const phoneDigits = settings.phoneDigits;
  const waCta = settings.getWaCta(
    `Halo ${settings.brandName}, saya ingin konsultasi gratis mengenai layanan "${service.name}".`,
  );

  const packages = await getJokiPricingPackagesByCategories(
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
              <span className="text-[var(--brand-accent,#4F46E5)]">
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
              { src: "/images/avatar-1.svg", alt: "Mahasiswa Pengguna JuruKode Joki" },
              { src: "/images/avatar-2.svg", alt: "Pejuang Skripsi JuruKode Joki" },
              { src: "/images/avatar-3.svg", alt: "Peserta Proyek IT JuruKode Joki" },
            ],
            stars: 5,
            ratingText: "4.9 / 5 • Ramah mahasiswa, privasi aman & gratis revisi",
          },
          heroImage: service.heroImage,
        }}
        metrics={service.metrics}
        deliverables={service.deliverables}
        problemSolutions={service.problemSolutions}
        pricing={{
          id: "harga",
          headingTop: "Pilihan Paket",
          headingMuted: service.pricingCategories[0] ?? "Layanan Terkait",
          subtitle:
            "Harga transparan mulai dari paket hemat. Klik tombol konsultasi untuk kirim brief tugas atau judul Anda via WhatsApp.",
          categories: service.pricingCategories,
          packages,
          initialCategory: service.pricingCategories[0],
          brandName: settings.brandName,
          whatsappPhone: phoneDigits,
        }}
        testimonials={{
          headingTop: "Kata Mahasiswa",
          headingMuted: "Tentang Hasil Pengerjaan",
          subtitle:
            "Pengalaman nyata teman-teman kampus setelah terbantu menyelesaikan tugas, proyek, dan skripsi IT.",
          summary: JOKI_TESTIMONIALS_SUMMARY,
          items: testimonials,
        }}
        faqs={{
          headingTop: "Pertanyaan Umum",
          headingMuted: "& Alur Pengerjaan",
          subtitle: `Info lengkap seputar proses pesan dan revisi untuk layanan ${service.name.toLowerCase()}.`,
          items: service.faqs,
        }}
        consultation={{
          heading: `Konsultasikan ${service.name}`,
          subtitle:
            "Kirimkan deskripsi tugas, modul praktikum, atau judul skripsi Anda via WhatsApp—kami balas cepat dengan estimasi paket terbaik.",
          whatsappPhone: phoneDigits,
          brandName: settings.brandName,
          contactItems: settings.contactItems,
          serviceOptions: [...JOKI_SITE_CONFIG.serviceOptionsForConsultation],
        }}
      />
    </>
  );
}
