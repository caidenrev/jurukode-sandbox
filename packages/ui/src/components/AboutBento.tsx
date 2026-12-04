"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { TwoLineHeading } from "../lib/shared";
import type { AboutMetricCard } from "../types";
import { RevealSection } from "./MotionPrimitives";

export interface AboutBentoProps {
  id?: string;
  headingTop: string;
  headingMuted: string;
  description: string;
  image?: {
    src: string;
    alt: string;
  };
  visualSlot?: ReactNode;
  metrics: AboutMetricCard[];
}

function CountUpValue({ value }: { value: string }) {
  const match = value.match(/^(\d+)(.*)$/);
  const targetNumber = match ? Number(match[1]) : null;
  const suffix = match ? match[2] : "";
  const [displayText, setDisplayText] = useState(value);
  const ref = useRef<HTMLParagraphElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    setDisplayText(value);
  }, [value]);

  useEffect(() => {
    const node = ref.current;
    if (
      !node ||
      targetNumber === null ||
      animatedRef.current ||
      typeof IntersectionObserver === "undefined"
    ) {
      return;
    }

    let frameId = 0;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting || animatedRef.current) return;
        animatedRef.current = true;
        observer.disconnect();

        const prefersReduced =
          typeof window !== "undefined" &&
          typeof window.matchMedia === "function" &&
          window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        if (prefersReduced || typeof requestAnimationFrame === "undefined") {
          setDisplayText(`${targetNumber}${suffix}`);
          return;
        }

        const startTime = performance.now();
        const duration = 900;

        const tick = (now: number) => {
          const progress = Math.min(1, (now - startTime) / duration);
          const eased = 1 - Math.pow(1 - progress, 3);
          const nextNumber = Math.round(targetNumber * eased);
          setDisplayText(`${nextNumber}${suffix}`);
          if (progress < 1) {
            frameId = requestAnimationFrame(tick);
          }
        };

        frameId = requestAnimationFrame(tick);
      },
      { threshold: 0.25 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, [targetNumber, suffix]);

  return (
    <p
      ref={ref}
      className="text-[46px] leading-none font-normal tracking-[-0.03em] text-white tabular-nums"
    >
      {displayText}
    </p>
  );
}

/**
 * Solid brand-accent section featuring an asymmetric `1.45fr 1fr 1fr` bento grid
 * with a featured transparent isometric hero visual and translucent metric cards.
 */
export function AboutBento({
  id = "about",
  headingTop,
  headingMuted,
  description,
  image,
  visualSlot,
  metrics,
}: AboutBentoProps) {
  return (
    <section
      id={id}
      data-ui="about-section"
      className="w-full overflow-x-clip bg-[var(--brand-accent,#145CF2)] py-20 text-white"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-10">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
          <TwoLineHeading top={headingTop} muted={headingMuted} tone="light" />
          <p className="max-w-[465px] text-[12px] leading-[1.65] text-white/85 lg:ml-auto">
            {description}
          </p>
        </div>

        <RevealSection className="mt-12 grid grid-cols-1 items-stretch gap-5 lg:grid-cols-[1.45fr_1fr_1fr]">
          {visualSlot ? (
            visualSlot
          ) : image ? (
            <div className="overflow-hidden rounded-[12px] bg-white/10">
              <img
                src={image.src}
                alt={image.alt}
                className="h-[255px] w-full object-cover"
              />
            </div>
          ) : null}

          {metrics.slice(0, 2).map((metric) => (
            <article
              key={metric.title + metric.value}
              className="group flex min-h-[255px] min-w-0 flex-col justify-between overflow-hidden rounded-[12px] border border-white/10 bg-white/12 p-6 transition-colors hover:bg-white/16"
            >
              <span className="text-[13px] font-medium text-white/95">
                {metric.title}
              </span>
              {metric.visual}
              <div>
                <CountUpValue value={metric.value} />
                <p className="mt-2.5 max-w-[210px] text-[11px] leading-[1.5] text-white/75">
                  {metric.description}
                </p>
              </div>
            </article>
          ))}
        </RevealSection>
      </div>
    </section>
  );
}
