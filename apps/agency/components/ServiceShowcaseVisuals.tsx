"use client";

import Image from "next/image";
import { type ReactNode, useEffect } from "react";
import {
  Bot,
  CalendarCheck2,
  CheckCircle2,
  Database,
  MapPin,
  MessageSquareText,
  QrCode,
  ShieldCheck,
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
              <div className="display-frame">{children}</div>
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
        <div className="flex h-full w-full flex-col justify-between bg-white p-3 sm:p-4">
          <div className="flex items-center justify-between border-b border-[#F1F5F9] pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-[3px] bg-[#145CF2]" />
              <span className="text-[10px] font-bold text-[#111827] sm:text-[11px]">
                JuruKode Web
              </span>
            </div>
            <div className="flex items-center gap-2 text-[8.5px] font-medium text-[#6B7280]">
              <span>Produk</span>
              <span>Harga</span>
              <span className="rounded bg-[#145CF2] px-2 py-0.5 font-semibold text-white">
                Konsultasi
              </span>
            </div>
          </div>

          <div className="rounded-[8px] bg-[#0A0B0E] p-2.5 text-white sm:p-3">
            <span className="block text-[7.5px] font-semibold tracking-[0.06em] text-[#60A5FA] uppercase">
              jurukode.id • NEXT.JS SSR • CORE WEB VITALS 99
            </span>
            <p className="mt-1 text-[11px] leading-snug font-semibold sm:text-[13px]">
              Website Bisnis &amp; Katalog Order Otomatis
            </p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              <span className="rounded bg-[#145CF2] px-2 py-0.5 text-[8px] font-semibold text-white">
                Order via WhatsApp
              </span>
              <span className="rounded bg-white/10 px-2 py-0.5 text-[8px] font-medium text-[#E5E7EB]">
                LCP 1.1 Detik
              </span>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
            {[
              { label: "SEO Score", val: "99 / 100" },
              { label: "Konversi WA", val: "+2,4x" },
              { label: "Uptime SLA", val: "99,9%" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-[6px] border border-[#ECEEF2] bg-[#F8FAFC] p-1.5 sm:p-2"
              >
                <span className="block text-[7.5px] text-[#6B7280]">{stat.label}</span>
                <strong className="mt-0.5 block text-[10px] font-bold text-[#111827]">
                  {stat.val}
                </strong>
              </div>
            ))}
          </div>
        </div>
      </MacBookProFrame>

      <iphone-16-max
        mode="dark"
        className="z-20 hidden aspect-[415/843] w-[132px] shrink-0 drop-shadow-[0_18px_28px_rgba(17,24,39,0.22)] sm:-ml-16 sm:inline-block lg:w-[140px]"
      >
        <div className="h-full w-full bg-[#145CF2] pt-[15%]">
          <Image
            src="/images/services/ui-mobile-2-client-portal.png"
            alt="Tampilan mobile website dan katalog paket JuruKode"
            width={1080}
            height={1920}
            className="block h-full w-full bg-white object-cover object-top"
          />
        </div>
      </iphone-16-max>
    </div>
  );
}

