import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../IsoPrimitives";
import { box, topGroup, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 190, y: 115 };
const CARD_XS = [10, 56, 102] as const;

/**
 * Isometric Frontend & UI/UX wireframe scene with floating Next.js hero and cards (`disiplin-tim.html` `front`).
 */
export function SquadFrontScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, 0, 0, 0, 150, 100, 6)} />
      <g transform={topGroup(O, 0, 0, 6)}>
        <rect x={8} y={8} width={50} height={5} rx={1.5} className="bar" />
        <rect x={100} y={8} width={14} height={5} rx={1.5} className="bar" />
        <rect x={120} y={8} width={14} height={5} rx={1.5} className="bar" />
      </g>

      <g className="up" style={{ "--lift": "6px" } as CSSProperties}>
        <IsoPrism faces={box(O, 10, 22, 6, 130, 32, 10)} className="hl" />
        <IsoTopLabel origin={O} x={18} y={28} z={16} label="Next.js" ink />
      </g>

      {CARD_XS.map((cx, index) => (
        <IsoPrism
          key={cx}
          faces={box(O, cx, 62, 6, 38, 30, 6)}
          className="up"
          lift={8}
          index={index + 1}
        />
      ))}
    </svg>
  );
}
