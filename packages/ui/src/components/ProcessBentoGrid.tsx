import { CheckCircle2 } from "lucide-react";
import type { ReactNode } from "react";
import { TwoLineHeading } from "../lib/shared";
import type { ProcessStepItem } from "../types";
import { RevealSection } from "./MotionPrimitives";

export interface ProcessBentoGridProps {
  id?: string;
  headingTop: string;
  headingMuted: string;
  subtitle: string;
  visualImage?: {
    src: string;
    alt: string;
  };
  visualSlot?: ReactNode;
  steps: ProcessStepItem[];
}

/**
 * `#F3F4F6` 3-column process bento grid displaying 1 visual tile and 5 step cards.
 */
export function ProcessBentoGrid({
  id = "process",
  headingTop,
  headingMuted,
  subtitle,
  visualImage,
  visualSlot,
  steps,
}: ProcessBentoGridProps) {
  return (
    <section
      id={id}
      data-ui="process-bento"
      className="w-full bg-[#F3F4F6] py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <TwoLineHeading top={headingTop} muted={headingMuted} />
          <p className="max-w-[300px] text-[12px] leading-[1.55] text-[#6B7280]">
            {subtitle}
          </p>
        </div>

        <RevealSection className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <div className="h-[228px] overflow-hidden rounded-[12px] bg-[#E5E7EB]">
            {visualSlot ? (
              visualSlot
            ) : visualImage ? (
              <img
                src={visualImage.src}
                alt={visualImage.alt}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>

          {steps.map((step) => (
            <article
              key={step.stepLabel + step.title}
              className="flex min-h-[228px] flex-col justify-between rounded-[12px] border border-[#ECEEF2] bg-white p-6"
            >
              <div className="flex items-start justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-accent,#145CF2)] text-white">
                  {step.icon ?? (
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  )}
                </span>
                <span className="text-[11px] font-medium text-[#6B7280]">
                  {step.stepLabel}
                </span>
              </div>
              <div>
                <h3 className="text-[16px] font-medium text-[#111827]">
                  {step.title}
                </h3>
                <p className="mt-2 text-[12px] leading-[1.55] text-[#6B7280]">
                  {step.description}
                </p>
              </div>
            </article>
          ))}
        </RevealSection>
      </div>
    </section>
  );
}
