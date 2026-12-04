"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import { SmartLink, TwoLineHeading } from "../lib/shared";
import type { NumberedFeatureItem } from "../types";

export interface NumberedFeatureAccordionProps {
  id?: string;
  headingTop: string;
  headingMuted: string;
  subtitle: string;
  items: NumberedFeatureItem[];
}

/**
 * White `#FFFFFF` band with `01.`..`04.` expandable rows.
 * First click/tap on a collapsed row smoothly reveals its description, CTA,
 * and visual; clicking/tapping an open row navigates to `item.href`.
 */
export function NumberedFeatureAccordion({
  id,
  headingTop,
  headingMuted,
  subtitle,
  items,
}: NumberedFeatureAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(items[0]?.id ?? null);

  if (items.length === 0) {
    return null;
  }

  return (
    <section
      id={id}
      data-ui="numbered-features"
      className="w-full bg-white py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
          <TwoLineHeading top={headingTop} muted={headingMuted} />
          <p className="max-w-[345px] text-[12px] leading-[1.6] text-[#6B7280]">
            {subtitle}
          </p>
        </div>

        <div className="mt-12 border-t border-[#ECEEF2]">
          {items.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="border-b border-[#ECEEF2]"
              >
                {!isOpen ? (
                  <button
                    type="button"
                    aria-expanded={false}
                    onClick={() => setOpenId(item.id)}
                    className="flex w-full cursor-pointer items-center justify-between py-6 text-left transition-colors hover:bg-[#FAFAFB]"
                  >
                    <span className="flex items-center">
                      <span className="w-[44px] shrink-0 text-[11px] font-medium text-[#9CA3AF]">
                        {item.number}
                      </span>
                      <span className="text-[18px] font-medium tracking-[-0.01em] text-[#111827]">
                        {item.title}
                      </span>
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#F3F4F6] text-[#374151] transition-colors hover:bg-[#E5E7EB]">
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </button>
                ) : (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <SmartLink
                      href={item.href}
                      className="group grid grid-cols-1 items-start gap-6 py-8 transition-colors hover:bg-[#FAFAFB]/60 lg:grid-cols-[44px_1fr_340px]"
                    >
                      <span className="pt-1 text-left text-[11px] font-medium text-[#9CA3AF] transition-colors group-hover:text-[#111827]">
                        {item.number}
                      </span>
                      <div>
                        <span className="block text-left text-[18px] font-medium tracking-[-0.01em] text-[#111827] transition-colors group-hover:text-[var(--brand-accent,#145CF2)]">
                          {item.title}
                        </span>
                        <p className="mt-2.5 max-w-[385px] text-[12px] leading-[1.6] text-[#6B7280]">
                          {item.description}
                        </p>
                        <span className="mt-7 inline-flex items-center gap-2 rounded-[4px] border border-[var(--brand-accent,#145CF2)]/30 px-4 py-2.5 text-[10px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase transition-colors group-hover:bg-[var(--brand-accent,#145CF2)]/5">
                          <span>{item.ctaLabel ?? "LIHAT DETAIL"}</span>
                          <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                        </span>
                      </div>
                      {item.visual ? (
                        item.visual
                      ) : (
                        <div className="overflow-hidden rounded-[12px] bg-[#1F2937]">
                          <img
                            src={item.image.src}
                            alt={item.image.alt}
                            className="h-[195px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                          />
                        </div>
                      )}
                    </SmartLink>
                  </motion.div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
