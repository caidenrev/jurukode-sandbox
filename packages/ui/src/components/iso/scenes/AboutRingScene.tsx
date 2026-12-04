import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism } from "../IsoPrimitives";
import { box, topGroup, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 133, y: 20 };

/**
 * Isometric 98% radial gauge visual adapted cleanly from `partner-engineering.html`.
 */
export function AboutRingScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 300 130"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={300} height={130} />
      <IsoPrism faces={box(O, 0, 0, 0, 110, 70, 4)} />
      <g transform={topGroup(O, 55, 35, 4)}>
        <circle
          r={20}
          className="ring"
          style={{ stroke: "var(--iso-guide)" }}
        />
        <circle
          r={20}
          className="ring draw"
          pathLength={100}
          transform="rotate(-90)"
          style={
            {
              "--len": "100",
              strokeDasharray: "98 100",
              strokeWidth: 3,
            } as CSSProperties
          }
        />
      </g>
      <IsoPrism
        faces={box(O, 8, 48, 4, 24, 16, 10)}
        className="up hl"
        lift={6}
      />
    </svg>
  );
}
