import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism } from "../IsoPrimitives";
import { box, topGroup, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 170, y: 80 };

/**
 * Dark-slate Clean Code before/after tablet comparison (`Section JuruKode` reference).
 */
export function CleanScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 240"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={240} />
      <IsoPrism faces={box(O, 0, 0, 0, 70, 80, 8)} />
      <g transform={topGroup(O, 0, 0, 8)}>
        <rect x={8} y={8} width={36} height={5} rx={1.5} className="bar r" />
        <rect x={8} y={20} width={50} height={4} rx={1.5} className="bar" />
        <rect x={8} y={30} width={40} height={4} rx={1.5} className="bar" />
        <rect x={8} y={40} width={46} height={4} rx={1.5} className="bar" />
      </g>

      <g className="up" style={{ "--lift": "8px" } as CSSProperties}>
        <IsoPrism faces={box(O, 90, 0, 0, 70, 80, 8)} className="hl" />
        <g transform={topGroup(O, 90, 0, 8)}>
          <rect x={8} y={8} width={36} height={5} rx={1.5} className="bar g" />
          <rect x={8} y={20} width={50} height={4} rx={1.5} className="bar b" />
          <rect x={8} y={30} width={44} height={4} rx={1.5} className="bar b" />
          <rect x={8} y={42} width={54} height={4} rx={1.5} className="bar" />
        </g>
      </g>
    </svg>
  );
}
