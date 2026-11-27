"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers } from "lucide-react";
import { useState } from "react";
import { SmartLink, TwoLineHeading } from "../lib/shared";
import type { ServiceExplorerItem } from "../types";

export interface ServicesExplorerProps {
  id?: string;
  headingTop: string;
  headingMuted: string;
  subtitle: string;
  services: ServiceExplorerItem[];
}

/**
 * Interactive services explorer matching the `#F3F4F6` editorial section
 * with Framer Motion `layoutId` selector and `AnimatePresence` dual visual cards.
 */
export function ServicesExplorer({
  id = "services",
  headingTop,
  headingMuted,
  subtitle,
  services,
}: ServicesExplorerProps) {
  const [activeId, setActiveId] = useState<string>(services[0]?.id ?? "");

  if (services.length === 0) {
    return null;
  }

  const activeService =
    services.find((service) => service.id === activeId) ?? services[0];

  return (
    <section
      id={id}
      data-ui="services-explorer"
      className="w-full bg-[#F3F4F6] py-20"
    >
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 px-6 lg:grid-cols-[360px_1fr] lg:px-10">
        <div>
          <TwoLineHeading top={headingTop} muted={headingMuted} />
          <p className="mt-3 max-w-[230px] text-[12px] leading-[1.55] text-[#6B7280]">
            {subtitle}
          </p>

          <ul className="mt-8 space-y-2.5" role="list">
            {services.map((service) => {
              const isActive = service.id === activeService.id;
              return (
                <li key={service.id} className="relative">
                  <button
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(service.id)}
                    className={`relative flex w-full cursor-pointer items-center justify-between rounded-[8px] border bg-white px-4 py-3.5 text-left transition-colors ${
                      isActive
                        ? "border-[#DCE6FE] text-[var(--brand-accent,#145CF2)] shadow-[0_1px_2px_rgba(0,0,0,0.02)]"
                        : "border-[#EAECEF] text-[#1F2937] hover:border-[#D1D5DB]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="active-service-indicator"
                        transition={{ type: "spring", stiffness: 360, damping: 30 }}
                        className="absolute inset-y-2 left-0 w-[3px] rounded-r-full bg-[var(--brand-accent,#145CF2)]"
                        aria-hidden="true"
                      />
                    )}
                    <span className="flex items-center gap-3 text-[12px] font-medium">
                      <span
                        className={
                          isActive
                            ? "text-[var(--brand-accent,#145CF2)]"
                            : "text-[#4B5563]"
                        }
                      >
                        {service.icon ?? (
                          <Layers className="h-4 w-4 shrink-0" aria-hidden="true" />
                        )}
                      </span>
                      <span>{service.title}</span>
                    </span>
                    <ArrowUpRight
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isActive
                          ? "text-[var(--brand-accent,#145CF2)]"
                          : "text-[#374151]"
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <AnimatePresence initial={false}>
            <motion.div
              key={activeService.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22 }}
            >
              {activeService.visualContent ? (
                <div data-ui="service-custom-visual">
                  {activeService.visualContent}
                </div>
              ) : (
                <div className="grid grid-cols-1 items-end gap-5 sm:grid-cols-2">
                  <div className="overflow-hidden rounded-[12px] bg-[#E5E7EB]">
                    <img
                      src={activeService.primaryVisual.src}
                      alt={activeService.primaryVisual.alt}
                      className="h-[290px] w-full object-cover"
                    />
                  </div>
                  <div className="overflow-hidden rounded-[12px] bg-[#E5E7EB]">
                    <img
                      src={activeService.secondaryVisual.src}
                      alt={activeService.secondaryVisual.alt}
                      className="h-[240px] w-full object-cover"
                    />
                  </div>
                </div>
              )}

              <div className="mt-6">
                <h3 className="text-[15px] font-semibold text-[#111827]">
                  {activeService.title}
                </h3>
                <p className="mt-2 max-w-[490px] text-[12px] leading-[1.6] text-[#6B7280]">
                  {activeService.description}
                </p>
                <SmartLink
                  href={activeService.href}
                  className="mt-4 inline-block text-[10px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase hover:underline"
                >
                  {activeService.ctaLabel ?? "LIHAT LAYANAN"}
                </SmartLink>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
