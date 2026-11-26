"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import { TwoLineHeading } from "../lib/shared";
import type { FaqItem } from "../types";

export interface FaqAccordionProps {
  id?: string;
  headingTop: string;
  headingMuted: string;
  subtitle: string;
  items: FaqItem[];
  defaultOpenIndex?: number;
}

/**
 * `#FFFFFF` accessible FAQ accordion matching the `340px` left heading layout
 * with Framer Motion `AnimatePresence` answer reveal.
 */
export function FaqAccordion({
  id = "faq",
  headingTop,
  headingMuted,
  subtitle,
  items,
  defaultOpenIndex = 0,
}: FaqAccordionProps) {
  const baseId = useId();
  const [openIndex, setOpenIndex] = useState<number | null>(
    items.length > 0 ? defaultOpenIndex : null,
  );

  if (items.length === 0) {
    return null;
  }

  return (
    <section id={id} data-ui="faq-section" className="w-full bg-white py-24">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 items-start gap-12 px-6 lg:grid-cols-[340px_1fr] lg:px-10">
        <div>
          <TwoLineHeading top={headingTop} muted={headingMuted} />
          <p className="mt-4 max-w-[290px] text-[12px] leading-[1.6] text-[#6B7280]">
            {subtitle}
          </p>
        </div>

        <div className="divide-y divide-[#ECEEF2]">
          {items.map((item, idx) => {
            const isOpen = openIndex === idx;
            const panelId = `${baseId}-panel-${idx}`;

            return (
              <div
                key={item.question}
                className={
                  isOpen
                    ? "rounded-[8px] bg-[#F8F9FB] px-5 py-4"
                    : "px-5 py-4"
                }
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full cursor-pointer items-center justify-between gap-4 text-left text-[13px] font-medium text-[#111827]"
                >
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-[16px] leading-none font-normal text-[#374151]"
                  >
                    {isOpen ? "\u2212" : "+"}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <p className="mt-3 text-[12px] leading-[1.65] text-[#6B7280]">
                        {item.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
