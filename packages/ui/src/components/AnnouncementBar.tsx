import { ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

export interface AnnouncementBarProps {
  items: string[];
  icon?: ReactNode;
}

/**
 * Top full-width brand accent strip. Wraps cleanly to 2 balanced lines on
 * mobile (`<sm`) without orphaned separator dots, and stays 1 row on `sm+`.
 */
export function AnnouncementBar({ items, icon }: AnnouncementBarProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div
      data-ui="announcement-bar"
      className="w-full bg-[var(--brand-accent,#145CF2)] px-3 py-1.5 text-white sm:px-4 sm:py-2"
    >
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-2 gap-y-0.5 text-[9.5px] leading-[1.35] font-medium tracking-[0.02em] text-white/95 sm:gap-x-3 sm:text-[10px]">
        {items.map((item, idx) => (
          <span
            key={item}
            className={`inline-flex items-center justify-center gap-2 sm:gap-3 ${
              idx === 2 ? "basis-full sm:basis-auto" : ""
            }`}
          >
            {idx > 0 && (
              <span
                className={`h-1 w-1 shrink-0 rounded-full bg-white/55 ${
                  idx === 2 ? "hidden sm:inline-block" : ""
                }`}
                aria-hidden="true"
              />
            )}
            <span className="inline-flex items-center gap-1.5">
              {idx === 0 &&
                (icon ?? (
                  <ShieldCheck className="h-3 w-3 shrink-0" aria-hidden="true" />
                ))}
              <span>{item}</span>
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
