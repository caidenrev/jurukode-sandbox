import { ArrowRight } from "lucide-react";
import { SmartLink, TwoLineHeading } from "../lib/shared";
import type { ShowcaseItem } from "../types";
import { RevealSection } from "./MotionPrimitives";

export interface ShowcaseGridProps {
  id?: string;
  headingTop: string;
  headingMuted: string;
  subtitle: string;
  items: ShowcaseItem[];
  viewAllLink?: {
    label: string;
    href: string;
  };
}

function ShowcaseCard({
  item,
  imageHeightClass,
  titleClass,
}: {
  item: ShowcaseItem;
  imageHeightClass: string;
  titleClass: string;
}) {
  return (
    <article className="flex flex-col">
      <div className={`${imageHeightClass} overflow-hidden rounded-[10px] bg-[#E5E7EB]`}>
        <img
          src={item.image.src}
          alt={item.image.alt}
          className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.02]"
        />
      </div>
      <span className="mt-4 text-[9px] font-semibold tracking-[0.08em] text-[#9CA3AF] uppercase">
        {item.category}
      </span>
      <h3 className={`mt-2 leading-[1.32] font-medium text-[#111827] ${titleClass}`}>
        {item.title}
      </h3>
      <p className="mt-2 text-[12px] leading-[1.55] text-[#6B7280]">
        {item.description}
      </p>
      <SmartLink
        href={item.href}
        className="mt-4 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.06em] text-[#111827] uppercase hover:text-[var(--brand-accent,#145CF2)]"
      >
        <span>{item.ctaLabel ?? "LIHAT STUDI KASUS"}</span>
        <ArrowRight className="h-3 w-3" aria-hidden="true" />
      </SmartLink>
    </article>
  );
}

/**
 * `#FFFFFF` work showcase band displaying 2 large top cards and 3 compact bottom cards.
 */
export function ShowcaseGrid({
  id = "work",
  headingTop,
  headingMuted,
  subtitle,
  items,
  viewAllLink,
}: ShowcaseGridProps) {
  const topItems = items.slice(0, 2);
  const bottomItems = items.slice(2, 5);

  return (
    <section id={id} data-ui="work-showcase" className="w-full bg-white py-20">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <TwoLineHeading top={headingTop} muted={headingMuted} />
          <div className="flex flex-col items-start gap-2 lg:items-end">
            <p className="max-w-[280px] text-[12px] leading-[1.55] text-[#6B7280] lg:text-right">
              {subtitle}
            </p>
            {viewAllLink && (
              <SmartLink
                href={viewAllLink.href}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--brand-accent,#145CF2)] hover:underline"
              >
                <span>{viewAllLink.label}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </SmartLink>
            )}
          </div>
        </div>

        {topItems.length > 0 && (
          <RevealSection className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {topItems.map((item) => (
              <ShowcaseCard
                key={item.id}
                item={item}
                imageHeightClass="h-[245px]"
                titleClass="text-[17px]"
              />
            ))}
          </RevealSection>
        )}

        {bottomItems.length > 0 && (
          <RevealSection
            delay={0.08}
            className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3"
          >
            {bottomItems.map((item) => (
              <ShowcaseCard
                key={item.id}
                item={item}
                imageHeightClass="h-[205px]"
                titleClass="text-[16px]"
              />
            ))}
          </RevealSection>
        )}
      </div>
    </section>
  );
}
