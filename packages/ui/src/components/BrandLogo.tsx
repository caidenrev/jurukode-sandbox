import type { BrandVariant } from "../types";

export interface BrandLogoProps {
  variant: BrandVariant;
  className?: string;
}

/**
 * Renders the bespoke JK Monolith SVG marks and wordmarks for `agency` (`JuruKode`)
 * and `joki` (`JuruKode Joki`), keeping B2B DOM strictly isolated from student copy.
 */
export function BrandLogo({ variant, className = "" }: BrandLogoProps) {
  if (variant === "joki") {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <svg
          role="img"
          aria-label="Logo JuruKode Joki"
          viewBox="0 0 256 256"
          fill="none"
          className="h-8 w-8 shrink-0"
        >
          <path
            d="M 66 38 H 102 V 170 A 45 45 0 0 1 12 170 V 154 H 48 V 170 A 9 9 0 0 0 66 170 V 38 Z"
            fill="#111827"
          />
          <path
            d="M 116 128 L 168 38 H 204 L 152 128 L 204 218 H 168 L 116 128 Z"
            className="fill-[var(--brand-accent,#4F46E5)]"
          />
          <path
            d="M 228 38 L 246 56 L 228 74 L 210 56 Z"
            className="fill-[var(--brand-accent,#4F46E5)]"
          />
        </svg>
        <span className="inline-flex items-center gap-1.5 text-[19px] leading-none tracking-[-0.03em] text-[#111827]">
          <span className="font-bold">Juru</span>
          <span className="font-medium text-[var(--brand-accent,#4F46E5)]">
            Kode
          </span>
          <span className="rounded-full bg-[var(--brand-accent,#4F46E5)]/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#4F46E5)] uppercase">
            Joki
          </span>
        </span>
      </span>
    );
  }

  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        role="img"
        aria-label="Logo JuruKode"
        viewBox="0 0 256 256"
        fill="none"
        className="h-8 w-8 shrink-0"
      >
        <path
          d="M 88 38 H 124 V 170 A 50 50 0 0 1 24 170 V 154 H 60 V 170 A 14 14 0 0 0 88 170 V 38 Z"
          fill="#111827"
        />
        <path
          d="M 140 128 L 192 38 H 232 L 180 128 L 232 218 H 192 L 140 128 Z"
          className="fill-[var(--brand-accent,#145CF2)]"
        />
      </svg>
      <span className="text-[20px] leading-none font-bold tracking-[-0.03em] text-[#111827]">
        Juru
        <span className="font-medium text-[var(--brand-accent,#145CF2)]">
          Kode
        </span>
      </span>
    </span>
  );
}
