import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../../IsoPrimitives";
import { box, polyline, topGroup, type IsoOrigin } from "../../helpers";
import "../../iso.css";

const HERO_ORIGIN: IsoOrigin = { x: 242, y: 78 };
const PROJECTS_ORIGIN: IsoOrigin = { x: 132, y: 24 };
const PRICING_ORIGIN: IsoOrigin = { x: 128, y: 24 };

/**
 * Translucent indigo blueprint campus engineering hub for JuruKode Joki AboutBento hero slot:
 * IDE slab -> 4-layer thesis tower -> highlighted defense checkmark podium.
 */
export function JokiAboutHeroScene({ className }: { className?: string }) {
  const O = HERO_ORIGIN;
  const linkPath = polyline(O, [
    { x: 46, y: 60, z: 22 },
    { x: 124, y: 60, z: 36 },
    { x: 204, y: 60, z: 34 },
  ]);

  return (
    <svg
      viewBox="0 0 560 300"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={560} height={300} />
      <IsoPrism faces={box(O, 0, 0, 0, 248, 126, 6)} />

      {/* Left IDE / Clean Code Slab */}
      <g className="up" style={{ "--lift": "5px", "--i": "0" } as CSSProperties}>
        <IsoPrism faces={box(O, 12, 12, 6, 72, 102, 10)} />
        <g transform={topGroup(O, 12, 12, 16)}>
          <rect x={8} y={10} width={44} height={5} rx={1.5} className="bar b" />
          <rect x={8} y={22} width={54} height={4} rx={1.5} className="bar" />
          <rect x={8} y={32} width={38} height={4} rx={1.5} className="bar" />
          <rect x={8} y={42} width={48} height={4} rx={1.5} className="bar b" />
          <rect x={8} y={66} width={42} height={8} rx={2} className="bar g" />
        </g>
        <IsoTopLabel origin={O} x={18} y={96} z={16} label="IDE" />
      </g>

      {/* Center 4-layer Skripsi Documentation Tower */}
      {[0, 1, 2, 3].map((layer) => (
        <g
          key={layer}
          className="up"
          style={{ "--lift": `${6 + layer * 2}px`, "--i": "1" } as CSSProperties}
        >
          <IsoPrism
            faces={box(O, 94, 16, 6 + layer * 8, 60, 94, 6)}
          />
        </g>
      ))}
      <IsoTopLabel origin={O} x={104} y={54} z={36} label="BAB 1-5" />

      {/* Right Highlighted Graduation / Siap Sidang Podium */}
      <g className="up" style={{ "--lift": "12px", "--i": "2" } as CSSProperties}>
        <IsoPrism faces={box(O, 166, 12, 6, 70, 102, 24)} className="hl" led />
        <g transform={topGroup(O, 166, 12, 30)}>
          <polyline
            className="ck draw"
            points="18,48 30,60 52,34"
            style={{ "--len": "60" } as CSSProperties}
          />
        </g>
        <IsoTopLabel origin={O} x={176} y={92} z={30} label="SIAP" ink />
      </g>

      <polyline
        className="ln draw"
        points={linkPath}
        style={{ "--len": "220" } as CSSProperties}
      />
    </svg>
  );
}

/**
 * 15 varied-height isometric deliverable pillars representing 350+ completed student projects.
 */
export function JokiAboutProjectsScene({ className }: { className?: string }) {
  const O = PROJECTS_ORIGIN;
  const heights = [6, 10, 8, 12, 16, 8, 12, 14, 10, 18, 10, 14, 16, 20, 26] as const;

  return (
    <svg
      viewBox="0 0 300 130"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={300} height={130} />
      {heights.map((h, idx) => {
        const col = idx % 5;
        const row = Math.floor(idx / 5);
        return (
          <IsoPrism
            key={idx}
            faces={box(O, col * 24, row * 22, 0, 18, 16, h)}
            className={idx === heights.length - 1 ? "up hl" : "up"}
            index={col + row}
            lift={5}
            led={idx === heights.length - 1}
          />
        );
      })}
    </svg>
  );
}

/**
 * Ascending isometric package tiers (`10K`, `50K`, `APP`, `TA`) for Joki AboutBento pricing metric.
 */
export function JokiAboutPricingScene({ className }: { className?: string }) {
  const O = PRICING_ORIGIN;
  const tiers = [
    { label: "10K", h: 8 },
    { label: "50K", h: 14 },
    { label: "APP", h: 20 },
    { label: "TA", h: 28 },
  ] as const;

  const rail = polyline(
    O,
    tiers.map((t, idx) => ({ x: idx * 32 + 12, y: 20, z: t.h + 10 })),
  );

  return (
    <svg
      viewBox="0 0 300 130"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={300} height={130} />
      {tiers.map((tier, idx) => (
        <g
          key={tier.label}
          className="up"
          style={{ "--lift": `${4 + idx * 2}px`, "--i": String(idx) } as CSSProperties}
        >
          <IsoPrism
            faces={box(O, idx * 32, 8, 0, 24, 38, tier.h)}
            className={idx === 3 ? "hl" : undefined}
            led={idx === 3}
          />
          <IsoTopLabel
            origin={O}
            x={idx * 32 + 2}
            y={18}
            z={tier.h}
            label={tier.label}
            ink={idx === 3}
          />
        </g>
      ))}
      <polyline
        className="ln draw"
        points={rail}
        style={{ "--len": "160" } as CSSProperties}
      />
    </svg>
  );
}
