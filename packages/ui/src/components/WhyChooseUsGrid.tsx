import { ArrowUpRight, ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";
import { SmartLink, TwoLineHeading } from "../lib/shared";
import type { WhyChooseUsItem } from "../types";
import { RevealSection } from "./MotionPrimitives";

export interface WhyChooseUsGridProps {
  id?: string;
  headingTop: string;
  headingMuted: string;
  subtitle: string;
  image?: {
    src: string;
    alt: string;
  };
  visualSlot?: ReactNode;
  items: WhyChooseUsItem[];
}

/**
 * Solid brand-accent section with a left portrait visual and right `2x2` glass value cards.
 */
export function WhyChooseUsGrid({
  id = "why-us",
  headingTop,
  headingMuted,
  subtitle,
  image,
  visualSlot,
  items,
}: WhyChooseUsGridProps) {
  return (
    <section
      id={id}
      data-ui="why-choose-us"
      className="w-full bg-[var(--brand-accent,#145CF2)] py-20 text-white"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-2">
          <TwoLineHeading top={headingTop} muted={headingMuted} tone="light" />
          <p className="max-w-[445px] text-[12px] leading-[1.6] text-white/85 lg:ml-auto">
            {subtitle}
          </p>
        </div>

        <RevealSection className="mt-12 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[0.95fr_1.15fr]">
          <div className="min-h-[340px] overflow-hidden rounded-[12px] bg-white/10">
            {visualSlot ? (
              visualSlot
            ) : image ? (
              <img
                src={image.src}
                alt={image.alt}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {items.map((item) => {
              const inner = (
                <article className="flex h-full min-h-[175px] flex-col justify-between rounded-[12px] border border-white/10 bg-white/12 p-6 transition-colors hover:bg-white/16">
                  <div className="text-white/90">
                    {item.icon ?? (
                      <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                    )}
                  </div>
                  <div className="mt-8 flex items-end justify-between gap-3">
                    <div>
                      <h3 className="text-[15px] font-medium text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-[11px] leading-[1.45] text-white/75">
                        {item.description}
                      </p>
                    </div>
                    <ArrowUpRight
                      className="h-3.5 w-3.5 shrink-0 text-white/75"
                      aria-hidden="true"
                    />
                  </div>
                </article>
              );

              if (item.href) {
                return (
                  <SmartLink key={item.title} href={item.href} className="block">
                    {inner}
                  </SmartLink>
                );
              }

              return <div key={item.title}>{inner}</div>;
            })}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
