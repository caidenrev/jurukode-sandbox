import { CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";
import { TwoLineHeading } from "../lib/shared";
import type { ProblemSolutionPair, ServiceMetricItem } from "../types";
import { FaqAccordion, type FaqAccordionProps } from "./FaqAccordion";
import { RevealSection } from "./MotionPrimitives";
import { PricingSection, type PricingSectionProps } from "./PricingSection";
import { SplitHero, type SplitHeroProps } from "./SplitHero";
import {
  TestimonialGrid,
  type TestimonialGridProps,
} from "./TestimonialGrid";
import {
  WhatsAppConsultationSplit,
  type WhatsAppConsultationSplitProps,
} from "./WhatsAppConsultationSplit";

export interface ServicePageTemplateProps {
  hero: Omit<SplitHeroProps, "secondaryCta"> & {
    secondaryCta?: SplitHeroProps["secondaryCta"];
  };
  metrics: ServiceMetricItem[];
  demoSlot?: ReactNode;
  deliverablesTitle?: {
    top: string;
    muted: string;
  };
  deliverables: string[];
  problemSolutionsTitle?: {
    top: string;
    muted: string;
  };
  problemSolutions: ProblemSolutionPair[];
  pricing: PricingSectionProps;
  testimonials: TestimonialGridProps;
  faqs: FaqAccordionProps;
  consultation: WhatsAppConsultationSplitProps;
}

/**
 * Reusable SEO service page layout template composing Hero + `#harga` anchor,
 * 3 highlight metrics, optional interactive demo slot, deliverables,
 * problem/solution cards, pre-filtered pricing, testimonials, FAQ, and WhatsApp CTA.
 */
export function ServicePageTemplate({
  hero,
  metrics,
  demoSlot,
  deliverablesTitle = {
    top: "Cakupan",
    muted: "Deliverables",
  },
  deliverables,
  problemSolutionsTitle = {
    top: "Masalah Anda,",
    muted: "Solusi Kami",
  },
  problemSolutions,
  pricing,
  testimonials,
  faqs,
  consultation,
}: ServicePageTemplateProps) {
  return (
    <>
      <SplitHero
        {...hero}
        secondaryCta={
          hero.secondaryCta ?? { label: "Lihat Paket Harga", href: "#harga" }
        }
      />

      {metrics.length > 0 && (
        <section className="w-full bg-white py-12 border-b border-[#ECEEF2]">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-4 px-6 sm:grid-cols-3 lg:px-10">
            {metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-[12px] border border-[#ECEEF2] bg-[#F3F4F6] p-6"
              >
                <p className="text-[11px] font-medium text-[#6B7280]">
                  {metric.label}
                </p>
                <p className="mt-2 text-[32px] leading-none font-normal tracking-[-0.03em] text-[#111827]">
                  {metric.value}
                </p>
                {metric.description && (
                  <p className="mt-2 text-[12px] leading-[1.5] text-[#6B7280]">
                    {metric.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {demoSlot && (
        <section className="w-full bg-[#F3F4F6] py-16">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
            <RevealSection>{demoSlot}</RevealSection>
          </div>
        </section>
      )}

      <section className="w-full bg-white py-20">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-12 px-6 lg:grid-cols-2 lg:px-10">
          <div>
            <TwoLineHeading
              top={deliverablesTitle.top}
              muted={deliverablesTitle.muted}
            />
            <ul className="mt-8 space-y-3">
              {deliverables.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3 rounded-[8px] border border-[#ECEEF2] bg-[#FAFAFB] px-4 py-3 text-[13px] text-[#111827]"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-accent,#145CF2)]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <TwoLineHeading
              top={problemSolutionsTitle.top}
              muted={problemSolutionsTitle.muted}
            />
            <div className="mt-8 space-y-4">
              {problemSolutions.map((pair) => (
                <article
                  key={pair.problem}
                  className="rounded-[12px] border border-[#ECEEF2] bg-[#F3F4F6] p-5"
                >
                  <p className="text-[11px] font-semibold tracking-[0.05em] text-[#6B7280] uppercase">
                    Kendala Umum
                  </p>
                  <p className="mt-1 text-[13px] font-medium text-[#111827]">
                    {pair.problem}
                  </p>
                  <p className="mt-3 text-[11px] font-semibold tracking-[0.05em] text-[var(--brand-accent,#145CF2)] uppercase">
                    Solusi Terukur
                  </p>
                  <p className="mt-1 text-[12px] leading-[1.6] text-[#374151]">
                    {pair.solution}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <PricingSection {...pricing} />
      <TestimonialGrid {...testimonials} />
      <FaqAccordion {...faqs} />
      <WhatsAppConsultationSplit {...consultation} />
    </>
  );
}
