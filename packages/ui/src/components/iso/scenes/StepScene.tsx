import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism } from "../IsoPrimitives";
import { box, polyline, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 145, y: 120 };
const STEPS = [0, 1, 2, 3, 4] as const;

/**
 * Dark-slate 5-step ascending process staircase (`Section JuruKode` reference).
 */
export function StepScene({ className }: { className?: string }) {
  const ascentLine = polyline(
    O,
    STEPS.map((i) => ({
      x: i * 40 + 17,
      y: 20,
      z: 12 + i * 13 + 10,
    })),
  );

  const guideStem = polyline(O, [
    { x: 177, y: 20, z: 74 },
    { x: 177, y: 20, z: 100 },
  ]);

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      {STEPS.map((i) => (
        <IsoPrism
          key={i}
          faces={box(O, i * 40, 0, 0, 34, 40, 12 + i * 13)}
          className={i === 4 ? "hl" : undefined}
        />
      ))}
      <polyline
        className="ln draw"
        points={ascentLine}
        style={{ "--len": "300" } as CSSProperties}
      />
      <polyline className="guide" points={guideStem} />
    </svg>
  );
}
