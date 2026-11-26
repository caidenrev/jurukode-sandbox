import type { BrandVariant } from "../types";

export interface BrandLogoProps {
  variant: BrandVariant;
  className?: string;
}

/**
 * Renders distinct SVG brand marks and wordmarks for `agency` (`JuruKode`)
 * and `joki` (`JuruKode Joki`). Strictly isolates B2B DOM from joki copy.
 */
export function BrandLogo({ variant, className = "" }: BrandLogoProps) {
  if (variant === "joki") {
    return (
      <span className={`inline-flex items-center gap-2.5 ${className}`}>
        <svg
          role="img"
          aria-label="Logo JuruKode Joki"
          viewBox="0 0 32 32"
          fill="none"
          className="h-7 w-7 shrink-0"
        >
          <rect
            width="32"
            height="32"
            rx="8"
            className="fill-[var(--brand-accent,#145CF2)]"
          />
          <path
            d="M8.5 11.5L13.5 16L8.5 20.5"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 20.5H23.5"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M20.5 8.5L18.5 13H22L20 17.5"
            stroke="white"
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        <span className="inline-flex items-center gap-1.5 text-[19px] leading-none tracking-[-0.03em] text-[#111827]">
          <span className="font-bold">Juru</span>
          <span className="font-medium text-[var(--brand-accent,#145CF2)]">
            Kode
          </span>
          <span className="rounded-full bg-[var(--brand-accent,#145CF2)]/10 px-2 py-0.5 text-[10px] font-semibold tracking-[0.06em] text-[var(--brand-accent,#145CF2)] uppercase">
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
        viewBox="0 0 32 32"
        fill="none"
        className="h-7 w-7 shrink-0"
      >
        <rect
          width="32"
          height="32"
          rx="6"
          className="fill-[var(--brand-accent,#145CF2)]"
        />
        <path
          d="M11.5 10L6.5 16L11.5 22"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M20.5 10L25.5 16L20.5 22"
          stroke="white"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M17.5 9L14.5 23"
          stroke="white"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
      <span className="text-[20px] leading-none font-bold tracking-[-0.03em] text-[var(--brand-accent,#145CF2)]">
        Juru<span className="font-medium text-[#111827]">Kode</span>
      </span>
    </span>
  );
}
