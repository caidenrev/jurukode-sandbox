import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../IsoPrimitives";
import { box, polyline, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 150, y: 125 };

const CLEAN_LAYERS: ReadonlyArray<readonly [number, number, string]> = [
  [0, 48, "Route"],
  [70, 24, "Service"],
  [140, 0, "DB"],
];

const SPAGHETTI_BOXES: ReadonlyArray<readonly [number, number, number]> = [
  [0, 0, 6],
  [90, 6, 0],
  [20, 60, 24],
  [96, 66, 8],
  [50, 34, 36],
];

const SORTED_SPAGHETTI_BOXES = [...SPAGHETTI_BOXES].sort(
  (a, b) => a[0] + a[1] - (b[0] + b[1]),
);

const SPAGHETTI_CENTERS = SPAGHETTI_BOXES.map(
  ([bx, by, bz]) => [bx + 19, by + 19, bz + 12] as const,
);

const SPAGHETTI_EDGES: ReadonlyArray<readonly [number, number]> = [
  [0, 2],
  [1, 2],
  [0, 3],
  [1, 3],
  [4, 0],
  [4, 3],
  [2, 1],
];

export interface ArchSceneProps {
  mode?: "sebelum" | "sesudah";
  className?: string;
}

/**
 * Dual-mode architecture SVG toggling smoothly between clean layered modules
 * and tangled legacy blocks (`Section JuruKode` reference).
 */
export function ArchScene({ mode = "sesudah", className }: ArchSceneProps) {
  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      data-mode={mode === "sebelum" ? "before" : "after"}
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />

      <g className="aft">
        {CLEAN_LAYERS.map(([lx, lz, label], index) => (
          <g key={label}>
            <IsoPrism
              faces={box(O, lx, 0, lz, 60, 60, 12)}
              className={index === 2 ? "hl" : undefined}
            />
            <IsoTopLabel origin={O} x={lx + 6} y={22} z={lz + 12} label={label} ink />
          </g>
        ))}
        <polyline
          className="ln flow"
          points={polyline(O, [
            { x: 30, y: 30, z: 60 },
            { x: 100, y: 30, z: 36 },
          ])}
        />
        <polyline
          className="ln flow"
          points={polyline(O, [
            { x: 100, y: 30, z: 36 },
            { x: 170, y: 30, z: 12 },
          ])}
        />
      </g>

      <g className="bef">
        {SORTED_SPAGHETTI_BOXES.map(([bx, by, bz], index) => (
          <IsoPrism
            key={index}
            faces={box(O, bx, by, bz, 38, 38, 12)}
            className="hot"
          />
        ))}
        {SPAGHETTI_EDGES.map(([fromIdx, toIdx], index) => {
          const from = SPAGHETTI_CENTERS[fromIdx];
          const to = SPAGHETTI_CENTERS[toIdx];
          if (!from || !to) return null;
          return (
            <polyline
              key={index}
              className="ln red"
              points={polyline(O, [
                { x: from[0], y: from[1], z: from[2] },
                { x: to[0], y: to[1], z: to[2] },
              ])}
            />
          );
        })}
      </g>
    </svg>
  );
}
