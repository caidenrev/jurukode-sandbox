"use client";

import { useEffect, useRef, useState } from "react";
import { parseSafeHttpUrl } from "../lib/shared";

export interface PortfolioCardMediaProps {
  image: {
    src: string;
    alt: string;
  };
  previewUrl?: string;
  interactive?: boolean;
  className?: string;
}

const VIRTUAL_DESKTOP_WIDTH = 1280;
const FALLBACK_VIRTUAL_HEIGHT = 800;

/**
 * Renders a 16:10 portfolio banner that prevents top/bottom screenshot cropping
 * across mobile and desktop, and automatically renders a proportionally scaled
 * 1280px live iframe preview whenever a valid `previewUrl` is provided.
 */
export function PortfolioCardMedia({
  image,
  previewUrl,
  interactive = false,
  className = "",
}: PortfolioCardMediaProps) {
  const safePreview = parseSafeHttpUrl(previewUrl);
  const previewHref = safePreview?.href ?? "";
  const viewportRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ width: number; height: number }>({
    width: 0,
    height: 0,
  });
  const [isIframeLoading, setIsIframeLoading] = useState<boolean>(
    Boolean(previewHref),
  );

  useEffect(() => {
    if (!previewHref) {
      setIsIframeLoading(false);
      return;
    }
    setIsIframeLoading(true);
    const timeoutId = window.setTimeout(() => {
      setIsIframeLoading(false);
    }, 12000);
    return () => window.clearTimeout(timeoutId);
  }, [previewHref]);

  useEffect(() => {
    if (!safePreview) {
      return;
    }
    const element = viewportRef.current;
    if (!element || typeof ResizeObserver === "undefined") {
      return;
    }

    const updateSize = () => {
      const rect = element.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize((prev) =>
          prev.width === rect.width && prev.height === rect.height
            ? prev
            : { width: rect.width, height: rect.height },
        );
      }
    };

    updateSize();
    const observer = new ResizeObserver(updateSize);
    observer.observe(element);
    return () => observer.disconnect();
  }, [safePreview]);

  const scale = size.width > 0 ? size.width / VIRTUAL_DESKTOP_WIDTH : 0.44;
  const virtualHeight =
    size.width > 0 && size.height > 0
      ? Math.max(FALLBACK_VIRTUAL_HEIGHT, Math.round(size.height / scale))
      : FALLBACK_VIRTUAL_HEIGHT;

  if (safePreview) {
    return (
      <div
        className={`flex aspect-[16/10] w-full flex-col overflow-hidden rounded-[12px] border border-[#ECEEF2] bg-[#F4F6FA] ${className}`}
      >
        <div className="flex h-7 shrink-0 items-center justify-between border-b border-[#ECEEF2] bg-white px-3">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-[#E5E7EB]" />
            <span className="h-2 w-2 rounded-full bg-[#E5E7EB]" />
            <span className="h-2 w-2 rounded-full bg-[#E5E7EB]" />
          </div>
          <span className="max-w-[60%] truncate rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-[10px] font-medium text-[#6B7280]">
            {safePreview.host}
          </span>
          <span className="text-[9px] font-semibold tracking-[0.05em] text-[var(--brand-accent,#145CF2)] uppercase">
            Live
          </span>
        </div>

        <div
          ref={viewportRef}
          className="relative flex-1 overflow-hidden bg-white"
        >
          <img
            src={image.src}
            alt={image.alt}
            className="h-full w-full object-contain bg-[#F4F6FA]"
          />
          <iframe
            src={safePreview.href}
            title={image.alt}
            loading="lazy"
            tabIndex={interactive ? 0 : -1}
            sandbox="allow-scripts allow-same-origin allow-forms"
            referrerPolicy="no-referrer-when-downgrade"
            onLoad={() => setIsIframeLoading(false)}
            onError={() => setIsIframeLoading(false)}
            style={{
              width: VIRTUAL_DESKTOP_WIDTH,
              height: virtualHeight,
              transform: `scale(${scale})`,
              transformOrigin: "top left",
            }}
            className={`absolute top-0 left-0 border-0 bg-white transition-opacity duration-300 ${
              isIframeLoading ? "opacity-0" : "opacity-100"
            } ${interactive ? "" : "pointer-events-none select-none"}`}
          />

          <div
            aria-hidden={!isIframeLoading}
            className={`pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center bg-[#F8F9FB]/90 backdrop-blur-[2px] transition-opacity duration-300 ${
              isIframeLoading ? "opacity-100" : "opacity-0"
            }`}
          >
            <div className="absolute top-0 left-0 h-[2px] w-full overflow-hidden bg-[#ECEEF2]">
              <div className="h-full w-full animate-pulse bg-[var(--brand-accent,#145CF2)]/60" />
            </div>
            <div className="flex flex-col items-center gap-2.5 px-4 text-center">
              <span
                className="h-6 w-6 animate-spin rounded-full border-2 border-[#E5E7EB] border-t-[var(--brand-accent,#145CF2)]"
                aria-hidden="true"
              />
              <span className="text-[11px] font-medium tracking-[0.02em] text-[#6B7280]">
                Memuat pratinjau {safePreview.host}...
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#ECEEF2] bg-[#F4F6FA] ${className}`}
    >
      <img
        src={image.src}
        alt={image.alt}
        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-[1.015]"
      />
    </div>
  );
}
