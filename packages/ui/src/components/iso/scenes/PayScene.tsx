import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../IsoPrimitives";
import { box, polyline, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 157, y: 70 };

/**
 * Dark-slate idempotent webhook flow rejecting duplicate POST callbacks (`Section JuruKode` reference).
 */
export function PayScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 240"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={240} />

      <g className="up" style={{ "--lift": "6px" } as CSSProperties}>
        <IsoPrism faces={box(O, 0, 0, 0, 44, 56, 10)} className="hl" />
        <IsoTopLabel origin={O} x={6} y={22} z={10} label="INV" ink />
      </g>

      <IsoPrism faces={box(O, 70, 0, 0, 44, 26, 6)} />
      <IsoTopLabel origin={O} x={76} y={8} z={6} label="POST" ink />

      <g className="dim">
        <IsoPrism faces={box(O, 70, 40, 0, 44, 26, 6)} />
        <IsoTopLabel origin={O} x={76} y={48} z={6} label="POST" />
      </g>

      <IsoPrism faces={box(O, 140, 16, 0, 48, 48, 12)} className="ok" />
      <IsoTopLabel origin={O} x={146} y={30} z={12} label="Lunas" ink />

      <polyline
        className="ln flow"
        points={polyline(O, [
          { x: 44, y: 28, z: 8 },
          { x: 58, y: 28, z: 8 },
          { x: 58, y: 13, z: 8 },
          { x: 70, y: 13, z: 8 },
        ])}
      />
      <polyline
        className="ln flow"
        points={polyline(O, [
          { x: 114, y: 13, z: 8 },
          { x: 127, y: 13, z: 8 },
          { x: 127, y: 40, z: 8 },
          { x: 140, y: 40, z: 8 },
        ])}
      />
      <polyline
        className="ln red"
        points={polyline(O, [
          { x: 114, y: 53, z: 8 },
          { x: 127, y: 53, z: 8 },
        ])}
      />
    </svg>
  );
}
