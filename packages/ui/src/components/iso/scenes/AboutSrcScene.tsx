import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism } from "../IsoPrimitives";
import { box, fp, pt, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 124, y: 20 };
const STACK = [0, 1, 2] as const;

/**
 * Isometric 100% source-code ownership handover animation (`disiplin-tim.html` `src`).
 */
export function AboutSrcScene({ className }: { className?: string }) {
  const basePlate = box(O, 0, 0, 0, 130, 70, 4);
  const clientSlot = fp(
    pt(O, 86, 20, 4),
    pt(O, 122, 20, 4),
    pt(O, 122, 52, 4),
    pt(O, 86, 52, 4),
  );

  return (
    <svg
      viewBox="0 0 300 130"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={300} height={130} />
      <IsoPrism faces={basePlate} />
      <polygon className="guide" points={clientSlot} />

      <g
        className="mv"
        style={{ "--dx": "67.5px", "--dy": "39px" } as CSSProperties}
      >
        {STACK.map((k) => (
          <IsoPrism
            key={k}
            faces={box(O, 8, 20, 4 + k * 7, 36, 32, 6)}
            className={k === 2 ? "hl" : undefined}
          />
        ))}
      </g>
    </svg>
  );
}
