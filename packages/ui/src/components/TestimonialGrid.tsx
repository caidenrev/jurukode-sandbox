import { Quote } from "lucide-react";
import { StarRow, TwoLineHeading } from "../lib/shared";
import type { TestimonialItem } from "../types";
import { RevealSection } from "./MotionPrimitives";

export interface TestimonialGridProps {
  id?: string;
  headingTop: string;
  headingMuted: string;
  subtitle: string;
  summary: {
    label: string;
    score: string;
    description: string;
  };
  items: TestimonialItem[];
}

/**
 * `#F3F4F6` testimonials section with a left brand-accent `4.9` summary card
 * and a right `2x2` grid of review cards.
 */
export function TestimonialGrid({
  id = "testimonials",
  headingTop,
  headingMuted,
  subtitle,
  summary,
  items,
}: TestimonialGridProps) {
  return (
    <section
      id={id}
      data-ui="testimonials"
      className="w-full bg-[#F3F4F6] py-20"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <TwoLineHeading top={headingTop} muted={headingMuted} />
          <p className="max-w-[280px] text-[12px] leading-[1.55] text-[#6B7280]">
            {subtitle}
          </p>
        </div>

        <RevealSection className="mt-10 grid grid-cols-1 items-start gap-4 lg:grid-cols-[240px_1fr]">
          <div className="flex min-h-[224px] flex-col justify-between rounded-[12px] bg-[var(--brand-accent,#145CF2)] p-6 text-white">
            <span className="text-[12px] font-medium text-white/95">
              {summary.label}
            </span>
            <div className="mt-8">
              <p className="text-[42px] leading-none font-normal tracking-[-0.03em] text-white">
                {summary.score}
              </p>
              <div className="mt-3">
                <StarRow
                  rating={5}
                  sizeClassName="h-3 w-3"
                  activeClassName="fill-white text-white"
                  ariaLabel={`${summary.score} dari 5 bintang`}
                />
              </div>
              <p className="mt-2.5 text-[11px] leading-[1.5] text-white/80">
                {summary.description}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {items.map((item) => (
              <article
                key={item.id}
                className="flex min-h-[224px] flex-col justify-between rounded-[12px] border border-[#ECEEF2] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Quote
                      className="h-4 w-4 text-[#111827]"
                      aria-hidden="true"
                    />
                    {item.chatProofLabel && (
                      <span className="rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-[10px] font-medium text-[#374151]">
                        {item.chatProofLabel}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-[13px] leading-[1.55] text-[#374151]">
                    {item.quote}
                  </p>
                </div>

                <div className="mt-6">
                  {item.avatarSrc ? (
                    <img
                      src={item.avatarSrc}
                      alt={item.author}
                      width={32}
                      height={32}
                      className="h-8 w-8 rounded-full object-cover"
                    />
                  ) : (
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--brand-accent,#145CF2)]/10 text-[11px] font-semibold text-[var(--brand-accent,#145CF2)]"
                    >
                      {item.author.slice(0, 2).toUpperCase()}
                    </span>
                  )}
                  <p className="mt-2 text-[11px] font-medium text-[#111827]">
                    {item.author}
                  </p>
                  {item.role && (
                    <p className="text-[10px] text-[#6B7280]">{item.role}</p>
                  )}
                  <div className="mt-1">
                    <StarRow
                      rating={item.rating}
                      activeClassName="fill-[var(--brand-accent,#145CF2)] text-[var(--brand-accent,#145CF2)]"
                    />
                  </div>
                </div>
              </article>
            ))}
          </div>
        </RevealSection>
      </div>
    </section>
  );
}
