import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism } from "../IsoPrimitives";
import { box, topGroup, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 210, y: 110 };

/**
 * Dark-slate vault cube & animated verified shield seal (`Section JuruKode` reference).
 */
export function GuardScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 240"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={240} />
      <IsoPrism faces={box(O, -70, -70, 0, 140, 140, 4)} />
      <g className="up" style={{ "--lift": "8px" } as CSSProperties}>
        <IsoPrism faces={box(O, -32, -32, 4, 64, 64, 40)} className="hl" />
        <g transform={topGroup(O, 0, 0, 44)}>
          <circle className="ring" r={20} />
          <path
            d="M-9 1L-3 8L10 -7"
            className="ck draw"
            style={{ "--len": "40" } as CSSProperties}
          />
        </g>
      </g>
    </svg>
  );
}
