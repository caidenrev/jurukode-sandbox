import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../IsoPrimitives";
import { box, fp, pt, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 210, y: 140 };
const STACK = [0, 1, 2] as const;

/**
 * Isometric live deployment stack levitating over shadow pad (`Section JuruKode` reference).
 */
export function DeployScene({ className }: { className?: string }) {
  const shadowPoly = fp(
    pt(O, -28, -28, 4),
    pt(O, 28, -28, 4),
    pt(O, 28, 28, 4),
    pt(O, -28, 28, 4),
  );

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, -60, -60, 0, 120, 120, 4)} />
      <polygon className="sh" points={shadowPoly} />
      <g className="up" style={{ "--lift": "16px" } as CSSProperties}>
        {STACK.map((k) => (
          <IsoPrism
            key={k}
            faces={box(O, -28, -28, 4 + k * 13, 56, 56, 10)}
            className={k === 2 ? "hl" : undefined}
          />
        ))}
        <IsoTopLabel origin={O} x={-20} y={-20} z={40} label="Live" ink />
      </g>
    </svg>
  );
}
