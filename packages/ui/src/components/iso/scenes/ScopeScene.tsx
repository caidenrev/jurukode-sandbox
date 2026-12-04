import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../IsoPrimitives";
import { box, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 205, y: 135 };
const LAYERS = [0, 1, 2] as const;

/**
 * Stacked isometric scope & proposal blueprint planes (`Section JuruKode` reference).
 */
export function ScopeScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      {LAYERS.map((k) => (
        <g
          key={k}
          className="up"
          style={{ "--lift": `${k * 9}px` } as CSSProperties}
        >
          <IsoPrism
            faces={box(O, 0, 0, k * 16, 100, 70, 6)}
            className={k === 2 ? "hl" : undefined}
          />
          {k === 2 ? (
            <IsoTopLabel origin={O} x={10} y={26} z={38} label="Penawaran" ink />
          ) : null}
        </g>
      ))}
    </svg>
  );
}
