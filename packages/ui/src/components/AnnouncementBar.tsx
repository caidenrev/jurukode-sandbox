import { ShieldCheck } from "lucide-react";
import type { ReactNode } from "react";

export interface AnnouncementBarProps {
  items: string[];
  icon?: ReactNode;
}

/**
 * Top full-width brand accent strip displaying 3 highlights separated by diamond markers.
 */
export function AnnouncementBar({ items, icon }: AnnouncementBarProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div
      data-ui="announcement-bar"
      className="w-full bg-[var(--brand-accent,#145CF2)] px-4 py-2 text-white"
    >
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-center gap-x-3 gap-y-1 text-[10px] font-medium tracking-[0.02em] text-white/95">
        {items.map((item, idx) => (
          <span key={item} className="inline-flex items-center gap-3">
            {idx > 0 && (
              <svg
                className="h-2.5 w-2.5 shrink-0 text-white/80"
                viewBox="0 0 12 12"
                fill="currentColor"
                aria-hidden="true"
              >
                <path d="M6 0L7.3 4.7L12 6L7.3 7.3L6 12L4.7 7.3L0 6L4.7 4.7L6 0Z" />
              </svg>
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
