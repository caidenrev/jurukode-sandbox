import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism } from "../IsoPrimitives";
import { box, polyline, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 190, y: 100 };
const STATIC_CARDS: ReadonlyArray<readonly [number, number]> = [
  [10, 10],
  [10, 50],
  [60, 10],
];

/**
 * Isometric interactive sprint kanban board with moving card (`Section JuruKode` reference).
 */
export function SprintScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, 0, 0, 0, 150, 100, 6)} />
      {[50, 100].map((dividerX) => (
        <polyline
          key={dividerX}
          className="guide"
          points={polyline(O, [
            { x: dividerX, y: 4, z: 6 },
            { x: dividerX, y: 96, z: 6 },
          ])}
        />
      ))}
      {STATIC_CARDS.map(([cx, cy], idx) => (
        <IsoPrism key={idx} faces={box(O, cx, cy, 6, 30, 30, 10)} />
      ))}
      <g
        className="mv"
        style={{ "--dx": "43.3px", "--dy": "25px" } as CSSProperties}
      >
        <IsoPrism faces={box(O, 60, 50, 6, 30, 30, 10)} className="hl" />
      </g>
    </svg>
  );
}
