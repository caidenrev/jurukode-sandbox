import { ArrowLeft, ArrowRight, ExternalLink } from "lucide-react";
import { buildWhatsAppUrl } from "@jurukode/seo";
import { SmartLink } from "../lib/shared";
import type { PortfolioDetailContent } from "../types";
import { RevealSection } from "./MotionPrimitives";
import { PortfolioCardMedia } from "./PortfolioCardMedia";
import { WhatsAppIcon } from "./WhatsAppIcon";

export interface PortfolioDetailViewProps {
  detail: PortfolioDetailContent;
  brandName: string;
  whatsappPhone: string;
  backHref?: string;
  backLabel?: string;
}

/**
 * Renders a two-column editorial portfolio case-study detail view with a sticky
 * metadata sidebar and a vertical stack of clean visual mockups.
 */
export function PortfolioDetailView({
  detail,
  brandName,
  whatsappPhone,
  backHref = "/portfolio",
  backLabel = "Kembali ke Portofolio",
}: PortfolioDetailViewProps) {
  const consultationHref = buildWhatsAppUrl({
    phone: whatsappPhone,
    brandName,
    intent: "layanan",
    itemName: detail.title,
    customText: `Halo ${brandName}, saya melihat studi kasus "${detail.title}" dan ingin konsultasi pembuatan proyek serupa.`,
  });

  return (
    <article
      data-ui="portfolio-detail"
      className="w-full bg-white pb-20 pt-8 lg:pt-12"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#ECEEF2] pb-6">
          <SmartLink
            href={backHref}
            className="inline-flex items-center gap-2 text-[12px] font-medium text-[#4B5563] transition-colors hover:text-[#111827]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>{backLabel}</span>
          </SmartLink>

          <nav aria-label="Breadcrumb" className="text-[12px] text-[#6B7280]">
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <SmartLink href="/" className="hover:text-[#111827]">
                  Beranda
                </SmartLink>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <SmartLink href={backHref} className="hover:text-[#111827]">
                  Portofolio
                </SmartLink>
              </li>
              <li aria-hidden="true">/</li>
              <li
                aria-current="page"
                className="max-w-[260px] truncate font-medium text-[#111827]"
              >
                {detail.title}
              </li>
            </ol>
          </nav>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start lg:gap-12">
          <aside className="lg:sticky lg:top-24 lg:col-span-5">
            <span className="inline-block text-[10px] font-semibold tracking-[0.08em] text-[var(--brand-accent,#145CF2)] uppercase">
              {detail.category}
            </span>

            <h1 className="mt-2.5 text-[28px] leading-[1.2] font-medium tracking-[-0.02em] text-[#111827] sm:text-[34px]">
              {detail.title}
            </h1>

            {detail.metadata.length > 0 && (
              <dl className="mt-6 divide-y divide-[#ECEEF2] border-y border-[#ECEEF2]">
                {detail.metadata.map((field) => (
                  <div
                    key={field.label}
                    className="flex items-start justify-between gap-4 py-3 text-[13px]"
                  >
                    <dt className="shrink-0 font-medium text-[#6B7280]">
                      {field.label}
                    </dt>
                    <dd className="text-right font-medium text-[#111827]">
                      {field.href ? (
                        field.external ? (
                          <a
                            href={field.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--brand-accent,#145CF2)] hover:underline"
                          >
                            <span>{field.value}</span>
                            <ExternalLink
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          </a>
                        ) : (
                          <SmartLink
                            href={field.href}
                            className="inline-flex items-center gap-1 text-[var(--brand-accent,#145CF2)] hover:underline"
                          >
                            <span>{field.value}</span>
                            <ArrowRight
                              className="h-3.5 w-3.5 shrink-0"
                              aria-hidden="true"
                            />
                          </SmartLink>
                        )
                      ) : (
                        <span>{field.value}</span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            )}

            {detail.tags.length > 0 && (
              <div className="mt-6 flex flex-wrap gap-2">
                {detail.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#ECEEF2] bg-[#F8F9FB] px-3 py-1 text-[10px] font-semibold tracking-[0.06em] text-[#374151] uppercase"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <p className="mt-6 text-[14px] leading-[1.7] text-[#4B5563]">
              {detail.description}
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <a
                href={consultationHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-[8px] bg-[var(--brand-accent,#145CF2)] px-5 py-3 text-[13px] font-medium text-white transition-opacity hover:opacity-90"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Konsultasi Proyek Serupa</span>
              </a>

              {detail.relatedServiceHref && (
                <SmartLink
                  href={detail.relatedServiceHref}
                  className="inline-flex items-center justify-center gap-2 rounded-[8px] border border-[#E5E7EB] bg-white px-5 py-3 text-[13px] font-medium text-[#111827] transition-colors hover:bg-[#F9FAFB]"
                >
                  <span>
                    {detail.relatedServiceLabel ?? "Pelajari Layanan Terkait"}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </SmartLink>
              )}
            </div>
          </aside>

          <div className="flex flex-col gap-6 lg:col-span-7">
            {detail.previewUrl && detail.gallery[0] && (
              <div>
                <PortfolioCardMedia
                  image={detail.gallery[0]}
                  previewUrl={detail.previewUrl}
                  interactive
                />
              </div>
            )}

            {detail.gallery.map((shot, index) => {
              const figure = (
                <figure className="overflow-hidden rounded-[14px] border border-[#ECEEF2] bg-[#F8F9FB]">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="block h-auto w-full object-cover"
                  />
                </figure>
              );

              if (index === 0) {
                return <div key={`${shot.src}-${index}`}>{figure}</div>;
              }

              return (
                <RevealSection
                  key={`${shot.src}-${index}`}
                  delay={Math.min(index * 0.05, 0.2)}
                >
                  {figure}
                </RevealSection>
              );
            })}
          </div>
        </div>
      </div>
    </article>
  );
}
