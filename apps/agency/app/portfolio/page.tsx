import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@jurukode/seo";
import { JsonLdScript, WhatsAppConsultationSplit } from "@jurukode/ui";
import { AGENCY_SITE_CONFIG, getAgencySiteUrl } from "@/data/site";
import { getAgencyPortfolios, getAgencyResolvedSettings } from "@/lib/cms";

const siteUrl = getAgencySiteUrl();

export const metadata: Metadata = buildPageMetadata({
  siteUrl,
  siteName: AGENCY_SITE_CONFIG.brandName,
  title: "Portofolio Proyek Website, ERP, Aplikasi Mobile & AI Bisnis",
  description:
    "Studi kasus implementasi website B2B, sistem ERP gudang, portal layanan publik, aplikasi lapangan, dan AI Knowledge Assistant oleh JuruKode Technology.",
  path: "/portfolio",
  keywords: [
    "portofolio software house",
    "studi kasus erp indonesia",
    "portofolio website bisnis",
    "klien jurukode",
  ],
});

const SEGMENTS = ["Korporasi", "UMKM", "Pemerintah", "Agensi"] as const;

export default async function PortfolioPage() {
  const [settings, portfolios] = await Promise.all([
    getAgencyResolvedSettings(),
    getAgencyPortfolios(),
  ]);
  const phoneDigits = settings.phoneDigits;

  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Beranda", url: `${settings.siteUrl}/` },
    { name: "Portofolio", url: `${settings.siteUrl}/portfolio` },
  ]);

  return (
    <>
      <JsonLdScript data={breadcrumbJsonLd} />

      <section className="w-full border-b border-[#ECEEF2] bg-[#F3F4F6] py-16">
        <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
          <p className="text-[11px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase">
            Studi Kasus &amp; Hasil Terukur
          </p>
          <h1 className="mt-3 max-w-[740px] text-[40px] leading-[1.1] font-normal tracking-[-0.03em] text-[#111827] sm:text-[48px]">
            Portofolio Sistem Digital Lintas Sektor Bisnis
          </h1>
          <p className="mt-4 max-w-[620px] text-[14px] leading-[1.65] text-[#6B7280]">
            Setiap proyek dirancang untuk menjawab hambatan operasional yang
            nyata bagi mitra korporasi, UMKM, agensi kreatif, hingga instansi
            pemerintah.
          </p>

          <div className="mt-7 flex flex-wrap gap-2">
            {SEGMENTS.map((segment) => (
              <span
                key={segment}
                className="rounded-full border border-[#ECEEF2] bg-white px-4 py-1.5 text-[11px] font-medium text-[#374151]"
              >
                {segment}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-6 md:grid-cols-2 lg:px-10">
          {portfolios.map((item) => (
            <article
              key={item.id}
              id={item.id}
              className="flex flex-col justify-between overflow-hidden rounded-[12px] border border-[#ECEEF2] bg-white"
            >
              <div>
                <Link
                  href={`/portfolio/${item.slug}`}
                  className="block h-[240px] w-full overflow-hidden bg-[#F3F4F6]"
                >
                  <Image
                    src={item.image.src}
                    alt={item.image.alt}
                    width={640}
                    height={400}
                    className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                  />
                </Link>
                <div className="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold tracking-[0.08em] text-[#6B7280] uppercase">
                      {item.category}
                    </span>
                    <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-[10px] font-semibold text-[var(--brand-accent,#145CF2)]">
                      {item.clientName}
                    </span>
                  </div>

                  <h2 className="mt-3 text-[20px] leading-[1.3] font-medium text-[#111827]">
                    <Link
                      href={`/portfolio/${item.slug}`}
                      className="transition-colors hover:text-[var(--brand-accent,#145CF2)]"
                    >
                      {item.title}
                    </Link>
                  </h2>
                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[#6B7280]">
                    {item.description}
                  </p>

                  <div className="mt-4 flex items-center gap-2 rounded-[8px] bg-[#F8F9FB] px-3.5 py-2.5 text-[12px] font-medium text-[#111827]">
                    <CheckCircle2
                      className="h-4 w-4 shrink-0 text-[var(--brand-accent,#145CF2)]"
                      aria-hidden="true"
                    />
                    <span>Dampak: {item.impactMetric}</span>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {item.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-[4px] border border-[#ECEEF2] bg-white px-2.5 py-1 text-[10px] font-medium text-[#374151]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#ECEEF2] px-6 py-4">
                <Link
                  href={`/portfolio/${item.slug}`}
                  className="inline-flex items-center gap-1.5 text-[11px] font-semibold tracking-[0.05em] text-[var(--brand-accent,#145CF2)] uppercase hover:underline"
                >
                  <span>{item.ctaLabel ?? "LIHAT DETAIL PROYEK"}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href={item.relatedServiceHref}
                  className="text-[11px] font-medium text-[#6B7280] transition-colors hover:text-[#111827]"
                >
                  {item.relatedServiceLabel}
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <WhatsAppConsultationSplit
        heading="Ingin Membangun Sistem Serupa untuk Perusahaan Anda?"
        subtitle="Diskusikan kebutuhan proyek Anda bersama tim engineer kami secara gratis via WhatsApp."
        whatsappPhone={phoneDigits}
        brandName={settings.brandName}
        contactItems={settings.contactItems}
        serviceOptions={[...AGENCY_SITE_CONFIG.serviceOptionsForConsultation]}
      />
    </>
  );
}
