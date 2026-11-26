import type { ReactNode } from "react";
import { SmartLink, StarRow } from "../lib/shared";
import type { HeroAvatarItem, PartnerItem } from "../types";

export interface SplitHeroProps {
  id?: string;
  title: ReactNode;
  subtitle: string;
  primaryCta: {
    label: string;
    href: string;
  };
  secondaryCta?: {
    label: string;
    href: string;
  };
  ratingProof?: {
    avatars?: HeroAvatarItem[];
    ratingText: string;
    stars?: number;
  };
  heroImage?: {
    src: string;
    alt: string;
  };
  visual?: ReactNode;
  partnerStrip?: {
    title: string;
    items: PartnerItem[];
  };
}

/**
 * Editorial Split Hero matching the `#F3F4F6` + full-bleed right visual cadence.
 * Renders `<h1>`, copy, CTAs, and hero visual at `opacity: 1` immediately on SSR.
 */
export function SplitHero({
  id = "home",
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  ratingProof,
  heroImage,
  visual,
  partnerStrip,
}: SplitHeroProps) {
  return (
    <>
      <section id={id} data-ui="hero-section" className="w-full bg-[#F3F4F6]">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="flex items-center justify-end px-6 py-16 lg:py-24 lg:pr-14 lg:pl-10">
            <div className="w-full max-w-[540px]">
              <h1 className="text-[44px] leading-[1.08] font-normal tracking-[-0.035em] text-[#111827] sm:text-[54px]">
                {title}
              </h1>
              <p className="mt-5 max-w-[400px] text-[13px] leading-[1.65] text-[#52525B]">
                {subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <SmartLink
                  href={primaryCta.href}
                  className="inline-flex items-center justify-center rounded-[4px] bg-[var(--brand-accent,#145CF2)] px-5 py-3 text-[10px] font-semibold tracking-[0.06em] text-white uppercase transition-colors hover:bg-[var(--brand-accent-hover,#0F4CD1)]"
                >
                  {primaryCta.label}
                </SmartLink>
                {secondaryCta && (
                  <SmartLink
                    href={secondaryCta.href}
                    className="inline-flex items-center justify-center rounded-[4px] border border-[var(--brand-accent,#145CF2)]/40 bg-transparent px-5 py-3 text-[10px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase transition-colors hover:bg-[var(--brand-accent,#145CF2)]/5"
                  >
                    {secondaryCta.label}
                  </SmartLink>
                )}
              </div>

              {ratingProof && (
                <div className="mt-14 flex items-center gap-3">
                  {ratingProof.avatars && ratingProof.avatars.length > 0 && (
                    <div className="flex items-center -space-x-2">
                      {ratingProof.avatars.map((avatar) => (
                        <img
                          key={avatar.src + avatar.alt}
                          src={avatar.src}
                          alt={avatar.alt}
                          width={32}
                          height={32}
                          className="h-8 w-8 rounded-full border-2 border-[#F3F4F6] object-cover"
                        />
                      ))}
                    </div>
                  )}
                  <div>
                    <StarRow
                      rating={ratingProof.stars ?? 5}
                      activeClassName="fill-[#111827] text-[#111827]"
                    />
                    <p className="mt-0.5 text-[10px] text-[#6B7280]">
                      {ratingProof.ratingText}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="relative min-h-[380px] w-full bg-[#E5E7EB] lg:min-h-[560px]">
            {visual ? (
              visual
            ) : heroImage ? (
              <img
                src={heroImage.src}
                alt={heroImage.alt}
                className="h-full w-full object-cover"
              />
            ) : null}
          </div>
        </div>
      </section>

      {partnerStrip && partnerStrip.items.length > 0 && (
        <section data-ui="brands-strip" className="w-full bg-white py-10">
          <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
            <p className="text-center text-[12px] font-medium text-[#1F2937]">
              {partnerStrip.title}
            </p>
            <div className="mt-7 grid grid-cols-2 items-center justify-items-center gap-6 text-[#9CA3AF] sm:grid-cols-3 lg:grid-cols-6">
              {partnerStrip.items.map((item) => (
                <div
                  key={item.name}
                  className="flex items-center gap-2 text-[#6B7280]"
                >
                  {item.icon}
                  <div className="leading-tight">
                    <span className="block text-[13px] font-semibold tracking-[-0.02em]">
                      {item.name}
                    </span>
                    {item.subtitle && (
                      <span className="block text-[8px] tracking-[0.06em] uppercase">
                        {item.subtitle}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
