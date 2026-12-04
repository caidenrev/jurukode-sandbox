import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../IsoPrimitives";
import { box, polyline, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 195, y: 70 };
const NODES: ReadonlyArray<readonly [number, number, string]> = [
  [0, 40, "REST API"],
  [100, 0, "Payment"],
  [100, 80, "LLM RAG"],
];

/**
 * Isometric Backend, Payment & AI LLM RAG connected services scene (`disiplin-tim.html` `back`).
 */
export function SquadBackScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />

      {NODES.map(([nx, ny, label], index) => (
        <g key={label}>
          <IsoPrism
            faces={box(O, nx, ny, 0, 56, 40, 16)}
            className={index === 0 ? "hl" : undefined}
          />
          <IsoTopLabel origin={O} x={nx + 6} y={ny + 14} z={16} label={label} ink />
        </g>
      ))}

      <polyline
        className="ln flow"
        points={polyline(O, [
          { x: 56, y: 60, z: 20 },
          { x: 78, y: 60, z: 20 },
          { x: 78, y: 20, z: 20 },
          { x: 100, y: 20, z: 20 },
        ])}
      />
      <polyline
        className="ln flow"
        points={polyline(O, [
          { x: 56, y: 60, z: 20 },
          { x: 78, y: 60, z: 20 },
          { x: 78, y: 100, z: 20 },
          { x: 100, y: 100, z: 20 },
        ])}
      />
    </svg>
  );
}
