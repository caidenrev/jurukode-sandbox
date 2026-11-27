"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { buildWhatsAppUrl } from "@jurukode/seo";
import { formatIdr, SmartLink, TwoLineHeading } from "../lib/shared";
import type { PricingPackage } from "../types";
import { WhatsAppIcon } from "./WhatsAppIcon";

export const ALL_PACKAGES_CATEGORY = "Semua Paket";

export interface PricingSectionProps {
  id?: string;
  headingTop: string;
  headingMuted: string;
  subtitle: string;
  categories?: string[];
  packages: PricingPackage[];
  initialCategory?: string;
  pageSize?: number;
  previewCount?: number;
  showAllLink?: {
    label: string;
    href: string;
  };
  whatsappPhone?: string;
  brandName: string;
  ctaLabel?: string;
}

/**
 * Filterable & paginated IDR pricing grid with Framer Motion `layoutId` tabs
 * and WhatsApp package inquiry deep links (zero payment checkout).
 */
export function PricingSection({
  id = "harga",
  headingTop,
  headingMuted,
  subtitle,
  categories,
  packages,
  initialCategory = ALL_PACKAGES_CATEGORY,
  pageSize = 8,
  previewCount,
  showAllLink,
  whatsappPhone,
  brandName,
  ctaLabel = "Konsultasi Paket Ini",
}: PricingSectionProps) {
  const derivedCategories = useMemo(() => {
    if (categories && categories.length > 0) {
      return categories;
    }
    return Array.from(new Set(packages.map((pkg) => pkg.category)));
  }, [categories, packages]);

  const tabItems = useMemo(
    () => [ALL_PACKAGES_CATEGORY, ...derivedCategories],
    [derivedCategories],
  );

  const [selectedCategory, setSelectedCategory] = useState<string>(
    tabItems.includes(initialCategory) ? initialCategory : ALL_PACKAGES_CATEGORY,
  );
  const [currentPage, setCurrentPage] = useState<number>(1);
  const tablistRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(false);

  const updateScrollHints = useCallback(() => {
    const el = tablistRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 4);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => {
    updateScrollHints();
    const el = tablistRef.current;
    if (!el) return;

    const handleResize = () => updateScrollHints();
    window.addEventListener("resize", handleResize);

    let observer: ResizeObserver | undefined;
    if (typeof ResizeObserver !== "undefined") {
      observer = new ResizeObserver(handleResize);
      observer.observe(el);
    }

    return () => {
      window.removeEventListener("resize", handleResize);
      observer?.disconnect();
    };
  }, [tabItems, updateScrollHints]);

  const scrollTabsBy = (delta: number) => {
    const el = tablistRef.current;
    if (!el) return;
    if (typeof el.scrollBy === "function") {
      el.scrollBy({ left: delta, behavior: "smooth" });
    } else {
      el.scrollLeft += delta;
    }
  };

  const filteredPackages = useMemo(() => {
    if (selectedCategory === ALL_PACKAGES_CATEGORY) {
      return packages;
    }
    return packages.filter((pkg) => pkg.category === selectedCategory);
  }, [packages, selectedCategory]);

  const isPreviewMode = typeof previewCount === "number" && previewCount > 0;
  const totalPages = isPreviewMode
    ? 1
    : Math.max(1, Math.ceil(filteredPackages.length / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const visiblePackages = useMemo(() => {
    if (isPreviewMode) {
      return filteredPackages.slice(0, previewCount);
    }
    const start = (safePage - 1) * pageSize;
    return filteredPackages.slice(start, start + pageSize);
  }, [filteredPackages, isPreviewMode, pageSize, previewCount, safePage]);

  const handleCategorySelect = (
    category: string,
    tabButton?: HTMLButtonElement,
  ) => {
    setSelectedCategory(category);
    setCurrentPage(1);
    tabButton?.scrollIntoView?.({
      behavior: "smooth",
      block: "nearest",
      inline: "center",
    });
  };

  return (
    <section
      id={id}
      data-ui="pricing-section"
      className="w-full bg-white py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <TwoLineHeading top={headingTop} muted={headingMuted} />
          <p className="max-w-[340px] text-[12px] leading-[1.55] text-[#6B7280]">
            {subtitle}
          </p>
        </div>

        <div className="relative mt-8">
          {canScrollLeft && (
            <div className="pointer-events-none absolute inset-y-0 left-0 z-20 flex items-center bg-gradient-to-r from-white via-white/90 to-transparent pr-5">
              <button
                type="button"
                aria-label="Geser kategori ke kiri"
                onClick={() => scrollTabsBy(-240)}
                className="pointer-events-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#374151] shadow-sm transition-colors hover:bg-[#F3F4F6]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}

          <div
            ref={tablistRef}
            role="tablist"
            aria-label="Filter kategori paket"
            onScroll={updateScrollHints}
            className="flex flex-nowrap items-center gap-2 overflow-x-auto scroll-smooth py-0.5 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {tabItems.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={(event) =>
                    handleCategorySelect(category, event.currentTarget)
                  }
                  className={`relative shrink-0 cursor-pointer rounded-full px-4 py-2 text-[11px] font-medium whitespace-nowrap transition-colors ${
                    isSelected
                      ? "text-white"
                      : "border border-[#ECEEF2] bg-[#F3F4F6] text-[#374151] hover:border-[#D1D5DB]"
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={`pricing-tab-pill-${id}`}
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-0 rounded-full bg-[var(--brand-accent,#145CF2)]"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>

          {canScrollRight && (
            <div className="pointer-events-none absolute inset-y-0 right-0 z-20 flex items-center bg-gradient-to-l from-white via-white/90 to-transparent pl-5">
              <button
                type="button"
                aria-label="Geser kategori ke kanan"
                onClick={() => scrollTabsBy(240)}
                className="pointer-events-auto inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[#E5E7EB] bg-white text-[#374151] shadow-sm transition-colors hover:bg-[#F3F4F6]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {visiblePackages.map((pkg) => {
            const waUrl = buildWhatsAppUrl({
              phone: whatsappPhone,
              brandName,
              intent: "paket",
              itemName: pkg.name,
            });

            return (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-[12px] border bg-white p-6 transition-shadow hover:shadow-md ${
                  pkg.recommended
                    ? "border-[var(--brand-accent,#145CF2)] ring-1 ring-[var(--brand-accent,#145CF2)]/20"
                    : "border-[#ECEEF2]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-semibold tracking-[0.06em] text-[#6B7280] uppercase">
                      {pkg.category}
                    </span>
                    {pkg.recommended && (
                      <span className="rounded-full bg-[var(--brand-accent,#145CF2)]/10 px-2.5 py-0.5 text-[10px] font-semibold text-[var(--brand-accent,#145CF2)]">
                        Direkomendasikan
                      </span>
                    )}
                  </div>

                  <h3 className="mt-3 text-[16px] leading-[1.3] font-semibold text-[#111827]">
                    {pkg.name}
                  </h3>

                  <div className="mt-4">
                    <span className="block text-[10px] font-medium text-[#6B7280]">
                      Mulai dari
                    </span>
                    <p className="mt-0.5 text-[24px] leading-tight font-semibold tracking-[-0.02em] text-[#111827]">
                      {pkg.priceLabel ?? formatIdr(pkg.price)}
                    </p>
                  </div>

                  <p className="mt-3 text-[12px] leading-[1.55] text-[#6B7280]">
                    {pkg.description}
                  </p>

                  {pkg.turnaround && (
                    <p className="mt-2 text-[11px] font-medium text-[#374151]">
                      Estimasi: {pkg.turnaround}
                    </p>
                  )}

                  <ul className="mt-5 space-y-2 border-t border-[#ECEEF2] pt-4">
                    {pkg.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2 text-[11px] leading-[1.45] text-[#374151]"
                      >
                        <Check
                          className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--brand-accent,#145CF2)]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-6 inline-flex w-full items-center justify-center gap-2 rounded-[4px] px-4 py-2.5 text-[10px] font-semibold tracking-[0.06em] uppercase transition-colors ${
                    pkg.recommended
                      ? "bg-[var(--brand-accent,#145CF2)] text-white hover:bg-[var(--brand-accent-hover,#0F4CD1)]"
                      : "border border-[var(--brand-accent,#145CF2)]/40 text-[var(--brand-accent,#145CF2)] hover:bg-[var(--brand-accent,#145CF2)]/5"
                  }`}
                >
                  <WhatsAppIcon className="h-3.5 w-3.5 shrink-0" />
                  <span>{ctaLabel}</span>
                </a>
              </article>
            );
          })}
        </div>

        {!isPreviewMode && totalPages > 1 && (
          <nav
            aria-label="Navigasi halaman paket"
            className="mt-10 flex flex-wrap items-center justify-center gap-2"
          >
            <button
              type="button"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="cursor-pointer rounded-[6px] border border-[#ECEEF2] px-3 py-2 text-[11px] font-medium text-[#374151] transition-colors hover:bg-[#F3F4F6] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Sebelumnya
            </button>

            {Array.from({ length: totalPages }, (_, index) => {
              const pageNumber = index + 1;
              const isCurrent = pageNumber === safePage;
              return (
                <button
                  key={pageNumber}
                  type="button"
                  aria-label={`Halaman ${pageNumber}`}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={() => setCurrentPage(pageNumber)}
                  className={`h-9 min-w-9 cursor-pointer rounded-[6px] px-3 text-[11px] font-semibold transition-colors ${
                    isCurrent
                      ? "bg-[var(--brand-accent,#145CF2)] text-white"
                      : "border border-[#ECEEF2] bg-white text-[#374151] hover:bg-[#F3F4F6]"
                  }`}
                >
                  {pageNumber}
                </button>
              );
            })}

            <button
              type="button"
              disabled={safePage >= totalPages}
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              className="cursor-pointer rounded-[6px] border border-[#ECEEF2] px-3 py-2 text-[11px] font-medium text-[#374151] transition-colors hover:bg-[#F3F4F6] disabled:cursor-not-allowed disabled:opacity-40"
            >
              Berikutnya
            </button>
          </nav>
        )}

        {showAllLink && (
          <div className="mt-10 flex justify-center">
            <SmartLink
              href={showAllLink.href}
              className="inline-flex items-center gap-2 rounded-[4px] bg-[var(--brand-accent,#145CF2)] px-6 py-3 text-[11px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--brand-accent-hover,#0F4CD1)]"
            >
              <span>{showAllLink.label}</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </SmartLink>
          </div>
        )}
      </div>
    </section>
  );
}
