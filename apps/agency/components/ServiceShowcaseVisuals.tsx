"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Bot,
  CalendarCheck2,
  CheckCircle2,
  Database,
  Layers,
  MapPin,
  MessageSquareText,
  QrCode,
  ShieldCheck,
  TrendingUp,
  Webhook,
} from "lucide-react";

export type ServiceShowcaseVariant =
  | "website"
  | "erp"
  | "mobile"
  | "ai"
  | "api"
  | "uiux";

function useTelephoneFrames() {
  useEffect(() => {
    void import("@sneas/telephone");
  }, []);
}

/**
 * Proportionally scales a fixed virtual screen canvas (`virtualWidth x virtualHeight`)
 * to match its hardware bezel container across mobile, tablet, and desktop.
 */
function ScaledFrameViewport({
  virtualWidth,
  virtualHeight,
  defaultScale = 0.65,
  className = "",
  children,
}: {
  virtualWidth: number;
  virtualHeight: number;
  defaultScale?: number;
  className?: string;
  children: ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState<number>(defaultScale);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof ResizeObserver === "undefined") {
      return;
    }

    const updateScale = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0) {
        const next = rect.width / virtualWidth;
        setScale((prev) => (Math.abs(prev - next) < 0.002 ? prev : next));
      }
    };

    updateScale();
    const observer = new ResizeObserver(updateScale);
    observer.observe(el);
    return () => observer.disconnect();
  }, [virtualWidth]);

  return (
    <div
      ref={containerRef}
      className={`relative h-full w-full overflow-hidden ${className}`}
    >
      <div
        style={{
          width: virtualWidth,
          height: virtualHeight,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
        }}
        className="absolute top-0 left-0 overflow-hidden"
      >
        {children}
      </div>
    </div>
  );
}

