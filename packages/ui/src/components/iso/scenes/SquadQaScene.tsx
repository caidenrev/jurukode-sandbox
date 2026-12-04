import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism } from "../IsoPrimitives";
import { box, topGroup, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 186, y: 70 };
const CONTAINERS = [0, 1, 2] as const;
const UPTIME_BARS = Array.from({ length: 24 }, (_, idx) => idx);

/**
 * Isometric QA & DevOps test containers and 24-bar uptime monitor (`disiplin-tim.html` `qa`).
 */
export function SquadQaScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />

      {CONTAINERS.map((index) => (
        <g key={index}>
          <IsoPrism
            faces={box(O, index * 56, 0, 0, 44, 44, 22)}
            className={index === 2 ? "hl" : undefined}
          />
          <g transform={topGroup(O, index * 56, 0, 22)}>
            <path
              d="M9 22L18 31L35 11"
              className="ck draw"
              style={{ "--len": "48", "--i": String(index) } as CSSProperties}
            />
          </g>
        </g>
      ))}

      <IsoPrism faces={box(O, -8, 60, 0, 172, 26, 4)} />
      <g transform={topGroup(O, -8, 60, 4)}>
        {UPTIME_BARS.map((idx) => (
          <rect
            key={idx}
            x={8 + idx * 6.7}
            y={8}
            width={4}
            height={10}
            rx={1.5}
            className="bar b"
          />
        ))}
      </g>
    </svg>
  );
}
