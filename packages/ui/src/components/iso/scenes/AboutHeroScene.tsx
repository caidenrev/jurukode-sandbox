import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism } from "../IsoPrimitives";
import { box, topGroup, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 229, y: 70 };

/**
 * 3-card isometric platform hero visual (trend chart, UI wireframe, 98% gauge)
 * adapted cleanly from `partner-engineering.html`.
 */
export function AboutHeroScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 300"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={560} height={300} />
      <IsoPrism faces={box(O, 0, 0, 0, 250, 130, 6)} />

      {/* Card A: ascending ROI / telemetry sparkline */}
      <g
        className="up"
        style={{ "--lift": "5px", "--i": "0" } as CSSProperties}
      >
        <IsoPrism faces={box(O, 12, 12, 6, 70, 106, 8)} />
        <g transform={topGroup(O, 12, 12, 14)}>
          <polyline
            className="ln draw"
            points="8,92 22,72 34,80 48,46 62,22"
            style={{ "--len": "140" } as CSSProperties}
          />
          <circle cx={62} cy={22} r={2.5} fill="var(--iso-blue)" />
        </g>
      </g>

      {/* Card B: modular wireframe & conversion action */}
      <g
        className="up"
        style={{ "--lift": "8px", "--i": "1" } as CSSProperties}
      >
        <IsoPrism faces={box(O, 92, 12, 6, 64, 106, 8)} />
        <g transform={topGroup(O, 92, 12, 14)}>
          <rect x={8} y={10} width={40} height={5} rx={1.5} className="bar" />
          <rect x={8} y={20} width={28} height={4} rx={1.5} className="bar" />
          <rect x={8} y={34} width={48} height={30} rx={1.5} className="bar" />
          <rect x={8} y={74} width={40} height={5} rx={1.5} className="bar b" />
        </g>
      </g>

      {/* Card C: highlighted 98% radial reliability indicator */}
      <g
        className="up"
        style={{ "--lift": "12px", "--i": "2" } as CSSProperties}
      >
        <IsoPrism faces={box(O, 166, 12, 6, 70, 106, 22)} className="hl" />
        <g transform={topGroup(O, 166, 12, 28)}>
          <circle
            cx={35}
            cy={53}
            r={20}
            className="ring"
            style={{ stroke: "var(--iso-guide)" }}
          />
          <circle
            cx={35}
            cy={53}
            r={20}
            className="ring draw"
            pathLength={100}
            transform="rotate(-90 35 53)"
            style={
              {
                "--len": "100",
                strokeDasharray: "98 100",
                strokeWidth: 3,
              } as CSSProperties
            }
          />
        </g>
      </g>
    </svg>
  );
}