function MacBookProFrame({
  children,
  className = "",
  withGlare = true,
}: {
  children: ReactNode;
  className?: string;
  withGlare?: boolean;
}) {
  return (
    <div className={`mbp-mockup-wrapper ${className}`}>
      <div className="mbp-container">
        <div className={`mbp-display ${withGlare ? "with-glare" : ""}`}>
          <div className="display-edge">
            <div className="bezel">
              <div className="display-camera" aria-hidden="true" />
              <div className="display-frame">
                <ScaledFrameViewport
                  virtualWidth={640}
                  virtualHeight={410}
                  defaultScale={0.72}
                >
                  {children}
                </ScaledFrameViewport>
              </div>
              <div className="below-display" aria-hidden="true">
                <div className="macbookpro">
                  <svg
                    viewBox="0 0 145 20"
                    className="h-full w-full"
                    fill="none"
                  >
                    <path
                      fill="#D8D8DA"
                      d="M0.5 0.6h2.67L9.6 16.23h0.08L16.11 0.6h2.67v18.55h-2.16V4.81h-1.05l2.51-3.7l-7.46 18.04H8.66L1.21 1.11 l2.51 3.7H2.66v14.33H0.5V0.6z M23.23 18.9c-0.67-0.33-1.19-0.81-1.56-1.41s-0.56-1.32-0.56-2.12v-0.03c0-1.14 0.42-2.05 1.27-2.73 c0.85-0.68 2.04-1.07 3.57-1.15l4.95-0.28v1.74l-4.69 0.28c-0.89 0.05-1.58 0.27-2.08 0.64c-0.49 0.38-0.74 0.88-0.74 1.5v0.03 c0 0.64 0.24 1.15 0.73 1.53s1.13 0.57 1.93 0.57c0.7 0 1.34-0.15 1.9-0.44c0.56-0.29 1.01-0.7 1.34-1.21 c0.33-0.51 0.49-1.09 0.49-1.74v-3.95c0-0.81-0.26-1.45-0.76-1.92c-0.51-0.47-1.23-0.7-2.17-0.7c-0.86 0-1.55 0.19-2.08 0.56 c-0.53 0.37-0.85 0.86-0.98 1.46l-0.03 0.12h-2.16l0.01-0.14c0.07-0.74 0.32-1.41 0.75-2.01s1.03-1.08 1.79-1.43 c0.76-0.36 1.67-0.53 2.71-0.53c1.05 0 1.96 0.18 2.73 0.54c0.77 0.36 1.36 0.87 1.78 1.52c0.42 0.66 0.63 1.43 0.63 2.32v9.24 h-2.24v-2.17h-0.05c-0.26 0.49-0.6 0.91-1.03 1.28c-0.43 0.36-0.91 0.65-1.45 0.85c-0.54 0.2-1.1 0.3-1.7 0.3 C24.67 19.4 23.9 19.24 23.23 18.9z M37.12 18.55c-0.93-0.57-1.65-1.38-2.15-2.42c-0.51-1.04-0.76-2.27-0.76-3.68v-0.01 c0-1.41 0.26-2.63 0.77-3.66s1.23-1.84 2.16-2.4c0.93-0.57 2.01-0.85 3.24-0.85c1.11 0 2.07 0.22 2.87 0.65 c0.8 0.43 1.43 0.99 1.88 1.68c0.46 0.69 0.73 1.41 0.83 2.17l0.01 0.1h-2.19l-0.03-0.1c-0.16-0.67-0.52-1.26-1.07-1.76 S41.36 7.5 40.38 7.5c-0.77 0-1.45 0.2-2.03 0.61c-0.58 0.41-1.04 0.98-1.36 1.72c-0.33 0.74-0.49 1.62-0.49 2.63v0.01 c0 1.04 0.17 1.92 0.49 2.66c0.33 0.74 0.79 1.3 1.38 1.7c0.59 0.39 1.27 0.59 2.04 0.59c0.92 0 1.66-0.23 2.23-0.7 c0.57-0.47 0.95-1.07 1.14-1.82l0.03-0.1H46l-0.01 0.09c-0.12 0.85-0.43 1.61-0.93 2.3c-0.5 0.68-1.15 1.22-1.94 1.62 c-0.79 0.4-1.7 0.6-2.71 0.6C39.15 19.4 38.05 19.12 37.12 18.55z M48.4 0.6h2.31v18.55H48.4V0.6z M49.56 17.1h5.5 c1.39 0 2.44-0.28 3.17-0.83c0.72-0.55 1.09-1.36 1.09-2.42v-0.03c0-0.72-0.17-1.32-0.5-1.8s-0.83-0.84-1.5-1.08 c-0.66-0.24-1.49-0.36-2.47-0.36h-5.28V8.59h4.63c1.37 0 2.42-0.27 3.14-0.8c0.72-0.53 1.09-1.3 1.09-2.3V5.47 c0-0.92-0.3-1.62-0.91-2.1c-0.61-0.48-1.47-0.73-2.6-0.73h-5.35V0.6h5.88c1.06 0 1.99 0.19 2.79 0.58c0.8 0.39 1.42 0.93 1.86 1.62 c0.45 0.69 0.67 1.5 0.67 2.43v0.03c0 0.64-0.15 1.26-0.44 1.84c-0.29 0.58-0.69 1.07-1.2 1.47c-0.51 0.4-1.08 0.65-1.72 0.74v0.05 c0.89 0.1 1.66 0.36 2.3 0.77c0.64 0.41 1.14 0.94 1.48 1.59c0.34 0.65 0.51 1.38 0.51 2.2v0.03c0 1.09-0.25 2.02-0.75 2.8 c-0.5 0.78-1.22 1.37-2.15 1.79c-0.93 0.42-2.06 0.62-3.38 0.62h-5.85V17.1z M66.26 18.56c-0.93-0.57-1.65-1.37-2.17-2.41 c-0.52-1.04-0.78-2.27-0.78-3.68v-0.03c0-1.42 0.26-2.65 0.78-3.68c0.52-1.03 1.24-1.83 2.17-2.39c0.93-0.56 2.01-0.84 3.23-0.84 c1.23 0 2.32 0.28 3.25 0.84c0.93 0.56 1.65 1.36 2.17 2.39c0.52 1.03 0.78 2.26 0.78 3.68v0.03c0 1.42-0.26 2.65-0.78 3.69 c-0.52 1.04-1.24 1.84-2.17 2.4c-0.93 0.57-2.01 0.85-3.24 0.85S67.19 19.12 66.26 18.56z M71.57 16.84 c0.58-0.39 1.03-0.96 1.35-1.7c0.32-0.74 0.48-1.63 0.48-2.68v-0.03c0-1.05-0.16-1.94-0.48-2.67s-0.78-1.3-1.36-1.68 C70.97 7.69 70.29 7.5 69.5 7.5c-0.77 0-1.45 0.19-2.04 0.59c-0.59 0.39-1.04 0.95-1.37 1.68c-0.33 0.73-0.49 1.62-0.49 2.67v0.03 c0 1.05 0.16 1.94 0.49 2.68c0.33 0.74 0.78 1.31 1.37 1.7c0.59 0.39 1.27 0.59 2.06 0.59S71 17.23 71.57 16.84z M80.24 18.56 c-0.93-0.57-1.65-1.37-2.17-2.41c-0.52-1.04-0.78-2.27-0.78-3.68v-0.03c0-1.42 0.26-2.65 0.78-3.68c0.52-1.03 1.24-1.83 2.17-2.39 c0.93-0.56 2.01-0.84 3.23-0.84c1.23 0 2.32 0.28 3.25 0.84c0.93 0.56 1.65 1.36 2.17 2.39c0.52 1.03 0.78 2.26 0.78 3.68v0.03 c0 1.42-0.26 2.65-0.78 3.69c-0.52 1.04-1.24 1.84-2.17 2.4c-0.93 0.57-2.01 0.85-3.24 0.85C82.25 19.4 81.17 19.12 80.24 18.56z M85.55 16.84c0.58-0.39 1.03-0.96 1.35-1.7c0.32-0.74 0.48-1.63 0.48-2.68v-0.03c0-1.05-0.16-1.94-0.48-2.67 c-0.32-0.74-0.78-1.3-1.36-1.68c-0.59-0.39-1.27-0.58-2.06-0.58c-0.77 0-1.45 0.19-2.04 0.59c-0.59 0.39-1.04 0.95-1.37 1.68 c-0.33 0.73-0.49 1.62-0.49 2.67v0.03c0 1.05 0.16 1.94 0.49 2.68c0.33 0.74 0.78 1.31 1.37 1.7c0.59 0.39 1.27 0.59 2.06 0.59 S84.97 17.23 85.55 16.84z M92.1 0.6h2.24v18.55H92.1V0.6z M93.83 11.68h0.55l5.86-5.9h2.71l-6.34 6.31h-0.18l-2.61 2.49V11.68z M95.45 12.76l1.49-1.49l6.2 7.88h-2.6L95.45 12.76z M110.44 0.6h2.31v18.55h-2.31V0.6z M111.6 10.47h4.86 c1.33 0 2.36-0.35 3.09-1.04c0.73-0.69 1.09-1.64 1.09-2.86V6.55c0-1.23-0.36-2.18-1.09-2.87c-0.73-0.69-1.76-1.03-3.09-1.03h-4.86 V0.6h5.45c1.17 0 2.19 0.25 3.09 0.75c0.89 0.5 1.59 1.19 2.1 2.08S123 5.35 123 6.52v0.03c0 1.17-0.26 2.21-0.76 3.11 s-1.21 1.6-2.1 2.11c-0.89 0.51-1.92 0.76-3.09 0.76h-5.45V10.47z M125.31 5.78h2.24v2.26h0.05c0.22-0.77 0.61-1.38 1.16-1.84 s1.2-0.68 1.95-0.68c0.2 0 0.37 0.01 0.53 0.03c0.16 0.02 0.28 0.04 0.37 0.06v2.17c-0.09-0.03-0.24-0.06-0.46-0.09 s-0.46-0.04-0.74-0.04c-0.57 0-1.08 0.13-1.51 0.39c-0.43 0.26-0.77 0.63-1 1.11c-0.24 0.48-0.35 1.07-0.35 1.74v8.25h-2.24V5.78z M135.07 18.56c-0.93-0.57-1.65-1.37-2.17-2.41c-0.52-1.04-0.78-2.27-0.78-3.68v-0.03c0-1.42 0.26-2.65 0.78-3.68 c0.52-1.03 1.24-1.83 2.17-2.39c0.93-0.56 2.01-0.84 3.23-0.84c1.23 0 2.32 0.28 3.25 0.84c0.93 0.56 1.65 1.36 2.17 2.39 c0.52 1.03 0.78 2.26 0.78 3.68v0.03c0 1.42-0.26 2.65-0.78 3.69s-1.24 1.84-2.17 2.4c-0.93 0.57-2.01 0.85-3.24 0.85 S136 19.12 135.07 18.56z M140.38 16.84c0.58-0.39 1.03-0.96 1.35-1.7c0.32-0.74 0.48-1.63 0.48-2.68v-0.03 c0-1.05-0.16-1.94-0.48-2.67c-0.32-0.74-0.78-1.3-1.36-1.68c-0.59-0.39-1.27-0.58-2.06-0.58c-0.77 0-1.45 0.19-2.04 0.59 c-0.59 0.39-1.04 0.95-1.37 1.68c-0.33 0.73-0.49 1.62-0.49 2.67v0.03c0 1.05 0.16 1.94 0.49 2.68c0.33 0.74 0.78 1.31 1.37 1.7 c0.59 0.39 1.27 0.59 2.06 0.59S139.8 17.23 140.38 16.84z"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="mbp-keyboard" aria-hidden="true">
          <div className="front">
            <div className="opener-left" />
            <div className="opener-right" />
          </div>
          <div className="bottom-left" />
          <div className="bottom-right" />
          <div className="mbp-shadow">
            <div className="shadow-left" />
            <div className="shadow-right" />
          </div>
        </div>
      </div>
    </div>
  );
}

