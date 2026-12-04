"use client";

import { CheckCircle2 } from "lucide-react";
import { useState, type ReactNode } from "react";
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
  interactiveStepper?: boolean;
}

/**
 * `#F3F4F6` 3-column process bento grid displaying 1 visual tile, 5 step cards,
 * and an optional interactive 5-stage progress rail.
 */
export function ProcessBentoGrid({
  id = "process",
  headingTop,
  headingMuted,
  subtitle,
  visualImage,
  visualSlot,
  steps,
  interactiveStepper = false,
}: ProcessBentoGridProps) {
  const [activeIndex, setActiveIndex] = useState<number>(
    Math.min(2, Math.max(0, steps.length - 1)),
  );

  const safeIndex = Math.min(activeIndex, Math.max(0, steps.length - 1));
  const activeStep = steps[safeIndex];
  const fillPercent =
    steps.length > 1 ? (safeIndex / (steps.length - 1)) * 100 : 0;

  return (
    <section
      id={id}
      data-ui="process-bento"
      className="w-full overflow-x-clip bg-[#F3F4F6] py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <TwoLineHeading top={headingTop} muted={headingMuted} />
          <p className="max-w-[300px] text-[12px] leading-[1.55] text-[#6B7280]">
            {subtitle}
          </p>
        </div>

        {interactiveStepper && steps.length > 1 && activeStep ? (
          <div className="mt-8 rounded-[12px] border border-[#ECEEF2] bg-white p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <p className="text-[13px] font-medium text-[#111827]">
                Lima tahap, tanpa kejutan.{" "}
                <span className="font-normal text-[#6B7280]">
                  Dari konsultasi sampai serah terima source code.
                </span>
              </p>
              <span className="font-mono text-[11px] font-medium text-[#6B7280]">
                Tahap {safeIndex + 1} / {steps.length}
              </span>
            </div>

            <div className="relative mt-5">
              <div
                aria-hidden="true"
                className="absolute right-[10%] left-[10%] top-[7px] h-[2px] bg-[#ECEEF2]"
              >
                <div
                  className="h-full bg-[var(--brand-accent,#145CF2)] transition-[width] duration-300 motion-reduce:transition-none"
                  style={{ width: `${fillPercent}%` }}
                />
              </div>

              <div
                role="tablist"
                aria-label="Tahapan pengerjaan proyek"
                className="relative grid grid-cols-5 gap-1"
              >
                {steps.map((step, index) => {
                  const isDone = index < safeIndex;
                  const isCurrent = index === safeIndex;
                  const shortName = step.stepLabel.replace(/^\d+\s*/, "");
                  return (
                    <button
                      key={step.stepLabel}
                      type="button"
                      role="tab"
                      aria-selected={isCurrent}
                      onClick={() => setActiveIndex(index)}
                      className={`group flex min-w-0 cursor-pointer flex-col items-center gap-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--brand-accent,#145CF2)] ${
                        isCurrent ? "text-[#111827]" : "text-[#6B7280] hover:text-[#111827]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-3.5 w-3.5 rounded-full border-2 transition-all motion-reduce:transition-none ${
                          isDone
                            ? "border-[var(--brand-accent,#145CF2)] bg-[var(--brand-accent,#145CF2)]"
                            : isCurrent
                              ? "border-[var(--brand-accent,#145CF2)] bg-white ring-4 ring-[var(--brand-accent,#145CF2)]/15"
                              : "border-[#D1D5DB] bg-white"
                        }`}
                      />
                      <span className="w-full truncate text-[11px] font-medium">
                        {shortName}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 flex flex-col gap-1 rounded-[10px] border border-[#ECEEF2] bg-[#F8F9FB] px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
              <p className="text-[13px] font-semibold text-[#111827]">
                {safeIndex + 1}. {activeStep.title}
              </p>
              <p className="text-[12px] text-[#6B7280] sm:text-right">
                {activeStep.description}
              </p>
            </div>
          </div>
        ) : null}

        <RevealSection className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {visualSlot ? (
            visualSlot
          ) : visualImage ? (
            <div className="h-[228px] overflow-hidden rounded-[12px] bg-[#E5E7EB]">
              <img
                src={visualImage.src}
                alt={visualImage.alt}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}

          {steps.map((step, index) => {
            const isSelected = interactiveStepper && index === safeIndex;
            return (
              <article
                key={step.stepLabel + step.title}
                onClick={interactiveStepper ? () => setActiveIndex(index) : undefined}
                className={`group flex min-h-[228px] min-w-0 flex-col justify-between overflow-hidden rounded-[12px] border bg-white p-6 transition-colors ${
                  interactiveStepper ? "cursor-pointer" : ""
                } ${
                  isSelected
                    ? "border-[var(--brand-accent,#145CF2)]/60 shadow-xs"
                    : "border-[#ECEEF2]"
                }`}
              >
                {step.visual ? (
                  <>
                    <div className="flex items-center justify-between">
                      <span
                        className={`text-[11px] font-medium ${
                          isSelected
                            ? "text-[var(--brand-accent,#145CF2)]"
                            : "text-[#6B7280]"
                        }`}
                      >
                        {step.stepLabel}
                      </span>
                    </div>
                    {step.visual}
                  </>
                ) : (
                  <div className="flex items-start justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[var(--brand-accent,#145CF2)] text-white">
                      {step.icon ?? (
                        <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      )}
                    </span>
                    <span
                      className={`shrink-0 text-[11px] font-medium ${
                        isSelected
                          ? "text-[var(--brand-accent,#145CF2)]"
                          : "text-[#6B7280]"
                      }`}
                    >
                      {step.stepLabel}
                    </span>
                  </div>
                )}
                <div className="mt-3">
                  <h3 className="text-[16px] font-medium text-[#111827]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[12px] leading-[1.55] text-[#6B7280]">
                    {step.description}
                  </p>
                </div>
              </article>
            );
          })}
        </RevealSection>
      </div>
    </section>
  );
}
