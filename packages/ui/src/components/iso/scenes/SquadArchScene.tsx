import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../IsoPrimitives";
import { box, polyline, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 193, y: 150 };
const CORNERS: ReadonlyArray<readonly [number, number]> = [
  [0, 0],
  [110, 0],
  [110, 70],
  [0, 70],
];
const LAYERS: ReadonlyArray<readonly [string, number]> = [
  ["Database", 0],
  ["API", 1],
  ["Modul", 2],
];

/**
 * Isometric Solution Architect 3-layer Database/API/Modul stack (`disiplin-tim.html` `arch`).
 */
export function SquadArchScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      {CORNERS.map(([cx, cy], idx) => (
        <polyline
          key={idx}
          className="guide"
          points={polyline(O, [
            { x: cx, y: cy, z: 0 },
            { x: cx, y: cy, z: 58 },
          ])}
        />
      ))}

      {LAYERS.map(([label, k]) => (
        <g
          key={label}
          className="up"
          style={{ "--lift": `${k * 7}px` } as CSSProperties}
        >
          <IsoPrism
            faces={box(O, 0, 0, k * 26, 110, 70, 6)}
            className={k === 2 ? "hl" : undefined}
          />
          <IsoTopLabel
            origin={O}
            x={8}
            y={44}
            z={k * 26 + 6}
            label={label}
            ink
          />
        </g>
      ))}
    </svg>
  );
}