function WebsiteServiceVisual() {
  return (
    <div className="relative flex items-end gap-4 pb-1">
      <MacBookProFrame className="min-w-0 flex-1">
        <div className="flex h-full w-full flex-col justify-between bg-[#FAFBFC] text-[#111827]">
          {/* Minimalist Executive Header */}
          <div className="flex h-12 shrink-0 items-center justify-between border-b border-[#ECEEF2] bg-white px-7">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#145CF2] text-[10px] font-bold text-white">
                JK
              </span>
              <span className="text-[14px] font-semibold tracking-tight text-[#111827]">
                JuruKode Web
              </span>
            </div>
            <div className="flex items-center gap-5 text-[11px] font-medium text-[#6B7280]">
              <span>Solusi</span>
              <span>Studi Kasus</span>
              <span>Harga</span>
              <span className="rounded-[6px] bg-[#111827] px-3.5 py-1.5 text-[11px] font-semibold text-white">
                Jadwalkan Demo
              </span>
            </div>
          </div>

          {/* Editorial Asymmetric B2B Hero */}
          <div className="grid flex-1 grid-cols-12 items-center gap-6 px-7 py-5">
            <div className="col-span-7">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-[9.5px] font-semibold tracking-[0.04em] text-[#145CF2] uppercase">
                Next.js Enterprise Architecture
              </span>
              <h4 className="mt-3 text-[21px] leading-[1.2] font-semibold tracking-[-0.02em] text-[#111827]">
                Website Bisnis Cepat &amp; Katalog Order Terintegrasi
              </h4>
              <p className="mt-2.5 text-[11.5px] leading-[1.6] text-[#6B7280]">
                Tampil kredibel di mata mitra korporasi dengan arsitektur
                SEO-first dan alur konsultasi langsung ke tim sales Anda.
              </p>
              <div className="mt-4 flex items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-[7px] bg-[#145CF2] px-4 py-2 text-[11px] font-semibold text-white shadow-xs">
                  <span>Order via WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
                <span className="rounded-[7px] border border-[#E5E7EB] bg-white px-3.5 py-2 text-[11px] font-medium text-[#374151]">
                  LCP 0.9s • SSR
                </span>
              </div>
            </div>

            {/* Clean Live Conversion Card */}
            <div className="col-span-5 rounded-[12px] border border-[#E5E7EB] bg-white p-4 shadow-[0_8px_24px_-12px_rgba(17,24,39,0.12)]">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-semibold tracking-[0.05em] text-[#6B7280] uppercase">
                  Konversi B2B
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[9.5px] font-semibold text-[#059669]">
                  <TrendingUp className="h-2.5 w-2.5" aria-hidden="true" />
                  +148%
                </span>
              </div>
              <strong className="mt-1.5 block text-[22px] font-bold tracking-tight text-[#111827]">
                324 Prospek
              </strong>
              <p className="text-[10px] text-[#6B7280]">
                Inbound WhatsApp bulan ini
              </p>

              {/* Subtle Minimal Bar Chart */}
              <div className="mt-3.5 flex h-14 items-end gap-1.5 border-b border-[#F1F5F9] pb-2">
                {[38, 52, 46, 68, 82, 100].map((pct, i) => (
                  <div
                    key={pct}
                    style={{ height: `${pct}%` }}
                    className={`flex-1 rounded-t-[3px] ${
                      i === 5 ? "bg-[#145CF2]" : "bg-[#DBEAFE]"
                    }`}
                  />
                ))}
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[10px]">
                <span className="text-[#6B7280]">Organik Google</span>
                <span className="font-semibold text-[#111827]">78,4% Traffic</span>
              </div>
            </div>
          </div>

          {/* Crisp Metrics Footer Strip */}
          <div className="grid shrink-0 grid-cols-3 divide-x divide-[#ECEEF2] border-t border-[#ECEEF2] bg-white px-7 py-3">
            {[
              { label: "Skor Lighthouse SEO", val: "99 / 100" },
              { label: "Kenaikan Prospek WA", val: "+2,4x Lipat" },
              { label: "Jaminan Uptime SLA", val: "99,9%" },
            ].map((stat) => (
              <div key={stat.label} className="px-3 first:pl-0 last:pr-0">
                <span className="block text-[9.5px] text-[#6B7280]">
                  {stat.label}
                </span>
                <strong className="mt-0.5 block text-[13px] font-semibold text-[#111827]">
                  {stat.val}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </MacBookProFrame>

      <iphone-16-max
        mode="light"
        className="z-20 hidden aspect-[415/843] w-[138px] shrink-0 drop-shadow-[0_18px_28px_rgba(17,24,39,0.2)] sm:-ml-16 sm:inline-block lg:w-[152px]"
      >
        <ScaledFrameViewport
          virtualWidth={260}
          virtualHeight={528}
          defaultScale={0.55}
          className="bg-[#FAFBFC]"
        >
          <div className="flex h-full w-full flex-col justify-between px-4 pb-6 pt-12 text-[#111827]">
            <div>
              <div className="flex items-center justify-between border-b border-[#ECEEF2] pb-3">
                <div className="flex items-center gap-1.5">
                  <span className="flex h-5 w-5 items-center justify-center rounded-[5px] bg-[#145CF2] text-[8.5px] font-bold text-white">
                    JK
                  </span>
                  <span className="text-[12.5px] font-bold">JuruKode</span>
                </div>
                <span className="rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[9px] font-semibold text-[#059669]">
                  SEO 99
                </span>
              </div>

              <div className="mt-4">
                <span className="text-[9px] font-semibold tracking-[0.06em] text-[#145CF2] uppercase">
                  Website &amp; Portal B2B
                </span>
                <p className="mt-1 text-[16px] leading-[1.2] font-semibold tracking-tight text-[#111827]">
                  Kredibilitas Bisnis di Genggaman.
                </p>
                <p className="mt-1.5 text-[10.5px] leading-[1.5] text-[#6B7280]">
                  Responsif penuh, cepat diakses, dan terhubung langsung ke WhatsApp.
                </p>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="rounded-[10px] border border-[#DBEAFE] bg-white p-3 shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#111827]">
                      Company Profile Pro
                    </span>
                    <span className="text-[10.5px] font-bold text-[#145CF2]">
                      Rp 2,5 Jt
                    </span>
                  </div>
                  <p className="mt-0.5 text-[9.5px] text-[#6B7280]">
                    5 Halaman • SEO &amp; WhatsApp CTA
                  </p>
                </div>

                <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-semibold text-[#111827]">
                      Portal B2B + QRIS
                    </span>
                    <span className="text-[10.5px] font-bold text-[#145CF2]">
                      Rp 5,0 Jt
                    </span>
                  </div>
                  <p className="mt-0.5 text-[9.5px] text-[#6B7280]">
                    Katalog Custom • Webhook Otomatis
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-[9px] bg-[#145CF2] py-2.5 text-center text-[11px] font-semibold text-white">
              Konsultasi Gratis via WA
            </div>
          </div>
        </ScaledFrameViewport>
      </iphone-16-max>
    </div>
  );
}

function ErpServiceVisual() {
  return (
    <div className="relative flex items-end gap-4 pb-1">
      <MacBookProFrame className="min-w-0 flex-1">
        <div className="flex h-full w-full bg-[#F8FAFC] text-[#111827]">
          {/* Sleek Dark Compact Sidebar */}
          <aside className="flex w-[142px] shrink-0 flex-col justify-between bg-[#0F172A] p-4 text-white">
            <div>
              <div className="flex items-center gap-2 border-b border-white/10 pb-3.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-[6px] bg-[#145CF2] text-[10px] font-bold">
                  JK
                </span>
                <div className="min-w-0">
                  <span className="block text-[11.5px] font-semibold leading-none">
                    JuruKode ERP
                  </span>
                  <span className="mt-1 block text-[8.5px] text-[#94A3B8]">
                    Enterprise Suite
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-1 text-[10.5px]">
                <li className="rounded-[6px] bg-[#145CF2] px-2.5 py-2 font-semibold text-white">
                  Ringkasan Bisnis
                </li>
                <li className="rounded-[6px] px-2.5 py-1.5 text-[#94A3B8]">
                  Stok Multi-Gudang
                </li>
                <li className="rounded-[6px] px-2.5 py-1.5 text-[#94A3B8]">
                  Pengadaan &amp; PO
                </li>
                <li className="rounded-[6px] px-2.5 py-1.5 text-[#94A3B8]">
                  Rekonsiliasi QRIS
                </li>
                <li className="rounded-[6px] px-2.5 py-1.5 text-[#94A3B8]">
                  Surat Jalan SLA
                </li>
              </ul>
            </div>

            <div className="rounded-[8px] border border-white/10 bg-white/5 p-2.5 text-[9.5px]">
              <span className="block font-semibold text-[#34D399]">
                ● 8 Gudang Online
              </span>
              <span className="mt-0.5 block text-[#94A3B8]">
                Sync real-time aktif
              </span>
            </div>
          </aside>

          {/* Clean Executive Workspace */}
          <div className="flex flex-1 flex-col justify-between p-5">
            <div className="flex items-center justify-between gap-3 border-b border-[#E2E8F0] pb-3.5">
              <div>
                <h4 className="text-[15px] font-semibold tracking-tight text-[#0F172A]">
                  Dashboard Operasional &amp; Gudang
                </h4>
                <p className="text-[10px] text-[#64748B]">
                  PT Nusantara Logistik Niaga • Periode Okt 2026
                </p>
              </div>
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[9.5px] font-semibold text-[#059669]">
                  QRIS Real-Time
                </span>
                <span className="rounded-[6px] bg-[#145CF2] px-3 py-1.5 text-[10px] font-semibold text-white">
                  + Buat PO
                </span>
              </div>
            </div>

            {/* KPI Strip */}
            <div className="grid grid-cols-3 gap-3">
              <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-3">
                <span className="block text-[9.5px] text-[#64748B]">
                  Stok Terpantau
                </span>
                <strong className="mt-1 block text-[16px] font-bold text-[#0F172A]">
                  12.480 SKU
                </strong>
                <span className="text-[9.5px] font-semibold text-[#059669]">
                  +14,2% bulan ini
                </span>
              </div>
              <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-3">
                <span className="block text-[9.5px] text-[#64748B]">
                  Volume QRIS &amp; VA
                </span>
                <strong className="mt-1 block text-[16px] font-bold text-[#0F172A]">
                  Rp 482,6 Jt
                </strong>
                <span className="text-[9.5px] font-semibold text-[#145CF2]">
                  100% Terverifikasi
                </span>
              </div>
              <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-3">
                <span className="block text-[9.5px] text-[#64748B]">
                  Waktu Rekonsiliasi
                </span>
                <strong className="mt-1 block text-[16px] font-bold text-[#0F172A]">
                  Turun 68%
                </strong>
                <span className="text-[9.5px] font-medium text-[#64748B]">
                  Otomatis via API
                </span>
              </div>
            </div>

            {/* Lower Split: Chart + Regional Table */}
            <div className="grid grid-cols-12 gap-3">
              <div className="col-span-7 rounded-[10px] border border-[#E2E8F0] bg-white p-3.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-semibold text-[#0F172A]">
                    Arus Transaksi &amp; Mutasi
                  </span>
                  <span className="text-[9.5px] text-[#64748B]">
                    Mei – Okt
                  </span>
                </div>
                <svg
                  viewBox="0 0 260 88"
                  className="mt-2 h-[88px] w-full"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="erpArea" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#145CF2" stopOpacity="0.22" />
                      <stop offset="100%" stopColor="#145CF2" stopOpacity="0" />
                    </linearGradient>
                  </defs>
                  <line x1="0" y1="22" x2="260" y2="22" stroke="#F1F5F9" />
                  <line x1="0" y1="48" x2="260" y2="48" stroke="#F1F5F9" />
                  <line x1="0" y1="74" x2="260" y2="74" stroke="#F1F5F9" />
                  <path
                    d="M 6 68 C 46 64, 72 42, 114 44 C 154 46, 184 26, 252 14 L 252 84 L 6 84 Z"
                    fill="url(#erpArea)"
                  />
                  <path
                    d="M 6 68 C 46 64, 72 42, 114 44 C 154 46, 184 26, 252 14"
                    fill="none"
                    stroke="#145CF2"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <circle cx="252" cy="14" r="3.5" fill="#145CF2" />
                </svg>
              </div>

              <div className="col-span-5 rounded-[10px] border border-[#E2E8F0] bg-white p-3.5">
                <span className="block text-[11px] font-semibold text-[#0F172A]">
                  Cabang Aktif
                </span>
                <div className="mt-2.5 space-y-2 text-[9.5px]">
                  {[
                    { hub: "Jakarta Hub", po: "148 PO" },
                    { hub: "Surabaya Hub", po: "112 PO" },
                    { hub: "Bandung Hub", po: "86 PO" },
                    { hub: "Medan Hub", po: "64 PO" },
                  ].map((row) => (
                    <div
                      key={row.hub}
                      className="flex items-center justify-between border-b border-[#F8FAFC] pb-1 last:border-b-0 last:pb-0"
                    >
                      <span className="font-medium text-[#334155]">
                        {row.hub}
                      </span>
                      <span className="rounded bg-[#ECFDF5] px-1.5 py-0.5 font-semibold text-[#059669]">
                        {row.po}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </MacBookProFrame>

      <pixel-9-pro
        mode="light"
        className="z-20 hidden aspect-[300/625] w-[138px] shrink-0 drop-shadow-[0_18px_28px_rgba(17,24,39,0.2)] sm:-ml-16 sm:inline-block lg:w-[152px]"
      >
        <ScaledFrameViewport
          virtualWidth={248}
          virtualHeight={516}
          defaultScale={0.55}
          className="bg-[#F8FAFC]"
        >
          <div className="flex h-full w-full flex-col justify-between px-4 pb-6 pt-11 text-[#0F172A]">
            <div>
              <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2.5">
                <span className="text-[11.5px] font-bold tracking-wide text-[#145CF2] uppercase">
                  ERP Approval
                </span>
                <span className="rounded-full bg-[#ECFDF5] px-2.5 py-0.5 text-[9.5px] font-semibold text-[#047857]">
                  Live Sync
                </span>
              </div>

              <div className="mt-4 rounded-[12px] border border-[#E2E8F0] bg-white p-3.5 shadow-xs">
                <span className="block text-[10px] font-medium text-[#64748B]">
                  PO #2048 • Cabang Surabaya
                </span>
                <strong className="mt-1 block text-[18px] font-bold tracking-tight text-[#0F172A]">
                  Rp 48.200.000
                </strong>
                <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-2.5 py-1 text-[10px] font-semibold text-[#059669]">
                  <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                  Disetujui Direktur
                </span>
              </div>

              <div className="mt-3 rounded-[12px] border border-[#E2E8F0] bg-white p-3.5">
                <span className="block text-[10px] text-[#64748B]">
                  Surat Jalan Otomatis #SJ-881
                </span>
                <strong className="mt-1 block text-[13px] font-semibold text-[#0F172A]">
                  8 Gudang Tersinkron
                </strong>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-[#E2E8F0]">
                  <div className="h-full w-full rounded-full bg-[#145CF2]" />
                </div>
              </div>
            </div>

            <div className="rounded-[9px] bg-[#145CF2] py-2.5 text-center text-[11px] font-semibold text-white">
              Terbitkan Surat Jalan
            </div>
          </div>
        </ScaledFrameViewport>
      </pixel-9-pro>
    </div>
  );
}

function MobileServiceVisual({ size = "compact" }: { size?: "compact" | "hero" }) {
  const isHero = size === "hero";

  return (
    <div
      className={`flex flex-nowrap items-end justify-center pb-1 ${
        isHero ? "gap-3 sm:gap-8" : "gap-3 sm:justify-start sm:gap-7"
      }`}
    >
      <iphone-16-max
        mode="light"
        className={`inline-block aspect-[415/843] shrink-0 drop-shadow-[0_22px_34px_rgba(17,24,39,0.28)] ${
          isHero
            ? "w-[47%] max-w-[168px] sm:w-[228px] sm:max-w-none"
            : "w-[47%] max-w-[158px] sm:w-[186px] sm:max-w-none"
        }`}
      >
        <ScaledFrameViewport
          virtualWidth={260}
          virtualHeight={528}
          defaultScale={0.72}
          className="bg-[#F8FAFC]"
        >
          <div className="flex h-full w-full flex-col justify-between px-4 pb-6 pt-12 text-[#111827]">
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-[13.5px] font-bold">
                  JuruKode Fleet
                </span>
                <span className="shrink-0 rounded-full bg-[#EFF6FF] px-2.5 py-0.5 text-[9.5px] font-semibold text-[#145CF2]">
                  Online Sync
                </span>
              </div>

              <div className="mt-3.5 rounded-[12px] bg-[#145CF2] p-3.5 text-white">
                <span className="block text-[9.5px] text-white/80 uppercase">
                  Rute Hari Ini • Kurir #04
                </span>
                <strong className="mt-1 block text-[17px] font-bold">
                  14 / 16 Pengiriman
                </strong>
                <div className="mt-2.5 h-1.5 w-full overflow-hidden rounded-full bg-white/25">
                  <div className="h-full w-[86%] rounded-full bg-white" />
                </div>
              </div>

              <div className="mt-3 space-y-2.5">
                <div className="flex items-center gap-2.5 rounded-[10px] border border-[#E5E7EB] bg-white p-3">
                  <MapPin
                    className="h-4 w-4 shrink-0 text-[#145CF2]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block truncate text-[11px] font-semibold">
                      Check-in GPS Valid
                    </span>
                    <span className="block truncate text-[9.5px] text-[#6B7280]">
                      Gudang Kemang • -6.2607
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 rounded-[10px] border border-[#E5E7EB] bg-white p-3">
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 text-[#059669]"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <span className="block truncate text-[11px] font-semibold">
                      Foto &amp; Tanda Tangan
                    </span>
                    <span className="block truncate text-[9.5px] text-[#6B7280]">
                      Tersimpan Mode Offline ✓
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-[9px] bg-[#0F172A] py-2.5 text-center text-[11px] font-semibold text-white">
              Scan Barcode Paket
            </div>
          </div>
        </ScaledFrameViewport>
      </iphone-16-max>

      <pixel-9-pro
        mode="dark"
        className={`inline-block aspect-[300/625] shrink-0 drop-shadow-[0_22px_34px_rgba(17,24,39,0.28)] ${
          isHero
            ? "w-[45%] max-w-[160px] sm:w-[216px] sm:max-w-none"
            : "w-[45%] max-w-[150px] sm:w-[176px] sm:max-w-none"
        }`}
      >
        <ScaledFrameViewport
          virtualWidth={248}
          virtualHeight={516}
          defaultScale={0.7}
          className="bg-[#0F172A]"
        >
          <div className="flex h-full w-full flex-col justify-between px-4 pb-6 pt-11 text-white">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-3">
                <span className="truncate text-[13px] font-bold">
                  Order &amp; Resi WA
                </span>
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-[#10B981]" />
              </div>

              <div className="mt-3.5 space-y-2.5 text-[10.5px] leading-relaxed">
                <div className="rounded-[10px] bg-[#1E293B] p-3 text-[#E2E8F0]">
                  <span className="block font-semibold text-[#60A5FA]">
                    Pelanggan • PT Karya
                  </span>
                  Status pengiriman PO #842 sudah sampai di cabang?
                </div>
                <div className="rounded-[10px] bg-[#145CF2] p-3 text-white">
                  <span className="block font-semibold">
                    Notifikasi Otomatis
                  </span>
                  Sudah diterima &amp; ditandatangani (Geo-tag ✓).
                </div>
                <div className="rounded-[10px] border border-white/10 bg-white/5 p-3">
                  <span className="block text-[9.5px] text-[#94A3B8]">
                    Sinkronisasi Cloud
                  </span>
                  <strong className="mt-0.5 block text-[12px] text-[#34D399]">
                    99,4% Akurasi
                  </strong>
                </div>
              </div>
            </div>

            <div className="rounded-[9px] bg-white/10 py-2.5 text-center text-[10.5px] font-medium text-[#E2E8F0]">
              Android &amp; iOS Ready
            </div>
          </div>
        </ScaledFrameViewport>
      </pixel-9-pro>
    </div>
  );
}

function AiWorkflowVisual() {
  return (
    <div data-ui="ai-n8n-workflow" className="relative w-full select-none">
      {/* Desktop n8n-style node & curved bezier workflow canvas directly on #F3F4F6 without enclosing box */}
      <div className="relative hidden h-[300px] w-full sm:block">
        <svg
          viewBox="0 0 760 300"
          fill="none"
          className="pointer-events-none absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          <path
            d="M 184 128 C 218 128, 224 128, 258 128"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <path
            d="M 184 128 C 218 128, 224 128, 258 128"
            stroke="#145CF2"
            strokeWidth="2.5"
            className="jk-workflow-line"
          />

          <path
            d="M 332 174 C 332 204, 294 204, 294 226"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <path
            d="M 332 174 C 332 204, 294 204, 294 226"
            stroke="#145CF2"
            strokeWidth="2"
            className="jk-workflow-line"
          />

          <path
            d="M 412 174 C 412 204, 450 204, 450 226"
            stroke="#CBD5E1"
            strokeWidth="2"
          />
          <path
            d="M 412 174 C 412 204, 450 204, 450 226"
            stroke="#145CF2"
            strokeWidth="2"
            className="jk-workflow-line"
          />

          <path
            d="M 484 114 C 520 114, 520 60, 558 60"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <path
            d="M 484 114 C 520 114, 520 60, 558 60"
            stroke="#10B981"
            strokeWidth="2.5"
            className="jk-workflow-line"
          />

          <path
            d="M 484 142 C 520 142, 520 198, 558 198"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <path
            d="M 484 142 C 520 142, 520 198, 558 198"
            stroke="#145CF2"
            strokeWidth="2.5"
            className="jk-workflow-line"
          />

          <circle cx="184" cy="128" r="4.5" fill="#10B981" />
          <circle cx="258" cy="128" r="4.5" fill="#145CF2" />
          <circle cx="484" cy="114" r="4.5" fill="#10B981" />
          <circle cx="484" cy="142" r="4.5" fill="#145CF2" />
          <circle cx="558" cy="60" r="4.5" fill="#10B981" />
          <circle cx="558" cy="198" r="4.5" fill="#145CF2" />
        </svg>

        <div
          style={{ left: "1.5%", top: "28%", width: "22.8%" }}
          className="absolute rounded-[11px] border border-[#D1D5DB] bg-white p-3 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#ECFDF5] text-[#059669]">
              <Webhook className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block text-[8px] font-bold tracking-[0.06em] text-[#059669] uppercase">
                Trigger
              </span>
              <strong className="block truncate text-[11px] font-semibold text-[#111827]">
                WhatsApp Webhook
              </strong>
            </div>
          </div>
          <p className="mt-1.5 text-[9.5px] leading-snug text-[#6B7280]">
            Pesan &amp; dokumen klien masuk
          </p>
        </div>

        <div
          style={{ left: "34%", top: "23%", width: "29.7%" }}
          className="absolute rounded-[12px] border-2 border-[#145CF2] bg-white p-3.5 shadow-[0_12px_28px_-10px_rgba(20,92,242,0.22)]"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#145CF2] text-white">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div>
                <span className="block text-[8px] font-bold tracking-[0.06em] text-[#145CF2] uppercase">
                  AI Agent • LLM RAG
                </span>
                <strong className="block text-[11.5px] font-bold text-[#111827]">
                  Knowledge Router
                </strong>
              </div>
            </div>
            <span
              className="h-2 w-2 rounded-full bg-[#10B981]"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 text-[9.5px] leading-snug text-[#4B5563]">
            Membaca SOP internal, cek ketersediaan jadwal, &amp; menyusun jawaban
            presisi.
          </p>
        </div>

        <div
          style={{ left: "26.5%", top: "75%", width: "22%" }}
          className="absolute flex items-center gap-2 rounded-[10px] border border-[#E5E7EB] bg-white px-2.5 py-2 shadow-sm"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#EFF6FF] text-[#145CF2]">
            <Database className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <strong className="block truncate text-[10px] font-semibold text-[#111827]">
              Vector DB
            </strong>
            <span className="block truncate text-[8.5px] text-[#6B7280]">
              SOP &amp; Katalog PDF
            </span>
          </div>
        </div>

        <div
          style={{ left: "51%", top: "75%", width: "22%" }}
          className="absolute flex items-center gap-2 rounded-[10px] border border-[#E5E7EB] bg-white px-2.5 py-2 shadow-sm"
        >
          <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#F3F4F6] text-[#374151]">
            <Bot className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <strong className="block truncate text-[10px] font-semibold text-[#111827]">
              Context Memory
            </strong>
            <span className="block truncate text-[8.5px] text-[#6B7280]">
              Sesi Multi-Turn
            </span>
          </div>
        </div>

        <div
          style={{ left: "73.5%", top: "6%", width: "25%" }}
          className="absolute rounded-[11px] border border-[#D1FAE5] bg-white p-3 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#ECFDF5] text-[#059669]">
              <MessageSquareText className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block text-[8px] font-bold text-[#059669] uppercase">
                Auto-Reply
              </span>
              <strong className="block truncate text-[10.5px] font-semibold text-[#111827]">
                Balas WA Instan
              </strong>
            </div>
          </div>
          <p className="mt-1.5 text-[9px] text-[#4B5563]">
            74% pertanyaan berulang selesai &lt; 2 dtk
          </p>
        </div>

        <div
          style={{ left: "73.5%", top: "53%", width: "25%" }}
          className="absolute rounded-[11px] border border-[#DBEAFE] bg-white p-3 shadow-sm"
        >
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#EFF6FF] text-[#145CF2]">
              <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block text-[8px] font-bold text-[#145CF2] uppercase">
                Action
              </span>
              <strong className="block truncate text-[10.5px] font-semibold text-[#111827]">
                Booking &amp; CRM
              </strong>
            </div>
          </div>
          <p className="mt-1.5 text-[9px] text-[#4B5563]">
            Sinkron jadwal &amp; eskalasi tim admin
          </p>
        </div>
      </div>

      {/* Mobile vertical n8n node & curved SVG fork flow (zero enclosing box) */}
      <div className="flex flex-col items-stretch sm:hidden">
        <div className="rounded-[11px] border border-[#D1D5DB] bg-white p-3 shadow-sm">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] bg-[#ECFDF5] text-[#059669]">
              <Webhook className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
            <div className="min-w-0">
              <span className="block text-[8.5px] font-bold tracking-[0.06em] text-[#059669] uppercase">
                01 Trigger • WhatsApp Webhook
              </span>
              <p className="mt-0.5 text-[11px] font-semibold text-[#111827]">
                Pesan &amp; dokumen klien masuk real-time
              </p>
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 320 32"
          fill="none"
          className="pointer-events-none block h-[32px] w-full"
          aria-hidden="true"
        >
          <path d="M 160 0 L 160 32" stroke="#CBD5E1" strokeWidth="2.5" />
          <path
            d="M 160 0 L 160 32"
            stroke="#145CF2"
            strokeWidth="2.5"
            className="jk-workflow-line"
          />
          <circle cx="160" cy="3" r="4" fill="#10B981" />
          <circle cx="160" cy="29" r="4" fill="#145CF2" />
        </svg>

        <div className="rounded-[12px] border-2 border-[#145CF2] bg-white p-3.5 shadow-[0_10px_24px_-10px_rgba(20,92,242,0.22)]">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[#145CF2] text-white">
                <Bot className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <span className="block text-[8.5px] font-bold tracking-[0.06em] text-[#145CF2] uppercase">
                  02 AI Knowledge Agent • LLM RAG
                </span>
                <p className="mt-0.5 text-[11.5px] font-bold text-[#111827]">
                  Cocokkan pertanyaan dengan dokumen SOP internal
                </p>
              </div>
            </div>
          </div>
        </div>

        <svg
          viewBox="0 0 320 40"
          fill="none"
          className="pointer-events-none block h-[40px] w-full"
          aria-hidden="true"
        >
          <path
            d="M 160 0 C 160 20, 78 16, 78 40"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <path
            d="M 160 0 C 160 20, 78 16, 78 40"
            stroke="#10B981"
            strokeWidth="2.5"
            className="jk-workflow-line"
          />
          <path
            d="M 160 0 C 160 20, 242 16, 242 40"
            stroke="#CBD5E1"
            strokeWidth="2.5"
          />
          <path
            d="M 160 0 C 160 20, 242 16, 242 40"
            stroke="#145CF2"
            strokeWidth="2.5"
            className="jk-workflow-line"
          />
          <circle cx="160" cy="3" r="4" fill="#145CF2" />
          <circle cx="78" cy="37" r="4" fill="#10B981" />
          <circle cx="242" cy="37" r="4" fill="#145CF2" />
        </svg>

        <div className="grid w-full grid-cols-2 gap-2.5">
          <div className="rounded-[11px] border border-[#D1FAE5] bg-white p-2.5 shadow-sm">
            <div className="flex items-center gap-1.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#ECFDF5] text-[#059669]">
                <MessageSquareText className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="text-[8.5px] font-bold text-[#059669] uppercase">
                Auto-Reply
              </span>
            </div>
            <p className="mt-1.5 text-[10.5px] font-semibold text-[#111827]">
              74% chat terjawab &lt; 2 dtk
            </p>
          </div>
          <div className="rounded-[11px] border border-[#DBEAFE] bg-white p-2.5 shadow-sm">
            <div className="flex items-center gap-1.5">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[6px] bg-[#EFF6FF] text-[#145CF2]">
                <CalendarCheck2 className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="text-[8.5px] font-bold text-[#145CF2] uppercase">
                Booking CRM
              </span>
            </div>
            <p className="mt-1.5 text-[10.5px] font-semibold text-[#111827]">
              Eskalasi &amp; jadwal otomatis
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

function ApiIntegrationVisual() {
  return (
    <div className="relative flex items-end gap-4 pb-1">
      <MacBookProFrame className="min-w-0 flex-1">
        <div className="flex h-full w-full flex-col justify-between bg-[#0F172A] p-6 font-mono text-[#E2E8F0]">
          <div className="flex items-center justify-between border-b border-white/10 pb-3.5">
            <div className="flex items-center gap-2.5">
              <span className="rounded bg-[#145CF2] px-2 py-0.5 font-sans text-[10px] font-bold text-white">
                POST
              </span>
              <span className="text-[13px] text-[#93C5FD]">
                /v1/webhooks/settlement
              </span>
            </div>
            <span className="rounded-full bg-[#10B981]/15 px-3 py-1 font-sans text-[10.5px] font-semibold text-[#34D399]">
              200 OK • 38ms
            </span>
          </div>

          <div className="grid grid-cols-12 items-center gap-5">
            <div className="col-span-8 rounded-[10px] border border-white/10 bg-[#0A0F1E] p-4">
              <pre className="text-[12px] leading-[1.65] text-[#CBD5E1]">
{`{
  "order_id": "INV-JK-2026-0842",
  "payment_type": "qris_dynamic",
  "gross_amount": 2450000,
  "status": "settlement",
  "signature_verified": true
}`}
              </pre>
            </div>
            <div className="col-span-4 space-y-2.5 font-sans">
              {[
                { label: "HMAC-SHA512", sub: "Signature valid" },
                { label: "Idempotency", sub: "No duplicate lock" },
                { label: "WA Receipt", sub: "Sent in 180ms" },
              ].map((step) => (
                <div
                  key={step.label}
                  className="rounded-[8px] border border-white/10 bg-white/5 px-3 py-2"
                >
                  <strong className="block text-[11px] font-semibold text-white">
                    {step.label}
                  </strong>
                  <span className="text-[9.5px] text-[#34D399]">{step.sub}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2 border-t border-white/10 pt-3.5 font-sans text-[11px] text-[#94A3B8]">
            <ShieldCheck
              className="h-4 w-4 shrink-0 text-[#34D399]"
              aria-hidden="true"
            />
            <span>
              Idempotent lock &amp; HMAC-SHA512 signature verified • Midtrans /
              Xendit Ready
            </span>
          </div>
        </div>
      </MacBookProFrame>

      <iphone-16-max
        mode="light"
        className="z-20 hidden aspect-[415/843] w-[138px] shrink-0 drop-shadow-[0_18px_28px_rgba(17,24,39,0.2)] sm:-ml-16 sm:inline-block lg:w-[152px]"
      >
        <ScaledFrameViewport
          virtualWidth={260}
          virtualHeight={528}
          defaultScale={0.55}
          className="bg-white"
        >
          <div className="flex h-full w-full flex-col justify-between px-4 pb-6 pt-12 text-center text-[#111827]">
            <div>
              <span className="text-[10.5px] font-bold tracking-[0.06em] text-[#145CF2] uppercase">
                QRIS Otomatis
              </span>
              <p className="mt-1 text-[11px] text-[#6B7280]">
                Invoice #INV-0842
              </p>

              <div className="mx-auto mt-5 flex h-32 w-32 items-center justify-center rounded-[16px] border border-[#E5E7EB] bg-[#F8FAFC] text-[#111827] shadow-xs">
                <QrCode className="h-24 w-24" aria-hidden="true" />
              </div>

              <strong className="mt-5 block text-[21px] font-bold tracking-tight">
                Rp 2.450.000
              </strong>

              <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-[10.5px] font-semibold text-[#047857]">
                <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                Lunas Real-Time
              </span>
            </div>

            <div className="rounded-[9px] border border-[#E5E7EB] bg-[#F8FAFC] py-2.5 text-[10.5px] font-semibold text-[#374151]">
              Webhook Verified
            </div>
          </div>
        </ScaledFrameViewport>
      </iphone-16-max>
    </div>
  );
}

function UiUxServiceVisual() {
  return (
    <div className="relative flex items-end gap-4 pb-1">
      <MacBookProFrame className="min-w-0 flex-1">
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-6 text-[#111827]">
          <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3.5">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#145CF2]" aria-hidden="true" />
              <span className="text-[14px] font-semibold">
                Design System • Figma Tokens
              </span>
            </div>
            <span className="rounded-full bg-[#EFF6FF] px-3 py-1 text-[10px] font-semibold text-[#145CF2]">
              WCAG AA Compliant
            </span>
          </div>

          <div className="grid grid-cols-4 gap-3">
            <div className="rounded-[10px] bg-[#145CF2] p-3.5 text-white">
              <span className="block text-[9.5px] opacity-80">Primary</span>
              <strong className="mt-1 block text-[12px]">#145CF2</strong>
            </div>
            <div className="rounded-[10px] bg-[#0F172A] p-3.5 text-white">
              <span className="block text-[9.5px] opacity-80">Ink Slate</span>
              <strong className="mt-1 block text-[12px]">#0F172A</strong>
            </div>
            <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-3.5">
              <span className="block text-[9.5px] text-[#64748B]">Surface</span>
              <strong className="mt-1 block text-[12px]">#FFFFFF</strong>
            </div>
            <div className="rounded-[10px] border border-[#E2E8F0] bg-[#F1F5F9] p-3.5">
              <span className="block text-[9.5px] text-[#64748B]">Muted</span>
              <strong className="mt-1 block text-[12px]">#F1F5F9</strong>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-4">
              <span className="block text-[10px] text-[#64748B]">
                Component Library
              </span>
              <strong className="mt-1 block text-[16px] font-bold">
                60+ UI Variants
              </strong>
              <span className="mt-1 block text-[10px] text-[#64748B]">
                Spacing 4pt grid &amp; focus states
              </span>
            </div>
            <div className="rounded-[10px] border border-[#E2E8F0] bg-white p-4">
              <span className="block text-[10px] text-[#64748B]">
                Engineering Handoff
              </span>
              <strong className="mt-1 block text-[16px] font-bold text-[#059669]">
                Auto Layout Ready ✓
              </strong>
              <span className="mt-1 block text-[10px] text-[#64748B]">
                Responsive Desktop &amp; Mobile
              </span>
            </div>
          </div>
        </div>
      </MacBookProFrame>

      <iphone-16-max
        mode="light"
        className="z-20 hidden aspect-[415/843] w-[138px] shrink-0 drop-shadow-[0_18px_28px_rgba(17,24,39,0.2)] sm:-ml-16 sm:inline-block lg:w-[152px]"
      >
        <ScaledFrameViewport
          virtualWidth={260}
          virtualHeight={528}
          defaultScale={0.55}
          className="bg-white"
        >
          <div className="flex h-full w-full flex-col justify-between px-4 pb-6 pt-12 text-[#111827]">
            <div>
              <span className="text-[10px] font-bold tracking-[0.06em] text-[#145CF2] uppercase">
                Mobile Prototype
              </span>
              <p className="mt-1.5 text-[16px] leading-snug font-semibold">
                Alur Onboarding Mitra
              </p>
              <p className="mt-1 text-[10.5px] text-[#6B7280]">
                Interactive flow sebelum coding dimulai
              </p>

              <div className="mt-5 space-y-2.5">
                <div className="rounded-[10px] border border-[#E5E7EB] bg-[#F8FAFC] p-3 text-[11px] font-medium">
                  01. Verifikasi Profil Usaha
                </div>
                <div className="rounded-[10px] border border-[#145CF2] bg-[#EFF6FF] p-3 text-[11px] font-semibold text-[#145CF2]">
                  02. Pilih Paket Layanan
                </div>
                <div className="rounded-[10px] border border-[#E5E7EB] bg-white p-3 text-[11px] text-[#6B7280]">
                  03. Konfirmasi &amp; Live Tracking
                </div>
              </div>
            </div>

            <div className="rounded-[9px] bg-[#145CF2] py-2.5 text-center text-[11px] font-semibold text-white">
              Uji Prototipe
            </div>
          </div>
        </ScaledFrameViewport>
      </iphone-16-max>
    </div>
  );
}

/**
 * Renders the CSS MacBook Pro hardware frame (`mbp-mockup-wrapper`),
 * `@sneas/telephone` mobile hardware frames (`iphone-16-max`, `pixel-9-pro`),
 * and a box-free n8n-style AI workflow diagram.
 */
export function ServiceShowcaseVisuals({
  variant,
  size = "compact",
}: {
  variant: ServiceShowcaseVariant;
  size?: "compact" | "hero";
}) {
  useTelephoneFrames();

  switch (variant) {
    case "website":
      return <WebsiteServiceVisual />;
    case "erp":
      return <ErpServiceVisual />;
    case "mobile":
      return <MobileServiceVisual size={size} />;
    case "ai":
      return <AiWorkflowVisual />;
    case "api":
      return <ApiIntegrationVisual />;
    case "uiux":
      return <UiUxServiceVisual />;
  }
}
