import type { ReactNode } from "react";
import { TwoLineHeading } from "../lib/shared";
import type { AboutMetricCard } from "../types";
import { RevealSection } from "./MotionPrimitives";

export interface AboutBentoProps {
  id?: string;
  headingTop: string;
  headingMuted: string;
  description: string;
  image?: {
    src: string;
    alt: string;
  };
  visualSlot?: ReactNode;
  metrics: AboutMetricCard[];
}

/**
 * Solid brand-accent section featuring an asymmetric `1.45fr 1fr 1fr` bento grid
 * with a featured visual and translucent metric cards.
 */
export function AboutBento({
  id = "about",
  headingTop,
  headingMuted,
  description,
  image,
  visualSlot,
  metrics,
}: AboutBentoProps) {
  return (
    <section
      id={id}
      data-ui="about-section"
      className="w-full bg-[var(--brand-accent,#145CF2)] py-20 text-white"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
          <TwoLineHeading top={headingTop} muted={headingMuted} tone="light" />
          <p className="max-w-[465px] text-[12px] leading-[1.65] text-white/85 lg:ml-auto">
            {description}
          </p>
        </div>

        <RevealSection className="mt-12 grid grid-cols-1 gap-5 lg:grid-cols-[1.45fr_1fr_1fr]">
          <div className="overflow-hidden rounded-[12px] bg-white/10">
            {visualSlot ? (
              visualSlot
            ) : image ? (
              <img
                src={image.src}
                alt={image.alt}
                className="h-[255px] w-full object-cover"
              />
            ) : null}
          </div>

          {metrics.slice(0, 2).map((metric) => (
            <article
              key={metric.title + metric.value}
              className="flex min-h-[255px] flex-col justify-between rounded-[12px] border border-white/10 bg-white/12 p-6"
            >
              <span className="text-[13px] font-medium text-white/95">
                {metric.title}
              </span>
              <div>
                <p className="text-[46px] leading-none font-normal tracking-[-0.03em] text-white">
                  {metric.value}
                </p>
                <p className="mt-2.5 max-w-[185px] text-[11px] leading-[1.5] text-white/75">
                  {metric.description}
                </p>
              </div>
            </article>
          ))}
        </RevealSection>
      </div>
    </section>
  );
}