function ErpServiceVisual() {
  return (
    <div className="relative flex items-end gap-4 pb-1">
      <MacBookProFrame className="min-w-0 flex-1">
        <Image
          src="/images/services/ui-laptop-1-erp-dashboard.png"
          alt="Dashboard ERP multi-gudang dan rekonsiliasi QRIS real-time"
          width={2560}
          height={1440}
          className="block h-full w-full object-cover object-top"
        />
      </MacBookProFrame>

      <pixel-9-pro
        mode="light"
        className="z-20 hidden aspect-[300/625] w-[132px] shrink-0 drop-shadow-[0_18px_28px_rgba(17,24,39,0.22)] sm:-ml-16 sm:inline-block lg:w-[140px]"
      >
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] px-2.5 pb-5 pt-7 text-[#111827]">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-[8px] font-bold text-[#145CF2] uppercase">
                ERP Approval
              </span>
              <span className="rounded-full bg-[#ECFDF5] px-1.5 py-0.5 text-[7px] font-semibold text-[#047857]">
                Live
              </span>
            </div>
            <div className="mt-2 rounded-[8px] border border-[#E5E7EB] bg-white p-2">
              <span className="block text-[7.5px] text-[#6B7280]">
                PO #2048 • Surabaya
              </span>
              <strong className="mt-0.5 block text-[10px] font-bold">
                Rp 48.200.000
              </strong>
              <span className="mt-1 inline-flex items-center gap-1 text-[7.5px] font-semibold text-[#059669]">
                <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
                Disetujui Direktur
              </span>
            </div>
            <div className="mt-2 rounded-[8px] bg-[#0A0B0E] p-2 text-white">
              <span className="block text-[7.5px] text-[#9CA3AF]">
                Surat Jalan #SJ-881
              </span>
              <strong className="mt-0.5 block text-[9px] font-semibold">
                8 Gudang Tersinkron
              </strong>
            </div>
          </div>
          <div className="rounded-[6px] bg-[#145CF2] py-1.5 text-center text-[8px] font-semibold text-white">
            Terbitkan Surat Jalan
          </div>
        </div>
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
        <div
          className={`flex h-full w-full flex-col justify-between bg-[#F8FAFC] text-[#111827] ${
            isHero
              ? "px-2 pb-4 pt-6 sm:px-3.5 sm:pb-6 sm:pt-9"
              : "px-2 pb-3.5 pt-6 sm:px-3 sm:pb-5 sm:pt-8"
          }`}
        >
          <div>
            <div className="flex items-center justify-between gap-1">
              <span className="truncate text-[8.5px] font-bold sm:text-[10px]">
                JuruKode Fleet
              </span>
              <span className="shrink-0 rounded-full bg-[#EFF6FF] px-1.5 py-0.5 text-[6.5px] font-semibold text-[#145CF2] sm:px-2 sm:text-[7.5px]">
                Sync
              </span>
            </div>

            <div className="mt-2 rounded-[8px] bg-[#145CF2] p-2 text-white sm:mt-2.5 sm:rounded-[10px] sm:p-2.5">
              <span className="block text-[6.5px] text-white/80 uppercase sm:text-[7.5px]">
                Rute Hari Ini • Kurir #04
              </span>
              <strong className="mt-0.5 block text-[10px] font-bold sm:text-[11.5px]">
                14 / 16 Pengiriman
              </strong>
              <div className="mt-1.5 h-1 w-full overflow-hidden rounded-full bg-white/25 sm:mt-2 sm:h-1.5">
                <div className="h-full w-[86%] rounded-full bg-white" />
              </div>
            </div>

            <div className="mt-2 space-y-1 sm:mt-2.5 sm:space-y-1.5">
              <div className="flex items-center gap-1.5 rounded-[7px] border border-[#E5E7EB] bg-white p-1.5 sm:gap-2 sm:rounded-[8px] sm:p-2">
                <MapPin className="h-3 w-3 shrink-0 text-[#145CF2] sm:h-3.5 sm:w-3.5" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block truncate text-[7.5px] font-semibold sm:text-[8.5px]">
                    Check-in GPS Valid
                  </span>
                  <span className="block truncate text-[6.5px] text-[#6B7280] sm:text-[7px]">
                    Kemang • -6.2607
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1.5 rounded-[7px] border border-[#E5E7EB] bg-white p-1.5 sm:gap-2 sm:rounded-[8px] sm:p-2">
                <CheckCircle2
                  className="h-3 w-3 shrink-0 text-[#059669] sm:h-3.5 sm:w-3.5"
                  aria-hidden="true"
                />
                <div className="min-w-0">
                  <span className="block truncate text-[7.5px] font-semibold sm:text-[8.5px]">
                    Foto &amp; Tanda Tangan
                  </span>
                  <span className="block truncate text-[6.5px] text-[#6B7280] sm:text-[7px]">
                    Mode Offline ✓
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[6px] bg-[#0A0B0E] py-1 text-center text-[7px] font-semibold text-white sm:rounded-[7px] sm:py-1.5 sm:text-[8px]">
            Scan Barcode Paket
          </div>
        </div>
      </iphone-16-max>

      <pixel-9-pro
        mode="dark"
        className={`inline-block aspect-[300/625] shrink-0 drop-shadow-[0_22px_34px_rgba(17,24,39,0.28)] ${
          isHero
            ? "w-[45%] max-w-[160px] sm:w-[216px] sm:max-w-none"
            : "w-[45%] max-w-[150px] sm:w-[176px] sm:max-w-none"
        }`}
      >
        <div
          className={`flex h-full w-full flex-col justify-between bg-[#0A0B0E] text-white ${
            isHero
              ? "px-2 pb-4 pt-6 sm:px-3 sm:pb-6 sm:pt-8"
              : "px-2 pb-3.5 pt-5.5 sm:px-2.5 sm:pb-5 sm:pt-7"
          }`}
        >
          <div>
            <div className="flex items-center justify-between border-b border-white/10 pb-1.5 sm:pb-2">
              <span className="truncate text-[8px] font-bold sm:text-[9.5px]">
                Order &amp; Resi WA
              </span>
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#10B981] sm:h-2 sm:w-2" />
            </div>

            <div className="mt-2 space-y-1.5 text-[7px] leading-snug sm:mt-2.5 sm:space-y-2 sm:text-[8px]">
              <div className="rounded-[7px] bg-[#1F2937] p-1.5 text-[#E5E7EB] sm:rounded-[8px] sm:p-2">
                <span className="block font-semibold text-[#60A5FA]">
                  Pelanggan • PT Karya
                </span>
                Status pengiriman PO #842 sudah sampai di cabang?
              </div>
              <div className="rounded-[7px] bg-[#145CF2] p-1.5 text-white sm:rounded-[8px] sm:p-2">
                <span className="block font-semibold">Notifikasi Otomatis</span>
                Sudah diterima &amp; ditandatangani (Geo-tag ✓).
              </div>
              <div className="rounded-[7px] border border-white/10 bg-white/5 p-1.5 sm:rounded-[8px] sm:p-2">
                <span className="block text-[6.5px] text-[#9CA3AF] sm:text-[7.5px]">
                  Sinkronisasi Cloud
                </span>
                <strong className="block text-[7.5px] text-[#34D399] sm:text-[9px]">
                  99,4% Akurasi
                </strong>
              </div>
            </div>
          </div>

          <div className="rounded-[6px] bg-white/10 py-1 text-center text-[7px] font-medium text-[#E5E7EB] sm:py-1.5 sm:text-[8px]">
            Android &amp; iOS Ready
          </div>
        </div>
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
            <span className="h-2 w-2 rounded-full bg-[#10B981]" aria-hidden="true" />
          </div>
          <p className="mt-2 text-[9.5px] leading-snug text-[#4B5563]">
            Membaca SOP internal, cek ketersediaan jadwal, &amp; menyusun jawaban presisi.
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
                  Cocokkan SOP, Vector DB &amp; Jadwal
                </p>
              </div>
            </div>
            <span className="h-2 w-2 shrink-0 rounded-full bg-[#10B981]" aria-hidden="true" />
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
        <div className="flex h-full w-full flex-col justify-between bg-[#0A0B0E] p-3 font-mono text-[9.5px] leading-[1.55] text-[#E5E7EB] sm:p-4 sm:text-[10.5px]">
          <div className="flex items-center justify-between border-b border-white/10 pb-2">
            <span className="truncate text-[#93C5FD]">
              POST /v1/webhooks/settlement
            </span>
            <span className="shrink-0 rounded-full bg-[#10B981]/20 px-2 py-0.5 font-sans text-[8.5px] font-semibold text-[#34D399]">
              200 OK • 38ms
            </span>
          </div>
          <pre className="my-auto overflow-hidden text-[9px] text-[#CBD5E1] sm:text-[10px]">
{`{
  "order_id": "INV-JK-2026-0842",
  "payment_type": "qris_dynamic",
  "gross_amount": 2450000,
  "status": "settlement",
  "signature_verified": true
}`}
          </pre>
          <div className="flex items-center gap-2 border-t border-white/10 pt-2 font-sans text-[9px] text-[#9CA3AF]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#34D399]" aria-hidden="true" />
            <span className="truncate">
              Idempotent lock &amp; HMAC-SHA512 signature verified
            </span>
          </div>
        </div>
      </MacBookProFrame>

      <iphone-16-max
        mode="light"
        className="z-20 hidden aspect-[415/843] w-[134px] shrink-0 drop-shadow-[0_18px_28px_rgba(17,24,39,0.22)] sm:-ml-16 sm:inline-block lg:w-[142px]"
      >
        <div className="flex h-full w-full flex-col justify-between bg-white px-2.5 pb-5 pt-8 text-center text-[#111827]">
          <div>
            <span className="text-[8px] font-bold tracking-[0.06em] text-[#145CF2] uppercase">
              QRIS Otomatis
            </span>
            <div className="mx-auto mt-2.5 flex h-16 w-16 items-center justify-center rounded-[10px] border border-[#E5E7EB] bg-[#F8FAFC] text-[#111827]">
              <QrCode className="h-11 w-11" aria-hidden="true" />
            </div>
            <strong className="mt-2.5 block text-[12px] font-bold">
              Rp 2.450.000
            </strong>
            <span className="mt-1 inline-flex items-center gap-1 rounded-full bg-[#ECFDF5] px-2 py-0.5 text-[7.5px] font-semibold text-[#047857]">
              <CheckCircle2 className="h-2.5 w-2.5" aria-hidden="true" />
              Lunas Real-Time
            </span>
          </div>
          <div className="rounded-[6px] bg-[#F3F4F6] py-1.5 text-[7.5px] font-medium text-[#4B5563]">
            Webhook Verified
          </div>
        </div>
      </iphone-16-max>
    </div>
  );
}

function UiUxServiceVisual() {
  return (
    <div className="relative flex items-end gap-4 pb-1">
      <MacBookProFrame className="min-w-0 flex-1">
        <div className="flex h-full w-full flex-col justify-between bg-[#F8FAFC] p-3 text-[#111827] sm:p-4">
          <div className="flex items-center justify-between border-b border-[#E5E7EB] pb-2">
            <span className="text-[10px] font-bold">
              Design System • Figma Tokens
            </span>
            <span className="rounded-full bg-[#EFF6FF] px-2 py-0.5 text-[8px] font-semibold text-[#145CF2]">
              WCAG AA
            </span>
          </div>

          <div className="grid grid-cols-4 gap-1.5">
            <div className="rounded-[6px] bg-[#145CF2] p-2 text-white">
              <span className="block text-[7.5px] opacity-80">Primary</span>
              <strong className="text-[8.5px]">#145CF2</strong>
            </div>
            <div className="rounded-[6px] bg-[#0A0B0E] p-2 text-white">
              <span className="block text-[7.5px] opacity-80">Ink Dark</span>
              <strong className="text-[8.5px]">#0A0B0E</strong>
            </div>
            <div className="rounded-[6px] border border-[#E5E7EB] bg-white p-2">
              <span className="block text-[7.5px] text-[#6B7280]">Surface</span>
              <strong className="text-[8.5px]">#FFFFFF</strong>
            </div>
            <div className="rounded-[6px] border border-[#E5E7EB] bg-[#F3F4F6] p-2">
              <span className="block text-[7.5px] text-[#6B7280]">Muted</span>
              <strong className="text-[8.5px]">#F3F4F6</strong>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div className="rounded-[7px] border border-[#E5E7EB] bg-white p-2">
              <span className="block text-[7.5px] text-[#6B7280]">
                Component Library
              </span>
              <strong className="mt-0.5 block text-[10px]">
                60+ UI Variants
              </strong>
            </div>
            <div className="rounded-[7px] border border-[#E5E7EB] bg-white p-2">
              <span className="block text-[7.5px] text-[#6B7280]">
                Dev Handoff
              </span>
              <strong className="mt-0.5 block text-[10px] text-[#059669]">
                Auto Layout Ready ✓
              </strong>
            </div>
          </div>
        </div>
      </MacBookProFrame>

      <iphone-16-max
        mode="light"
        className="z-20 hidden aspect-[415/843] w-[132px] shrink-0 drop-shadow-[0_18px_28px_rgba(17,24,39,0.22)] sm:-ml-16 sm:inline-block lg:w-[140px]"
      >
        <div className="flex h-full w-full flex-col justify-between bg-white px-2.5 pb-5 pt-8 text-[#111827]">
          <div>
            <span className="text-[7.5px] font-bold text-[#145CF2] uppercase">
              Mobile Prototype
            </span>
            <p className="mt-1 text-[10px] font-bold leading-snug">
              Alur Onboarding Mitra
            </p>
            <div className="mt-2 space-y-1.5">
              <div className="rounded-[6px] border border-[#E5E7EB] bg-[#F8FAFC] p-1.5 text-[8px] font-medium">
                01. Verifikasi Profil Usaha
              </div>
              <div className="rounded-[6px] border border-[#145CF2] bg-[#EFF6FF] p-1.5 text-[8px] font-semibold text-[#145CF2]">
                02. Pilih Paket Layanan
              </div>
            </div>
          </div>
          <div className="rounded-[6px] bg-[#145CF2] py-1.5 text-center text-[8px] font-semibold text-white">
            Uji Prototipe
          </div>
        </div>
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
