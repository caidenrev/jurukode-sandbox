import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../IsoPrimitives";
import { box, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 200, y: 140 };
const LAYERS = [0, 1, 2] as const;

/**
 * Stacked isometric WhatsApp brief consultation wafers (`Section JuruKode` reference).
 */
export function KonsulScene({ className }: { className?: string }) {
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
          style={{ "--lift": `${k * 7}px` } as CSSProperties}
        >
          <IsoPrism
            faces={box(O, 0, 0, k * 22, 120, 64, 6)}
            className={k === 2 ? "hl" : undefined}
          />
          {k === 2 ? (
            <IsoTopLabel origin={O} x={10} y={24} z={50} label="WhatsApp" ink />
          ) : null}
        </g>
      ))}
    </svg>
  );
}
