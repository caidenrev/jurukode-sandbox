import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism } from "../IsoPrimitives";
import { box, topGroup, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 170, y: 105 };
const SLABS = [0, 1, 2] as const;

/**
 * Three sequential UAT check slabs with animated checkmarks (`Section JuruKode` reference).
 */
export function UatScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      {SLABS.map((k) => (
        <g key={k}>
          <IsoPrism faces={box(O, k * 52, 0, 0, 38, 38, 8)} />
          <g transform={topGroup(O, k * 52, 0, 8)}>
            <path
              d="M9 20L16 27L29 11"
              className="ck draw"
              style={{ "--len": "40", "--i": String(k) } as CSSProperties}
            />
          </g>
        </g>
      ))}
    </svg>
  );
}
