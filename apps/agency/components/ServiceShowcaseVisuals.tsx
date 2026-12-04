"use client";

import { memo, type ReactNode, useEffect, useRef, useState } from "react";
import {
  Bot,
  CalendarCheck2,
  Database,
  Layers,
  MessageSquareText,
  Webhook,
} from "lucide-react";

export type ServiceShowcaseVariant =
  | "website"
  | "erp"
  | "mobile"
  | "ai"
  | "api"
  | "uiux";

let telephoneFramePromise: Promise<unknown> | null = null;

function useTelephoneFrames() {
  useEffect(() => {
    if (!telephoneFramePromise) {
      telephoneFramePromise = import("@sneas/telephone");
    }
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

    let rafId = 0;
    const applyWidth = (width: number) => {
      if (width <= 0) return;
      const next = width / virtualWidth;
      setScale((prev) => (Math.abs(prev - next) < 0.002 ? prev : next));
    };

    applyWidth(el.clientWidth);

    const observer = new ResizeObserver((entries) => {
      const width = entries[0]?.contentRect.width ?? el.clientWidth;
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => applyWidth(width));
    });
    observer.observe(el);

    return () => {
      cancelAnimationFrame(rafId);
      observer.disconnect();
    };
  }, [virtualWidth]);

  return (
    <div
      ref={containerRef}
      style={{ contain: "layout style paint" }}
      className={`relative h-full w-full overflow-hidden ${className}`}
    >
      <div
        style={{
          width: virtualWidth,
          height: virtualHeight,
          transform: `scale(${scale})`,
          transformOrigin: "top left",
          willChange: "transform",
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

const UPFLUENCE_CREATOR_CARDS = [
  {
    id: "media-card-1",
    src: "https://images.unsplash.com/photo-1506869640319-fe1a24fd76dc?auto=format&fit=crop&w=800&q=80",
    fallbackSrc: "https://placehold.co/650x830/2F6FA3/FFFFFF?text=Creator+1",
    alt: "Young friends enjoying a road trip outdoors under a blue sky",
    desktopShapeClass: "rounded-[10px]",
    mobileShapeClass: "rounded-[10px]",
    gradientClass:
      "bg-[linear-gradient(160deg,#2F6FA3_0%,#5B8DB3_45%,#A98B6F_78%,#594433_100%)]",
  },
  {
    id: "media-card-2",
    src: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80",
    fallbackSrc: "https://placehold.co/650x830/3CA2E8/FFFFFF?text=Creator+2",
    alt: "Young women wearing sunglasses outdoors under a bright sky",
    desktopShapeClass: "rounded-full",
    mobileShapeClass: "rounded-full",
    gradientClass:
      "bg-[linear-gradient(170deg,#3CA2E8_0%,#71BFF2_48%,#C5A892_78%,#547F6B_100%)]",
  },
  {
    id: "media-card-3",
    src: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80",
    fallbackSrc: "https://placehold.co/650x830/C86A3B/FFFFFF?text=Creator+3",
    alt: "Two laughing friends looking at a smartphone together",
    desktopShapeClass: "rounded-[10px]",
    mobileShapeClass: "rounded-[10px]",
    gradientClass:
      "bg-[linear-gradient(155deg,#8EA4BA_0%,#A4B3C2_38%,#C86A3B_74%,#8F4526_100%)]",
  },
  {
    id: "media-card-4",
    src: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=800&q=80",
    fallbackSrc: "https://placehold.co/650x830/5BA7D8/FFFFFF?text=Creator+4",
    alt: "Group of friends gathered together outdoors against a blue sky",
    desktopShapeClass: "rounded-full",
    mobileShapeClass: "rounded-full",
    gradientClass:
      "bg-[linear-gradient(180deg,#5BA7D8_0%,#8DC3E4_45%,#A0B9C8_76%,#6B5A4E_100%)]",
  },
] as const;

const UPFLUENCE_NAV_ITEMS = [
  "(ABOUT)",
  "(CASES)",
  "(CREATORS)",
  "(CAREERS)",
  "(BLOG)",
] as const;

const UPFLUENCE_ANTON_STYLE = {
  fontFamily: "var(--font-anton), Anton, Impact, sans-serif",
};

const UPFLUENCE_DM_SANS_STYLE = {
  fontFamily: "var(--font-dm-sans), 'DM Sans', sans-serif",
};

function UpfluenceCreatorMediaCard({
  card,
  shapeClass,
}: {
  card: (typeof UPFLUENCE_CREATOR_CARDS)[number];
  shapeClass: string;
}) {
  const [imgStage, setImgStage] = useState<"primary" | "fallback" | "hidden">(
    "primary",
  );
  const activeSrc = imgStage === "primary" ? card.src : card.fallbackSrc;

  return (
    <figure
      data-ui={card.id}
      className={`relative aspect-[325/415] w-full overflow-hidden ${shapeClass} ${card.gradientClass}`}
    >
      {imgStage !== "hidden" && (
        /* External photography inside mockup hardware frame with multi-stage fallback */
        /* eslint-disable-next-line @next/next/no-img-element */
        <img
          src={activeSrc}
          alt={card.alt}
          loading="eager"
          decoding="async"
          className="h-full w-full object-cover"
          onError={() =>
            setImgStage((prev) => (prev === "primary" ? "fallback" : "hidden"))
          }
        />
      )}
    </figure>
  );
}

function WebsiteServiceVisual() {
  return (
    <div className="relative flex items-end gap-4 pb-1">
      <MacBookProFrame className="min-w-0 flex-1">
        <div
          style={UPFLUENCE_DM_SANS_STYLE}
          className="flex h-full w-full flex-col bg-[#F6F7F0] antialiased"
        >
          <div className="flex h-full w-full flex-col bg-[linear-gradient(180deg,#0086EB_0%,#1494EE_28%,#6AC1F7_52%,#D6EEFC_74%,#F6F7F0_94%,#F6F7F0_100%)] px-6 pt-3.5 pb-2.5">
            {/* Top 3-Column Navigation Bar */}
            <header className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
              <span
                style={UPFLUENCE_ANTON_STYLE}
                className="justify-self-start text-[13px] leading-none font-normal tracking-[0.01em] text-white uppercase"
              >
                UPFLUENCE
              </span>

              <div className="flex items-center justify-center gap-2.5">
                {UPFLUENCE_NAV_ITEMS.map((label) => (
                  <span
                    key={label}
                    className="text-[5.5px] leading-none font-medium tracking-[0.03em] text-white/90 uppercase"
                  >
                    {label}
                  </span>
                ))}
              </div>

              <div className="justify-self-end">
                <span className="inline-flex items-center justify-center rounded-[3px] bg-white px-3.5 py-1.5 text-[5.5px] leading-none font-bold tracking-[0.03em] text-[#141414] uppercase shadow-[0_1px_4px_rgba(0,0,0,0.06)]">
                  START GROWING
                </span>
              </div>
            </header>

            {/* Centered Display Hero Copy & Vermilion CTA */}
            <div className="mt-5 flex flex-1 flex-col items-center text-center">
              <h4
                style={UPFLUENCE_ANTON_STYLE}
                className="text-[48px] leading-[0.94] font-normal tracking-[0.005em] text-white uppercase"
              >
                <span className="block">WE GROW CREATORS,</span>
                <span className="block">NOT JUST NUMBERS</span>
              </h4>

              <p className="mt-2.5 max-w-[260px] text-[7.5px] leading-[1.4] font-normal text-white/90">
                From first uploads to millions of views — we help you
                <br />
                scale your content and turn it into a real business
              </p>

              <div className="mt-3">
                <span className="inline-flex h-[25px] w-[104px] items-center justify-center rounded-[4px] bg-[#FF3B00] text-[5.5px] leading-none font-bold tracking-[0.04em] text-white uppercase shadow-[0_3px_10px_rgba(255,59,0,0.22)]">
                  START GROWING
                </span>
              </div>

              {/* 4-Column Alternating Rounded Rectangle & Vertical Oval Strip */}
              <div className="mt-4 grid w-full grid-cols-4 gap-2.5">
                {UPFLUENCE_CREATOR_CARDS.map((card) => (
                  <UpfluenceCreatorMediaCard
                    key={card.id}
                    card={card}
                    shapeClass={card.desktopShapeClass}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </MacBookProFrame>

      <iphone-16-max
        mode="light"
        className="z-20 hidden aspect-[415/843] w-[138px] shrink-0 drop-shadow-[0_12px_16px_rgba(17,24,39,0.18)] sm:-ml-16 sm:inline-block lg:w-[152px]"
      >
        <ScaledFrameViewport
          virtualWidth={260}
          virtualHeight={528}
          defaultScale={0.55}
          className="bg-[#F6F7F0]"
        >
          <div
            style={UPFLUENCE_DM_SANS_STYLE}
            className="flex h-full w-full flex-col bg-[linear-gradient(180deg,#0086EB_0%,#1494EE_28%,#6AC1F7_52%,#D6EEFC_74%,#F6F7F0_94%,#F6F7F0_100%)] px-3.5 pt-9 pb-3 text-center antialiased"
          >
            {/* Compact Mobile Upfluence Header */}
            <div className="flex items-center justify-between gap-2">
              <span
                style={UPFLUENCE_ANTON_STYLE}
                className="text-[15px] leading-none font-normal tracking-[0.01em] text-white uppercase"
              >
                UPFLUENCE
              </span>
              <span className="inline-flex items-center justify-center rounded-[4px] bg-white px-2.5 py-1.5 text-[6px] leading-none font-bold tracking-[0.03em] text-[#141414] uppercase shadow-xs">
                START GROWING
              </span>
            </div>

            {/* Mobile Centered Display Hero Copy */}
            <div className="mt-4 flex flex-1 flex-col items-center">
              <p
                style={UPFLUENCE_ANTON_STYLE}
                className="text-[25px] leading-[0.94] font-normal tracking-[0.005em] text-white uppercase"
              >
                <span className="block">WE GROW CREATORS,</span>
                <span className="block">NOT JUST NUMBERS</span>
              </p>

              <p className="mt-2 px-1 text-[8px] leading-[1.4] text-white/90">
                From first uploads to millions of views — we help you scale your
                content and turn it into a real business
              </p>

              <div className="mt-3">
                <span className="inline-flex h-[28px] w-[124px] items-center justify-center rounded-[5px] bg-[#FF3B00] text-[6.5px] leading-none font-bold tracking-[0.04em] text-white uppercase shadow-[0_4px_12px_rgba(255,59,0,0.24)]">
                  START GROWING
                </span>
              </div>

              {/* 2x2 Creator Showcase Grid */}
              <div className="mt-3.5 grid w-full grid-cols-2 gap-2">
                {UPFLUENCE_CREATOR_CARDS.map((card) => (
                  <UpfluenceCreatorMediaCard
                    key={`mobile-${card.id}`}
                    card={card}
                    shapeClass={card.mobileShapeClass}
                  />
                ))}
              </div>
            </div>
          </div>
        </ScaledFrameViewport>
      </iphone-16-max>
    </div>
  );
}

const CX_ERP_NAV_PILLS = [
  "Features",
  "Solutions",
  "Integrations",
  "Pricing",
  "FAQs",
] as const;

const CX_ERP_RECENT_SALES = [
  {
    code: "AS",
    name: "Ayur Shampoo",
    qty: "Qt. 2",
    date: "12 Jan",
    price: "₹399",
    thumbClass: "bg-[linear-gradient(135deg,#F7EFE4_0%,#E6D2B5_100%)] text-[#7C5A33]",
  },
  {
    code: "CD",
    name: "Cosmo Delight",
    qty: "Qt. 20",
    date: "12 Jan",
    price: "₹3999",
    thumbClass: "bg-[linear-gradient(135deg,#FAF1D6_0%,#DFBF7A_100%)] text-[#7A591C]",
  },
  {
    code: "NK",
    name: "Natura Kumkuma",
    qty: "Qt. 3",
    date: "11 Jan",
    price: "₹764",
    thumbClass: "bg-[linear-gradient(135deg,#F3E6DE_0%,#C89C84_100%)] text-[#6A3E2A]",
  },
] as const;

function CxBrandBadge({ className = "h-5 w-[36px]" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 72 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-label="CX"
    >
      <path d="M11 8L70 1L60 39H3L11 8Z" fill="#FFFFFF" />
      <text
        x="13"
        y="30"
        fill="#1644E8"
        fontFamily="Plus Jakarta Sans, sans-serif"
        fontSize="22"
        fontWeight="800"
        letterSpacing="-0.04em"
      >
        CX
      </text>
    </svg>
  );
}

function CxArrowUpRightIcon({ className = "h-2.5 w-2.5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M4.5 11.5L11.5 4.5" />
      <path d="M5.5 4.5H11.5V10.5" />
    </svg>
  );
}

function ErpServiceVisual() {
  return (
    <div className="relative flex items-end gap-4 pb-1">
      <MacBookProFrame className="min-w-0 flex-1">
        <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#1644E8] text-white antialiased">
          {/* Faint Translucent Square Grid Overlay */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:38px_38px] [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.85)_0%,rgba(0,0,0,0.35)_55%,transparent_80%)]"
          />
          {/* Subtle Floating Blue Geometric Shapes */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[62px] left-[25.5%] h-4 w-4 rounded-[3px] bg-[linear-gradient(180deg,rgba(96,155,255,0.38)_0%,rgba(22,68,232,0.08)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[48px] left-[41%] h-8 w-8 rounded-full bg-[radial-gradient(circle_at_35%_35%,rgba(45,105,255,0.55)_0%,rgba(13,44,175,0.22)_100%)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[186px] left-[31%] h-8 w-8 rounded-[4px] bg-[linear-gradient(180deg,rgba(90,152,255,0.38)_0%,rgba(16,52,200,0.14)_100%)]"
          />

          <div className="relative z-10 flex h-full w-full flex-col px-6 pt-3.5">
            {/* Top Navigation Bar */}
            <header className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-4">
                <CxBrandBadge className="h-[18px] w-[32px] shrink-0" />
                <div className="flex items-center gap-1.5">
                  {CX_ERP_NAV_PILLS.map((label, idx) => (
                    <span
                      key={label}
                      className={`rounded-full border px-2 py-0.5 text-[6px] leading-none ${
                        idx === 0
                          ? "border-white/25 bg-white/22 font-medium text-white"
                          : "border-white/15 font-normal text-white/75"
                      }`}
                    >
                      {label}
                    </span>
                  ))}
                </div>
              </div>

              <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-white/40 px-2.5 py-1 text-[6px] leading-none font-medium text-white">
                <span>Get Started</span>
                <CxArrowUpRightIcon className="h-2 w-2" />
              </span>
            </header>

            {/* Hero Copy & Action Row */}
            <div className="mt-4">
              <p className="text-[7.5px] leading-none font-normal tracking-[-0.01em] text-white/75">
                Next-Gen ERP System
              </p>
              <h4 className="mt-2 text-[23px] leading-[1.15] font-medium tracking-[-0.02em] text-white">
                <span className="block">Transform Your Organisation With</span>
                <span className="block">Our Cutting-Edge ERP System</span>
              </h4>

              <div className="mt-3 grid grid-cols-[1fr_1.15fr] items-center gap-4">
                <div>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1.5 text-[7px] leading-none font-medium text-[#1644E8] shadow-[0_4px_12px_rgba(9,28,118,0.18)]">
                    <span>Get Started</span>
                    <CxArrowUpRightIcon className="h-2 w-2" />
                  </span>
                </div>
                <p className="max-w-[195px] text-[6.8px] leading-[1.45] font-normal text-white/70">
                  Say good bye to the Spreadsheets and manual data entry
                  applications.
                </p>
              </div>
            </div>

            {/* Translucent Showcase Frame & Embedded ERP Dashboard */}
            <div className="relative mt-4 flex flex-1 flex-col rounded-t-[10px] border-x border-t border-white/15 bg-white/14 px-4 pt-4">
              <span
                aria-hidden="true"
                className="absolute top-1.5 right-1.5 inline-flex h-4 w-4 items-center justify-center rounded-full border border-white/20 bg-white/16 text-white"
              >
                <CxArrowUpRightIcon className="h-2 w-2" />
              </span>

              <div className="flex flex-1 overflow-hidden rounded-t-[10px] bg-[#F8F9FC] text-[#111827] shadow-[0_12px_30px_rgba(11,30,115,0.22)]">
                {/* Left Vertical Sidebar Rail */}
                <aside className="flex w-[40px] shrink-0 flex-col items-center border-r border-[#EDF0F6] bg-white pt-3 pb-2">
                  <svg
                    className="mb-3 h-3.5 w-3.5"
                    viewBox="0 0 28 28"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="14" cy="14" r="13" fill="#DDE6FF" />
                    <path
                      d="M14 1A13 13 0 0 0 4.8 23.2L23.2 4.8A12.95 12.95 0 0 0 14 1Z"
                      fill="#1D4ED8"
                    />
                  </svg>

                  <div className="flex w-full flex-col items-center gap-2.5 px-1">
                    <div className="flex w-full flex-col items-center gap-0.5 rounded-[5px] bg-[#F1F4FA] py-1.5 text-[#1E293B]">
                      <span className="text-[5.5px] leading-none font-semibold">
                        Home
                      </span>
                    </div>
                    <div className="relative flex flex-col items-center text-[#94A3B8]">
                      <span className="text-[5.5px] leading-none font-medium">
                        Sales
                      </span>
                      <span className="mt-0.5 inline-flex h-2.5 items-center justify-center rounded-full bg-[#1D4ED8] px-1 text-[4.5px] leading-none font-bold text-white">
                        12
                      </span>
                    </div>
                    <span className="text-[5.5px] leading-none font-medium text-[#94A3B8]">
                      Products
                    </span>
                  </div>
                </aside>

                {/* Main Dashboard Area */}
                <div className="min-w-0 flex-1 px-4 pt-3 pb-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10.5px] leading-none font-bold tracking-[-0.02em] text-[#111827]">
                      Dashboard
                    </span>
                    <div className="flex items-center gap-2">
                      <span className="rounded-full border border-[#EAEEF5] bg-white px-2 py-0.5 text-[5.5px] font-medium text-[#475569]">
                        January 2023 ⌄
                      </span>
                      <div className="inline-flex items-center gap-1">
                        <span className="text-[5.5px] font-semibold text-[#1E3A8A]">
                          Add Products
                        </span>
                        <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-[#1644E8] text-[8px] font-bold text-white">
                          +
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* 2-Column Card Grid */}
                  <div className="mt-2.5 grid grid-cols-[1.42fr_1fr] gap-2.5">
                    {/* Overview Card */}
                    <div className="rounded-[8px] border border-[#EFF2F7] bg-white p-2.5">
                      <div className="border-b border-[#F1F4F9] pb-1.5">
                        <span className="text-[6.5px] font-semibold text-[#475569]">
                          Overview
                        </span>
                      </div>
                      <div className="mt-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[6px] font-semibold text-[#334155]">
                            Total Sales
                          </span>
                          <span className="rounded-full bg-[#22C55E] px-1.5 py-0.5 text-[5px] leading-none font-bold text-white">
                            +92%
                          </span>
                        </div>
                        <div className="mt-1 text-[14px] leading-none font-bold tracking-[-0.02em] text-[#1D4ED8] tabular-nums">
                          ₹1,20,90,920
                        </div>
                        <p className="mt-1 text-[5.2px] text-[#94A3B8]">
                          <strong className="font-semibold text-[#475569]">
                            +20Lakh
                          </strong>{" "}
                          vs Last 30 days
                        </p>
                      </div>

                      <div className="mt-2.5 grid grid-cols-4 gap-1.5 border-t border-[#F4F6FA] pt-2">
                        {[
                          { label: "No. Sales", val: "12" },
                          { label: "Bills Active", val: "320" },
                          { label: "Products", val: "1050" },
                          { label: "Vendors", val: "3000" },
                        ].map((m) => (
                          <div key={m.label}>
                            <p className="text-[5px] text-[#94A3B8]">
                              {m.label}
                            </p>
                            <p className="mt-0.5 text-[7px] leading-none font-bold text-[#1E293B] tabular-nums">
                              {m.val}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Recent Sales Card */}
                    <div className="rounded-[8px] border border-[#EFF2F7] bg-white p-2.5">
                      <div className="flex items-center justify-between border-b border-[#F1F4F9] pb-1.5">
                        <span className="text-[6.5px] font-semibold text-[#334155]">
                          Recent Sales
                        </span>
                        <span className="rounded-[3px] bg-[#F4F6FA] px-1.5 py-0.5 text-[5px] font-medium text-[#64748B]">
                          View All
                        </span>
                      </div>

                      <ul className="mt-1 divide-y divide-[#F4F6FA]">
                        {CX_ERP_RECENT_SALES.map((sale) => (
                          <li
                            key={sale.name}
                            className="flex items-center justify-between gap-1 py-1.5"
                          >
                            <div className="flex min-w-0 items-center gap-1.5">
                              <span
                                className={`flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] text-[5px] font-bold ${sale.thumbClass}`}
                              >
                                {sale.code}
                              </span>
                              <span className="truncate text-[5.8px] font-semibold text-[#1E293B]">
                                {sale.name}
                              </span>
                            </div>
                            <div className="flex shrink-0 items-center gap-1 text-[5px] tabular-nums">
                              <span className="text-[#94A3B8]">{sale.qty}</span>
                              <span className="font-semibold text-[#334155]">
                                {sale.price}
                              </span>
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </MacBookProFrame>

      <pixel-9-pro
        mode="light"
        className="z-20 hidden aspect-[300/625] w-[138px] shrink-0 drop-shadow-[0_12px_16px_rgba(17,24,39,0.18)] sm:-ml-16 sm:inline-block lg:w-[152px]"
      >
        <ScaledFrameViewport
          virtualWidth={248}
          virtualHeight={516}
          defaultScale={0.55}
          className="bg-[#1644E8]"
        >
          <div className="relative flex h-full w-full flex-col overflow-hidden bg-[#1644E8] px-3.5 pt-8 text-white antialiased">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.06)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.85)_0%,transparent_75%)]"
            />

            <div className="relative z-10 flex h-full flex-col">
              <div className="flex items-center justify-between gap-2">
                <CxBrandBadge className="h-5 w-[36px] shrink-0" />
                <span className="inline-flex items-center gap-1 rounded-full border border-white/40 px-2.5 py-1 text-[6.5px] font-medium text-white">
                  <span>Get Started</span>
                  <CxArrowUpRightIcon className="h-2 w-2" />
                </span>
              </div>

              <div className="mt-4">
                <p className="text-[8.5px] leading-none text-white/75">
                  Next-Gen ERP System
                </p>
                <p className="mt-2 text-[17.5px] leading-[1.18] font-medium tracking-[-0.02em] text-white">
                  Transform Your Organisation With Our Cutting-Edge ERP System
                </p>

                <div className="mt-3 flex items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white px-3 py-1.5 text-[7.5px] leading-none font-medium text-[#1644E8] shadow-xs">
                    <span>Get Started</span>
                    <CxArrowUpRightIcon className="h-2.5 w-2.5" />
                  </span>
                </div>

                <p className="mt-2.5 text-[8px] leading-[1.45] text-white/75">
                  Say good bye to the Spreadsheets and manual data entry
                  applications.
                </p>
              </div>

              {/* Embedded Mobile Dashboard Card */}
              <div className="mt-4 flex flex-1 flex-col rounded-t-[14px] border-x border-t border-white/15 bg-white/14 px-2.5 pt-3.5">
                <div className="flex flex-1 flex-col gap-2.5 rounded-t-[12px] bg-[#F8F9FC] p-3 text-[#111827] shadow-md">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-bold">Dashboard</span>
                    <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-[#1644E8] text-[10px] font-bold text-white">
                      +
                    </span>
                  </div>

                  <div className="rounded-[10px] border border-[#EFF2F7] bg-white p-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[7.5px] font-semibold text-[#334155]">
                        Total Sales
                      </span>
                      <span className="rounded-full bg-[#22C55E] px-1.5 py-0.5 text-[6px] leading-none font-bold text-white">
                        +92%
                      </span>
                    </div>
                    <div className="mt-1.5 text-[16px] leading-none font-bold tracking-[-0.02em] text-[#1D4ED8] tabular-nums">
                      ₹1,20,90,920
                    </div>
                    <p className="mt-1 text-[6.5px] text-[#94A3B8]">
                      +20Lakh vs Last 30 days
                    </p>
                  </div>

                  <div className="rounded-[10px] border border-[#EFF2F7] bg-white p-2.5">
                    <div className="mb-1.5 flex items-center justify-between">
                      <span className="text-[7.5px] font-semibold text-[#334155]">
                        Recent Sales
                      </span>
                      <span className="text-[6.5px] text-[#64748B]">
                        View All
                      </span>
                    </div>
                    <div className="space-y-1.5">
                      {CX_ERP_RECENT_SALES.slice(0, 2).map((sale) => (
                        <div
                          key={`mob-${sale.name}`}
                          className="flex items-center justify-between text-[7px]"
                        >
                          <span className="truncate font-semibold text-[#1E293B]">
                            {sale.name}
                          </span>
                          <span className="font-semibold text-[#1D4ED8] tabular-nums">
                            {sale.price}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ScaledFrameViewport>
      </pixel-9-pro>
    </div>
  );
}

const CALORIE_MEALS = [
  {
    id: "lunch",
    title: "Lunch",
    time: "02:30 PM",
    kcal: "693 kcal",
    goalPct: "35% of goal",
    protein: "48g",
    carbs: "83g",
    fat: "25g",
    bowl: (
      <svg className="h-8 w-8" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="24" fill="#3B4D2B" />
        <circle cx="17" cy="20" r="7" fill="#6F9A41" />
        <circle cx="30" cy="18" r="6" fill="#E39D52" />
        <circle cx="25" cy="30" r="8" fill="#D96B43" />
        <circle cx="16" cy="31" r="4" fill="#F2D184" />
      </svg>
    ),
  },
  {
    id: "breakfast",
    title: "Breakfast",
    time: "11:30 AM",
    kcal: "500 kcal",
    goalPct: "25% of goal",
    protein: "36g",
    carbs: "57g",
    fat: "14g",
    bowl: (
      <svg className="h-8 w-8" viewBox="0 0 48 48" fill="none" aria-hidden="true">
        <circle cx="24" cy="24" r="24" fill="#4C6B35" />
        <circle cx="19" cy="22" r="8" fill="#FFFDF8" />
        <circle cx="19" cy="22" r="4" fill="#F29938" />
        <circle cx="31" cy="28" r="7" fill="#C9593B" />
        <circle cx="30" cy="15" r="5" fill="#88B04B" />
      </svg>
    ),
  },
] as const;

const AI_SCAN_CALLOUTS = [
  { label: "170 kkal", posClass: "top-11 left-3", lineHeightClass: "h-9" },
  { label: "110 kkal", posClass: "top-12 right-4", lineHeightClass: "h-10" },
  {
    label: "90 kkal",
    posClass: "top-22 left-1/2 -translate-x-1/2",
    lineHeightClass: "h-14",
  },
] as const;

function MobileServiceVisual({ size = "compact" }: { size?: "compact" | "hero" }) {
  const isHero = size === "hero";

  return (
    <div
      className={`flex flex-nowrap items-end justify-center pb-1 ${
        isHero ? "gap-3 sm:gap-8" : "gap-3 sm:justify-start sm:gap-7"
      }`}
    >
      {/* Screen 1: Calorie Tracker Dashboard */}
      <iphone-16-max
        mode="light"
        className={`inline-block aspect-[415/843] shrink-0 drop-shadow-[0_12px_18px_rgba(17,24,39,0.2)] ${
          isHero
            ? "w-[47%] max-w-[168px] sm:w-[228px] sm:max-w-none"
            : "w-[47%] max-w-[158px] sm:w-[186px] sm:max-w-none"
        }`}
      >
        <ScaledFrameViewport
          virtualWidth={260}
          virtualHeight={528}
          defaultScale={0.72}
          className="bg-[#FAF6F2]"
        >
          <div className="flex h-full w-full flex-col justify-between bg-[#FAF6F2] text-[#1E1D1B] antialiased">
            <div className="flex flex-1 flex-col px-4 pt-9 pb-2.5">
              {/* Top Bar */}
              <header className="flex items-center justify-between">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#262422] shadow-[0_2px_6px_rgba(30,29,27,0.05)]">
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="4" width="18" height="18" rx="3" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                </span>
                <span className="text-[11px] font-semibold tracking-[-0.01em] text-[#1E1D1B]">
                  Dashboard
                </span>
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#262422] shadow-[0_2px_6px_rgba(30,29,27,0.05)]">
                  <svg
                    className="h-3.5 w-3.5"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M12 22a2.5 2.5 0 0 0 2.45-2h-4.9A2.5 2.5 0 0 0 12 22Zm7-6v-5a7 7 0 0 0-5.5-6.84V3.5a1.5 1.5 0 0 0-3 0v.66A7 7 0 0 0 5 11v5l-1.7 1.7a1 1 0 0 0 .7 1.7h16a1 1 0 0 0 .7-1.7L19 16Z" />
                  </svg>
                </span>
              </header>

              {/* Segmented Calorie Arc Gauge */}
              <div className="relative mt-3 flex flex-col items-center">
                <svg
                  className="h-[114px] w-[202px]"
                  viewBox="0 0 300 170"
                  fill="none"
                  aria-hidden="true"
                >
                  <rect x="18" y="122" width="38" height="22" rx="7" transform="rotate(-81 37 133)" fill="#F5956A" />
                  <rect x="26" y="88" width="38" height="22" rx="7" transform="rotate(-63 45 99)" fill="#F5956A" />
                  <rect x="44" y="56" width="38" height="22" rx="7" transform="rotate(-45 63 67)" fill="#F5956A" />
                  <rect x="72" y="33" width="38" height="22" rx="7" transform="rotate(-27 91 44)" fill="#F5956A" />
                  <rect x="108" y="20" width="38" height="22" rx="7" transform="rotate(-9 127 31)" fill="#F5956A" />
                  <rect x="154" y="20" width="38" height="22" rx="7" transform="rotate(9 173 31)" fill="#F5956A" />
                  <rect x="190" y="33" width="38" height="22" rx="7" transform="rotate(27 209 44)" fill="#F5956A" />
                  <rect x="218" y="56" width="38" height="22" rx="7" transform="rotate(45 237 67)" fill="#EAE4DC" />
                  <rect x="236" y="88" width="38" height="22" rx="7" transform="rotate(63 255 99)" fill="#EAE4DC" />
                  <rect x="244" y="122" width="38" height="22" rx="7" transform="rotate(81 263 133)" fill="#EAE4DC" />
                </svg>

                <div className="-mt-[66px] flex flex-col items-center text-center">
                  <svg
                    className="mb-0.5 h-3 w-3 text-[#F5956A]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M13 2 4 14h6l-1 8 9-12h-6l1-8Z" />
                  </svg>
                  <span className="text-[8.5px] font-medium text-[#5E5A55]">
                    20 Aug
                  </span>
                  <p className="text-[19px] leading-tight font-bold tracking-[-0.02em] text-[#1E1D1B]">
                    1250 kcal
                  </p>
                  <span className="text-[8.5px] font-medium text-[#E09A76]">
                    Goal 2000 kcal
                  </span>
                </div>
              </div>

              {/* Quick Add Button */}
              <div className="mt-3 flex h-7 w-full items-center justify-center rounded-full bg-[#ECE7E0] text-[#262422]">
                <span className="text-[14px] leading-none font-medium">+</span>
              </div>

              {/* Meal Cards Stack */}
              <div className="mt-2.5 flex flex-col gap-2">
                {CALORIE_MEALS.map((meal) => (
                  <div
                    key={meal.id}
                    className="rounded-[15px] bg-white p-2.5 shadow-[0_2px_8px_rgba(30,29,27,0.03)]"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#E8E2D9]">
                          {meal.bowl}
                        </div>
                        <div>
                          <p className="text-[10.5px] font-bold text-[#1E1D1B]">
                            {meal.title}
                          </p>
                          <p className="text-[7.5px] font-medium text-[#7D7872]">
                            {meal.time}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="text-[12px] leading-tight font-bold text-[#1E1D1B]">
                          {meal.kcal}
                        </p>
                        <p className="text-[7.5px] font-medium text-[#E09A76]">
                          {meal.goalPct}
                        </p>
                      </div>
                    </div>

                    <div className="mt-2 flex items-end justify-between">
                      <div className="flex gap-3.5">
                        <div>
                          <p className="text-[7px] font-medium text-[#A39D96]">
                            Protein
                          </p>
                          <p className="text-[8.5px] font-bold text-[#1E1D1B]">
                            {meal.protein}
                          </p>
                        </div>
                        <div>
                          <p className="text-[7px] font-medium text-[#A39D96]">
                            Carbs
                          </p>
                          <p className="text-[8.5px] font-bold text-[#1E1D1B]">
                            {meal.carbs}
                          </p>
                        </div>
                        <div>
                          <p className="text-[7px] font-medium text-[#A39D96]">
                            Fat
                          </p>
                          <p className="text-[8.5px] font-bold text-[#1E1D1B]">
                            {meal.fat}
                          </p>
                        </div>
                      </div>
                      <span className="text-[9px] text-[#1E1D1B]" aria-hidden="true">
                        ✎
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Navigation */}
            <div className="flex h-[48px] shrink-0 items-center justify-around bg-[#262422] px-3">
              <span className="text-[#F5956A]" aria-hidden="true">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 3 4 9.5V20a1 1 0 0 0 1 1h5v-6h4v6h5a1 1 0 0 0 1-1V9.5L12 3Z" />
                </svg>
              </span>
              <span className="text-white/90" aria-hidden="true">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="4" y="4" width="16" height="16" rx="3" />
                  <line x1="8" y1="9" x2="16" y2="9" />
                  <line x1="8" y1="13" x2="13" y2="13" />
                </svg>
              </span>
              <span
                className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#F5956A] text-[#262422]"
                aria-hidden="true"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M4 7V5a1 1 0 0 1 1-1h2" />
                  <path d="M20 7V5a1 1 0 0 0-1-1h-2" />
                  <path d="M4 17v2a1 1 0 0 0 1 1h2" />
                  <path d="M20 17v2a1 1 0 0 1-1 1h-2" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              <span className="text-white/90" aria-hidden="true">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="currentColor">
                  <path d="m12 3 2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.8 6.2 20.9l1.1-6.5-4.7-4.6 6.5-.9L12 3Z" />
                </svg>
              </span>
              <span className="text-white/90" aria-hidden="true">
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="3" />
                  <path d="M12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1" />
                </svg>
              </span>
            </div>
          </div>
        </ScaledFrameViewport>
      </iphone-16-max>

      {/* Screen 2: AI Food Scanning Onboarding */}
      <pixel-9-pro
        mode="light"
        className={`inline-block aspect-[300/625] shrink-0 drop-shadow-[0_12px_18px_rgba(17,24,39,0.2)] ${
          isHero
            ? "w-[45%] max-w-[160px] sm:w-[216px] sm:max-w-none"
            : "w-[45%] max-w-[150px] sm:w-[176px] sm:max-w-none"
        }`}
      >
        <ScaledFrameViewport
          virtualWidth={248}
          virtualHeight={516}
          defaultScale={0.7}
          className="bg-[#FAF6F2]"
        >
          <div className="flex h-full w-full flex-col overflow-hidden bg-[#FAF6F2] text-[#1E1D1B] antialiased">
            {/* Hero Produce Visual with AI Calorie Callouts */}
            <div className="relative h-[284px] w-full overflow-hidden bg-[#6C7F3F]">
              <svg
                className="h-full w-full"
                viewBox="0 0 375 400"
                preserveAspectRatio="xMidYMid slice"
                aria-hidden="true"
              >
                <rect width="375" height="400" fill="#5F7135" />
                <circle cx="55" cy="215" r="95" fill="#9DC45A" />
                <circle cx="45" cy="215" r="70" fill="#B5D874" />
                <circle cx="265" cy="185" r="92" fill="#2F5225" />
                <circle cx="220" cy="160" r="52" fill="#3C672F" />
                <circle cx="305" cy="155" r="55" fill="#385F2C" />
                <circle cx="275" cy="225" r="56" fill="#27441E" />
                <circle cx="170" cy="278" r="82" fill="#F28C28" />
                <circle cx="170" cy="278" r="70" fill="#FFE6C2" />
                <circle cx="170" cy="278" r="64" fill="#F59B38" />
                <circle cx="35" cy="318" r="62" fill="#E86F68" />
                <circle cx="35" cy="318" r="52" fill="#FDE6DF" />
                <circle cx="35" cy="318" r="46" fill="#E45F5E" />
                <circle cx="320" cy="325" r="72" fill="#E97D78" />
                <circle cx="320" cy="325" r="60" fill="#FCE5DF" />
                <circle cx="320" cy="325" r="52" fill="#E26B6B" />
              </svg>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#FAF6F2] via-[#FAF6F2]/80 to-transparent" />

              {AI_SCAN_CALLOUTS.map((callout) => (
                <div
                  key={callout.label}
                  className={`absolute flex flex-col items-center ${callout.posClass}`}
                >
                  <span className="rounded-full bg-white/95 px-2.5 py-1 text-[8.5px] font-semibold text-[#1E1D1B] shadow-sm">
                    {callout.label}
                  </span>
                  <div className={`w-px bg-white/80 ${callout.lineHeightClass}`} />
                  <div className="h-2 w-2 rounded-full bg-white shadow" />
                </div>
              ))}
            </div>

            {/* Onboarding Copy & CTA */}
            <div className="flex flex-1 flex-col items-center px-5 pt-2 pb-6 text-center">
              <p className="text-[21px] leading-[1.14] font-extrabold tracking-[-0.025em] text-[#1E1D1B]">
                Your Food,
                <br />
                Decoded By AI
              </p>
              <p className="mt-2 max-w-[188px] text-[9px] leading-[1.5] font-medium text-[#7D7872]">
                From scanning to tracking - everything happens automatically.
              </p>

              <div className="mt-4 flex items-center gap-1.5">
                <span className="h-1 w-1 rounded-full bg-[#D7D1C9]" />
                <span className="h-1 w-1 rounded-full bg-[#D7D1C9]" />
                <span className="h-1 w-1 rounded-full bg-[#262422]" />
              </div>

              <div className="mt-4 flex h-[36px] w-full items-center justify-center rounded-[11px] bg-[#262422] text-[10px] font-semibold text-white">
                Get Started
              </div>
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

function CognifyLogoIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3h5A6.5 6.5 0 0 1 18 9.5c0 2.15-1.05 4.05-2.66 5.23L19.5 20a1 1 0 0 1-.78 1.62h-3.1a1.5 1.5 0 0 1-1.18-.58l-3.22-4.15H8.5v3.61A1.5 1.5 0 0 1 7 22H5.5A1.5 1.5 0 0 1 4 20.5v-15Zm4.5 2v5h3a2.5 2.5 0 0 0 0-5h-3Z" />
    </svg>
  );
}

function CognifyUserAvatar({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true">
      <rect width="40" height="40" fill="#E5DCD5" />
      <circle cx="20" cy="15.5" r="6.5" fill="#B88E72" />
      <path
        d="M13.5 14.5c0-4 2.8-6.5 6.5-6.5s6.5 2.5 6.5 6.5c-1.5-1.5-4-2-6.5-2s-5 .5-6.5 2Z"
        fill="#5A3E2B"
      />
      <path d="M8 38c1.5-7 6-11 12-11s10.5 4 12 11H8Z" fill="#374151" />
    </svg>
  );
}

function ApiIntegrationVisual() {
  return (
    <div className="relative flex items-end gap-4 pb-1">
      <MacBookProFrame className="min-w-0 flex-1">
        <div className="relative h-full w-full overflow-hidden bg-[#F4F5F7]">
          <div
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            className="h-[820px] w-[1280px] origin-top-left scale-50 bg-[#F4F5F7] px-7 py-5 text-[#18181B] antialiased"
          >
            {/* Top Navigation Bar */}
            <header
              data-ui="top-navbar"
              className="flex items-center justify-between gap-4 rounded-[28px] bg-white px-4 py-2.5 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
            >
              {/* Brand Pill */}
              <div className="flex items-center gap-2.5 rounded-full bg-[#F4F5F7] py-2 pr-4 pl-3 text-[16px] font-semibold tracking-[-0.01em] text-[#18181B]">
                <CognifyLogoIcon className="h-5 w-5 text-[#18181B]" />
                <span>Cognify</span>
              </div>

              {/* Primary Navigation */}
              <nav aria-label="Main navigation" className="flex items-center gap-2">
                <span className="rounded-full bg-[#1E1F24] px-5 py-2.5 text-[13px] font-medium text-white">
                  Dashboard
                </span>
                <span className="rounded-full bg-[#F4F5F7] px-5 py-2.5 text-[13px] font-normal text-[#3F3F46]">
                  Calendar
                </span>
                <span className="rounded-full bg-[#F4F5F7] px-5 py-2.5 text-[13px] font-normal text-[#3F3F46]">
                  Messages
                </span>
                <span className="rounded-full bg-[#F4F5F7] px-5 py-2.5 text-[13px] font-normal text-[#3F3F46]">
                  Resources
                </span>
              </nav>

              {/* Utility Actions & Profile */}
              <div className="flex items-center gap-2.5">
                <span
                  aria-hidden="true"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F5F7] text-[#3F3F46]"
                >
                  <svg
                    className="h-[18px] w-[18px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="12" cy="12" r="3" />
                    <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1Z" />
                  </svg>
                </span>

                <span
                  aria-hidden="true"
                  className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F5F7] text-[#3F3F46]"
                >
                  <svg
                    className="h-[18px] w-[18px]"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                    <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                  </svg>
                  <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-[#22C55E] ring-2 ring-[#F4F5F7]" />
                </span>

                <span className="h-10 w-10 overflow-hidden rounded-full bg-[#E5E7EB] ring-1 ring-black/5">
                  <CognifyUserAvatar />
                </span>
              </div>
            </header>

            {/* Page Title & Primary Action */}
            <div data-ui="page-header" className="mt-5 mb-4 flex items-center justify-between gap-4">
              <p className="text-[28px] leading-[1.2] font-normal tracking-[-0.02em] text-[#18181B]">
                Project Management Overview
              </p>
              <span className="inline-flex items-center gap-2 rounded-full bg-[#1E1F24] px-5 py-2.5 text-[13px] font-medium text-white">
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M12 5v14M5 12h14" />
                </svg>
                <span>New task</span>
              </span>
            </div>

            {/* Top Row: 3 KPI Cards */}
            <div className="grid grid-cols-3 gap-5">
              {/* Card 1: Active Projects */}
              <article
                data-ui="kpi-active-projects"
                className="flex flex-col justify-between rounded-[24px] bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,0.04)]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#4ADE80] to-[#16A34A] text-white shadow-[inset_0_2px_4px_rgba(255,255,255,0.45),0_4px_10px_rgba(22,163,74,0.28)] ring-2 ring-[#DCFCE7]">
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
                        <path d="M3 6h18" />
                        <path d="M16 10a4 4 0 0 1-8 0" />
                      </svg>
                    </div>
                    <p className="text-[15px] leading-[1.3] font-normal text-[#27272A]">
                      Active
                      <br />
                      Projects
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F5F7] text-[#3F3F46]"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </span>
                </div>

                <div className="mt-5 mb-4 flex items-start gap-2">
                  <span className="text-[38px] leading-none font-normal tracking-[-0.02em] text-[#18181B]">
                    426
                  </span>
                  <span className="mt-0.5 inline-flex items-center gap-0.5 text-[11px] font-medium text-[#EF4444]">
                    <svg
                      className="h-3 w-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 5v14M19 12l-7 7-7-7" />
                    </svg>
                    12%
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[12px] text-[#71717A]">
                    <svg
                      className="h-4 w-4 text-[#71717A]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="6.5" cy="12" r="2.5" />
                      <circle cx="17.5" cy="12" r="2.5" />
                      <path d="M9 12h6" />
                    </svg>
                    <span>Dynamic of changes</span>
                  </div>
                  <span className="rounded-full bg-[#F4F5F7] px-3.5 py-1.5 text-[12px] font-medium text-[#27272A]">
                    Monthly
                  </span>
                </div>
              </article>

              {/* Card 2: Total Tasks */}
              <article
                data-ui="kpi-total-tasks"
                className="flex flex-col justify-between rounded-[24px] bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,0.04)]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#60A5FA] to-[#2563EB] text-white shadow-[inset_0_2px_4px_rgba(255,255,255,0.45),0_4px_10px_rgba(37,99,235,0.28)] ring-2 ring-[#DBEAFE]">
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <rect x="5" y="4" width="14" height="16" rx="2" />
                        <path d="M9 9h6M9 13h6M9 17h4" />
                      </svg>
                    </div>
                    <p className="text-[15px] leading-[1.3] font-normal text-[#27272A]">
                      Total
                      <br />
                      Tasks
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F5F7] text-[#3F3F46]"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </span>
                </div>

                <div className="mt-5 mb-4 flex items-start gap-2">
                  <span className="text-[38px] leading-none font-normal tracking-[-0.02em] text-[#18181B]">
                    1234
                  </span>
                  <span className="mt-0.5 inline-flex items-center gap-0.5 text-[11px] font-medium text-[#10B981]">
                    <svg
                      className="h-3 w-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M12 19V5M5 12l7-7 7 7" />
                    </svg>
                    23%
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-[12px] text-[#71717A]">
                    <svg
                      className="h-4 w-4 text-[#71717A]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <circle cx="6.5" cy="12" r="2.5" />
                      <circle cx="17.5" cy="12" r="2.5" />
                      <path d="M9 12h6" />
                    </svg>
                    <span>Dynamic of changes</span>
                  </div>
                  <span className="rounded-full bg-[#F4F5F7] px-3.5 py-1.5 text-[12px] font-medium text-[#27272A]">
                    Monthly
                  </span>
                </div>
              </article>

              {/* Card 3: Team Members */}
              <article
                data-ui="kpi-team-members"
                className="flex flex-col justify-between rounded-[24px] bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,0.04)]"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-[#F472B6] to-[#EC4899] text-white shadow-[inset_0_2px_4px_rgba(255,255,255,0.45),0_4px_10px_rgba(236,72,153,0.28)] ring-2 ring-[#FCE7F3]">
                      <svg
                        className="h-5 w-5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.9"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        aria-hidden="true"
                      >
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                        <circle cx="9" cy="7" r="3" />
                        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                        <path d="M16 3.13a3 3 0 0 1 0 5.75" />
                      </svg>
                    </div>
                    <p className="text-[15px] leading-[1.3] font-normal text-[#27272A]">
                      Team
                      <br />
                      Members
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F4F5F7] text-[#3F3F46]"
                  >
                    <svg
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </span>
                </div>

                <div className="mt-5 mb-4 flex items-start">
                  <span className="text-[38px] leading-none font-normal tracking-[-0.02em] text-[#18181B]">
                    102
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-[12px] text-[#71717A]">Manage Customers</span>
                  <div className="flex items-center -space-x-2">
                    <span
                      aria-hidden="true"
                      className="z-10 flex h-8 w-8 items-center justify-center rounded-full bg-[#F4F5F7] text-[#3F3F46] ring-2 ring-white"
                    >
                      <svg
                        className="h-3.5 w-3.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <path d="M12 5v14M5 12h14" />
                      </svg>
                    </span>
                    <span className="h-8 w-8 overflow-hidden rounded-full ring-2 ring-white">
                      <svg className="h-full w-full" viewBox="0 0 32 32" aria-hidden="true">
                        <rect width="32" height="32" fill="#DCE7F3" />
                        <circle cx="16" cy="12" r="5" fill="#C99E82" />
                        <path
                          d="M11 11c0-3 2.2-5 5-5s5 2 5 5c-1.5-1-3-1.5-5-1.5s-3.5.5-5 1.5Z"
                          fill="#27272A"
                        />
                        <path
                          d="M6 31c1.2-5.5 4.8-8.5 10-8.5s8.8 3 10 8.5H6Z"
                          fill="#64748B"
                        />
                      </svg>
                    </span>
                    <span className="h-8 w-8 overflow-hidden rounded-full ring-2 ring-white">
                      <svg className="h-full w-full" viewBox="0 0 32 32" aria-hidden="true">
                        <rect width="32" height="32" fill="#F3E4DC" />
                        <circle cx="16" cy="12.5" r="5" fill="#A67458" />
                        <path
                          d="M9.5 13c0-4.5 2.8-7 6.5-7s6.5 2.5 6.5 7c0 1.5-.5 2.5-1 3.5-.5-3-2.5-5-5.5-5s-5 2-5.5 5c-.5-1-1-2-1-3.5Z"
                          fill="#3B2314"
                        />
                        <path
                          d="M6 31c1.2-5.5 4.8-8.5 10-8.5s8.8 3 10 8.5H6Z"
                          fill="#475569"
                        />
                      </svg>
                    </span>
                  </div>
                </div>
              </article>
            </div>

            {/* Bottom Row: 3 Analytics Cards */}
            <div className="mt-5 grid grid-cols-3 gap-5">
              {/* Card 4: Task Progress */}
              <article
                data-ui="card-task-progress"
                className="flex flex-col justify-between rounded-[24px] bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,0.04)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[18px] font-normal text-[#18181B]">Task Progress</p>
                    <p className="mt-3 text-[38px] leading-none font-normal tracking-[-0.02em] text-[#18181B]">
                      70%
                    </p>
                    <p className="mt-2 text-[11px] text-[#A1A1AA]">Average task progress</p>
                  </div>

                  <div className="flex flex-col gap-2.5 pt-0.5">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#F472B6] to-[#EC4899] text-white">
                          <svg
                            className="h-3 w-3"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <rect x="4" y="4" width="16" height="16" rx="2" />
                            <path d="M9 9h6v6H9z" />
                          </svg>
                        </span>
                        <span className="text-[12px] text-[#71717A]">Development</span>
                      </div>
                      <p className="mt-0.5 text-[15px] font-medium text-[#18181B]">87%</p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#60A5FA] to-[#2563EB] text-white">
                          <svg
                            className="h-3 w-3"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="m12 19 7-7 3 3-7 7-3-3z" />
                            <path d="m18 13-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
                          </svg>
                        </span>
                        <span className="text-[12px] text-[#71717A]">Design</span>
                      </div>
                      <p className="mt-0.5 text-[15px] font-medium text-[#18181B]">36%</p>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-[#4ADE80] to-[#16A34A] text-white">
                          <svg
                            className="h-3 w-3"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M8 2l1.88 1.88M14.12 3.88 16 2M9 7.13v-1a3 3 0 1 1 6 0v1" />
                            <path d="M12 20c-3.3 0-6-2.7-6-6v-3a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v3c0 3.3-2.7 6-6 6Z" />
                          </svg>
                        </span>
                        <span className="text-[12px] text-[#71717A]">Testing</span>
                      </div>
                      <p className="mt-0.5 text-[15px] font-medium text-[#18181B]">78%</p>
                    </div>
                  </div>
                </div>

                {/* Overlapping Hatched Progress Bars */}
                <div className="mt-3">
                  <svg
                    viewBox="0 0 340 205"
                    className="h-auto w-full overflow-visible"
                    role="img"
                    aria-label="Task progress bars: Development 205, Design 106, Testing 168"
                  >
                    <defs>
                      <linearGradient id="cognifyPinkBarGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#FF4D94" />
                        <stop offset="100%" stopColor="#EC3880" />
                      </linearGradient>
                      <linearGradient id="cognifyBlueBarGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#3B82F6" />
                        <stop offset="100%" stopColor="#1D63ED" />
                      </linearGradient>
                      <linearGradient id="cognifyGreenBarGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#34C759" />
                        <stop offset="100%" stopColor="#16A34A" />
                      </linearGradient>
                      <pattern
                        id="cognifyHatchWhite"
                        width="6"
                        height="6"
                        patternTransform="rotate(45 0 0)"
                        patternUnits="userSpaceOnUse"
                      >
                        <line
                          x1="0"
                          y1="0"
                          x2="0"
                          y2="6"
                          stroke="#FFFFFF"
                          strokeWidth="2.4"
                          strokeOpacity="0.72"
                        />
                      </pattern>
                    </defs>

                    <g>
                      <rect
                        x="2"
                        y="4"
                        width="136"
                        height="198"
                        rx="18"
                        fill="url(#cognifyPinkBarGrad)"
                      />
                      <rect
                        x="4"
                        y="48"
                        width="132"
                        height="152"
                        rx="14"
                        fill="url(#cognifyHatchWhite)"
                      />
                      <rect
                        x="2"
                        y="4"
                        width="136"
                        height="198"
                        rx="18"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity="0.35"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="12"
                        y="14"
                        width="38"
                        height="22"
                        rx="11"
                        fill="#FFFFFF"
                        fillOpacity="0.24"
                      />
                      <text
                        x="31"
                        y="29"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="500"
                      >
                        205
                      </text>
                    </g>

                    <g>
                      <rect
                        x="76"
                        y="84"
                        width="132"
                        height="118"
                        rx="18"
                        fill="url(#cognifyBlueBarGrad)"
                      />
                      <rect
                        x="78"
                        y="154"
                        width="128"
                        height="46"
                        rx="12"
                        fill="url(#cognifyHatchWhite)"
                      />
                      <rect
                        x="76"
                        y="84"
                        width="132"
                        height="118"
                        rx="18"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity="0.4"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="86"
                        y="94"
                        width="38"
                        height="22"
                        rx="11"
                        fill="#FFFFFF"
                        fillOpacity="0.24"
                      />
                      <text
                        x="105"
                        y="109"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="500"
                      >
                        106
                      </text>
                    </g>

                    <g>
                      <rect
                        x="196"
                        y="52"
                        width="140"
                        height="150"
                        rx="18"
                        fill="url(#cognifyGreenBarGrad)"
                      />
                      <rect
                        x="198"
                        y="114"
                        width="136"
                        height="86"
                        rx="14"
                        fill="url(#cognifyHatchWhite)"
                      />
                      <rect
                        x="196"
                        y="52"
                        width="140"
                        height="150"
                        rx="18"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeOpacity="0.4"
                        strokeWidth="1.5"
                      />
                      <rect
                        x="206"
                        y="62"
                        width="38"
                        height="22"
                        rx="11"
                        fill="#FFFFFF"
                        fillOpacity="0.24"
                      />
                      <text
                        x="225"
                        y="77"
                        textAnchor="middle"
                        fill="#FFFFFF"
                        fontSize="11"
                        fontWeight="500"
                      >
                        168
                      </text>
                    </g>
                  </svg>
                </div>
              </article>

              {/* Card 5: Project Status */}
              <article
                data-ui="card-project-status"
                className="flex flex-col justify-between rounded-[24px] bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,0.04)]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[18px] font-normal text-[#18181B]">Project Status</p>
                  <div className="inline-flex items-center gap-1 rounded-full bg-[#F4F5F7] p-1 text-[13px] font-medium text-[#3F3F46]">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#18181B] shadow-[0_1px_2px_rgba(0,0,0,0.06)]">
                      Σ
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full text-[#71717A]">
                      %
                    </span>
                  </div>
                </div>

                {/* Donut Chart */}
                <div className="relative my-2 flex items-center justify-center">
                  <svg
                    viewBox="0 0 220 220"
                    className="h-[178px] w-[178px]"
                    role="img"
                    aria-label="426 total projects"
                  >
                    <circle cx="110" cy="110" r="82" fill="none" stroke="#F4F5F7" strokeWidth="12" />
                    <circle
                      cx="110"
                      cy="110"
                      r="82"
                      fill="none"
                      stroke="#22C55E"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="185 330"
                      strokeDashoffset="-255"
                      transform="rotate(-90 110 110)"
                    />
                    <circle
                      cx="110"
                      cy="110"
                      r="82"
                      fill="none"
                      stroke="#EC4899"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="105 410"
                      strokeDashoffset="-15"
                      transform="rotate(-90 110 110)"
                    />
                    <circle
                      cx="110"
                      cy="110"
                      r="82"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="12"
                      strokeLinecap="round"
                      strokeDasharray="145 370"
                      strokeDashoffset="-135"
                      transform="rotate(-90 110 110)"
                    />
                  </svg>

                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-[36px] leading-none font-normal tracking-[-0.02em] text-[#18181B]">
                      426
                    </span>
                    <span className="mt-1 text-[12px] text-[#71717A]">projects</span>
                  </div>

                  <div className="absolute top-8 left-4 flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-[#18181B] shadow-[0_4px_14px_rgba(15,23,42,0.1)]">
                    <span className="h-2 w-2 rounded-full bg-[#22C55E]" />
                    <span>143 (52%)</span>
                  </div>
                </div>

                {/* Status Progress Rows */}
                <div className="flex flex-col gap-3">
                  <div>
                    <div className="mb-1 flex items-center justify-between text-[12px]">
                      <span className="text-[#71717A]">Completed</span>
                      <span className="font-medium text-[#18181B]">
                        215<span className="font-normal text-[#A1A1AA]">/426</span>
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-[#F4F5F7]">
                      <svg
                        className="h-full w-[50.5%]"
                        viewBox="0 0 180 12"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <defs>
                          <pattern
                            id="cognifyStripeGreen"
                            width="6"
                            height="12"
                            patternTransform="rotate(35 0 0)"
                            patternUnits="userSpaceOnUse"
                          >
                            <rect width="6" height="12" fill="#22C55E" />
                            <line
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="12"
                              stroke="#86EFAC"
                              strokeWidth="2"
                            />
                          </pattern>
                        </defs>
                        <rect width="180" height="12" rx="6" fill="url(#cognifyStripeGreen)" />
                      </svg>
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-[12px]">
                      <span className="text-[#71717A]">In progress</span>
                      <span className="font-medium text-[#18181B]">
                        68<span className="font-normal text-[#A1A1AA]">/426</span>
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-[#F4F5F7]">
                      <div className="h-full w-[16%] rounded-full bg-gradient-to-r from-[#F472B6] to-[#EC4899]" />
                    </div>
                  </div>

                  <div>
                    <div className="mb-1 flex items-center justify-between text-[12px]">
                      <span className="text-[#71717A]">Upcoming</span>
                      <span className="font-medium text-[#18181B]">
                        143<span className="font-normal text-[#A1A1AA]">/426</span>
                      </span>
                    </div>
                    <div className="h-3 w-full overflow-hidden rounded-full bg-[#F4F5F7]">
                      <svg
                        className="h-full w-[33.5%]"
                        viewBox="0 0 140 12"
                        preserveAspectRatio="none"
                        aria-hidden="true"
                      >
                        <defs>
                          <pattern
                            id="cognifyStripeBlue"
                            width="6"
                            height="12"
                            patternTransform="rotate(35 0 0)"
                            patternUnits="userSpaceOnUse"
                          >
                            <rect width="6" height="12" fill="#2563EB" />
                            <line
                              x1="0"
                              y1="0"
                              x2="0"
                              y2="12"
                              stroke="#93C5FD"
                              strokeWidth="2"
                            />
                          </pattern>
                        </defs>
                        <rect width="140" height="12" rx="6" fill="url(#cognifyStripeBlue)" />
                      </svg>
                    </div>
                  </div>
                </div>
              </article>

              {/* Card 6: Productivity Trend */}
              <article
                data-ui="card-productivity-trend"
                className="flex flex-col justify-between rounded-[24px] bg-white p-5 shadow-[0_2px_14px_rgba(15,23,42,0.04)]"
              >
                <div className="flex items-center justify-between">
                  <p className="text-[18px] font-normal text-[#18181B]">Productivity Trend</p>
                  <span className="inline-flex items-center gap-2 rounded-full bg-[#F4F5F7] px-3.5 py-2 text-[12px] font-medium text-[#27272A]">
                    <svg
                      className="h-3.5 w-3.5 text-[#52525B]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                    <span>Daily</span>
                    <svg
                      className="h-3.5 w-3.5 text-[#71717A]"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </div>

                {/* Chart Container */}
                <div className="mt-3 rounded-[20px] bg-[#F8F9FA] p-4">
                  <div className="mb-3 flex flex-wrap items-center justify-center gap-2">
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-[#1E1F24] px-3 py-1.5 text-[11px] font-medium text-white">
                      <span className="h-2 w-2 rounded-full bg-[#3B82F6]" />
                      <span>24h active time</span>
                    </div>
                    <div className="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[11px] font-medium text-[#3F3F46] shadow-[0_1px_3px_rgba(0,0,0,0.05)]">
                      <span className="h-2 w-2 rounded-full bg-[#EC4899]" />
                      <span>1h 5m pause time</span>
                    </div>
                  </div>

                  <svg
                    viewBox="0 0 320 145"
                    className="h-auto w-full overflow-visible"
                    role="img"
                    aria-label="Weekly productivity trend from Monday to Friday"
                  >
                    <line x1="160" y1="10" x2="160" y2="138" stroke="#CBD5E1" strokeWidth="1.2" />
                    <path
                      d="M 4 46 C 22 40, 34 54, 52 44 C 70 34, 86 24, 108 32 C 128 39, 142 36, 160 22 C 178 10, 198 30, 218 42 C 238 54, 254 38, 274 20 C 288 8, 304 28, 316 38"
                      fill="none"
                      stroke="#2563EB"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <path
                      d="M 4 108 C 24 114, 38 120, 56 112 C 74 104, 92 120, 114 106 C 132 96, 146 106, 160 104 C 178 102, 194 94, 212 76 C 228 60, 246 82, 266 80 C 284 78, 298 70, 316 74"
                      fill="none"
                      stroke="#EC4899"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                    <circle cx="160" cy="22" r="7" fill="#3B82F6" fillOpacity="0.2" />
                    <circle cx="160" cy="22" r="3.5" fill="#2563EB" />
                    <circle cx="160" cy="104" r="7" fill="#EC4899" fillOpacity="0.2" />
                    <circle cx="160" cy="104" r="3.5" fill="#EC4899" />
                  </svg>

                  <div className="mt-2 grid grid-cols-5 items-center text-center text-[11px] text-[#71717A]">
                    <span>Mon</span>
                    <span>Tue</span>
                    <span className="mx-auto rounded-full border border-[#18181B] bg-white px-3 py-1 font-medium text-[#18181B]">
                      Wed
                    </span>
                    <span>Thu</span>
                    <span>Fri</span>
                  </div>
                </div>

                {/* Footer Totals */}
                <div className="mt-3 grid grid-cols-2 gap-4 pt-1">
                  <div>
                    <p className="text-[11px] text-[#71717A]">Total active time</p>
                    <div className="mt-1 flex items-start gap-1.5">
                      <span className="text-[22px] leading-none font-normal tracking-[-0.02em] text-[#18181B]">
                        126h 58m
                      </span>
                      <span className="inline-flex items-center text-[10px] font-medium text-[#10B981]">
                        ↑ 14%
                      </span>
                    </div>
                  </div>
                  <div>
                    <p className="text-[11px] text-[#71717A]">Total pause time</p>
                    <div className="mt-1 flex items-start gap-1.5">
                      <span className="text-[22px] leading-none font-normal tracking-[-0.02em] text-[#18181B]">
                        9h 45m
                      </span>
                      <span className="inline-flex items-center text-[10px] font-medium text-[#EF4444]">
                        ↓ 21%
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </div>
          </div>
        </div>
      </MacBookProFrame>

      {/* Mobile Responsive View of Cognify */}
      <iphone-16-max
        mode="light"
        className="z-20 hidden aspect-[415/843] w-[138px] shrink-0 drop-shadow-[0_12px_16px_rgba(17,24,39,0.18)] sm:-ml-16 sm:inline-block lg:w-[152px]"
      >
        <ScaledFrameViewport
          virtualWidth={260}
          virtualHeight={528}
          defaultScale={0.55}
          className="bg-[#F4F5F7]"
        >
          <div
            style={{ fontFamily: "var(--font-poppins), sans-serif" }}
            className="flex h-full w-full flex-col justify-between bg-[#F4F5F7] px-3.5 pt-11 pb-4 text-[#18181B] antialiased"
          >
            <div>
              {/* Mobile Navbar */}
              <div className="flex items-center justify-between rounded-[16px] bg-white px-2.5 py-1.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                <div className="flex items-center gap-1.5 rounded-full bg-[#F4F5F7] py-1 pr-2.5 pl-2 text-[10.5px] font-semibold">
                  <CognifyLogoIcon className="h-3.5 w-3.5 text-[#18181B]" />
                  <span>Cognify</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span
                    aria-hidden="true"
                    className="relative flex h-6 w-6 items-center justify-center rounded-full bg-[#F4F5F7] text-[#3F3F46]"
                  >
                    <svg
                      className="h-3 w-3"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.9"
                    >
                      <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                    </svg>
                    <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-[#22C55E]" />
                  </span>
                  <span className="h-6 w-6 overflow-hidden rounded-full bg-[#E5E7EB]">
                    <CognifyUserAvatar />
                  </span>
                </div>
              </div>

              {/* Mobile Page Title */}
              <div className="mt-3 flex items-center justify-between gap-2">
                <p className="text-[12.5px] leading-tight font-medium tracking-[-0.02em]">
                  Project Management Overview
                </p>
                <span className="shrink-0 rounded-full bg-[#1E1F24] px-2.5 py-1 text-[8px] font-medium text-white">
                  + New task
                </span>
              </div>

              {/* Mobile KPI Pair */}
              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <div className="rounded-[14px] bg-white p-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                  <p className="text-[8.5px] text-[#71717A]">Active Projects</p>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-[18px] leading-none font-normal">426</span>
                    <span className="text-[8px] font-medium text-[#EF4444]">↓ 12%</span>
                  </div>
                </div>
                <div className="rounded-[14px] bg-white p-2.5 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                  <p className="text-[8.5px] text-[#71717A]">Total Tasks</p>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span className="text-[18px] leading-none font-normal">1234</span>
                    <span className="text-[8px] font-medium text-[#10B981]">↑ 23%</span>
                  </div>
                </div>
              </div>

              {/* Mobile Task Progress Card */}
              <div className="mt-2 rounded-[16px] bg-white p-3 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="text-[10.5px] font-normal">Task Progress</p>
                    <p className="mt-1 text-[20px] leading-none font-normal">70%</p>
                  </div>
                  <div className="flex gap-2 text-right">
                    <div>
                      <p className="text-[7px] text-[#71717A]">Dev</p>
                      <p className="text-[9.5px] font-medium text-[#EC4899]">87%</p>
                    </div>
                    <div>
                      <p className="text-[7px] text-[#71717A]">Design</p>
                      <p className="text-[9.5px] font-medium text-[#2563EB]">36%</p>
                    </div>
                    <div>
                      <p className="text-[7px] text-[#71717A]">Test</p>
                      <p className="text-[9.5px] font-medium text-[#16A34A]">78%</p>
                    </div>
                  </div>
                </div>

                <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                  <div className="flex h-16 flex-col justify-between rounded-[10px] bg-gradient-to-b from-[#FF4D94] to-[#EC3880] p-1.5 text-white">
                    <span className="self-start rounded-full bg-white/25 px-1.5 py-0.5 text-[7px] font-medium">
                      205
                    </span>
                    <span className="text-[7px] text-white/90">Dev</span>
                  </div>
                  <div className="mt-5 flex h-11 flex-col justify-between rounded-[10px] bg-gradient-to-b from-[#3B82F6] to-[#1D63ED] p-1.5 text-white">
                    <span className="self-start rounded-full bg-white/25 px-1.5 py-0.5 text-[7px] font-medium">
                      106
                    </span>
                    <span className="text-[7px] text-white/90">Design</span>
                  </div>
                  <div className="mt-2 flex h-14 flex-col justify-between rounded-[10px] bg-gradient-to-b from-[#34C759] to-[#16A34A] p-1.5 text-white">
                    <span className="self-start rounded-full bg-white/25 px-1.5 py-0.5 text-[7px] font-medium">
                      168
                    </span>
                    <span className="text-[7px] text-white/90">Test</span>
                  </div>
                </div>
              </div>

              {/* Mobile Project Status Card */}
              <div className="mt-2 rounded-[16px] bg-white p-3 shadow-[0_2px_10px_rgba(15,23,42,0.03)]">
                <div className="flex items-center justify-between">
                  <p className="text-[10.5px] font-normal">Project Status</p>
                  <span className="text-[8.5px] font-medium text-[#22C55E]">143 (52%)</span>
                </div>
                <div className="mt-2 space-y-1.5">
                  <div>
                    <div className="mb-0.5 flex justify-between text-[7.5px]">
                      <span className="text-[#71717A]">Completed</span>
                      <span className="font-medium">215/426</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F4F5F7]">
                      <div className="h-full w-[50.5%] rounded-full bg-[#22C55E]" />
                    </div>
                  </div>
                  <div>
                    <div className="mb-0.5 flex justify-between text-[7.5px]">
                      <span className="text-[#71717A]">In progress</span>
                      <span className="font-medium">68/426</span>
                    </div>
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F4F5F7]">
                      <div className="h-full w-[16%] rounded-full bg-[#EC4899]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between rounded-[12px] bg-[#1E1F24] px-3 py-1.5 text-[8px] text-white">
              <span>Total active time</span>
              <span className="font-medium text-[#10B981]">126h 58m ↑ 14%</span>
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
        className="z-20 hidden aspect-[415/843] w-[138px] shrink-0 drop-shadow-[0_12px_16px_rgba(17,24,39,0.18)] sm:-ml-16 sm:inline-block lg:w-[152px]"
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
export const ServiceShowcaseVisuals = memo(function ServiceShowcaseVisuals({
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
});
