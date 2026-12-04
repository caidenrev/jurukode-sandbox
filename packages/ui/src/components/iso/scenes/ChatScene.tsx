import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../IsoPrimitives";
import { box, polyline, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 230, y: 80 };

/**
 * Isometric direct Brief-to-Engineer WhatsApp flow (`Section JuruKode` reference).
 */
export function ChatScene({ className }: { className?: string }) {
  const briefPad = box(O, 0, 0, 0, 96, 50, 6);
  const engineerPad = box(O, 0, 92, 0, 96, 50, 6);
  const linkPath = polyline(O, [
    { x: 48, y: 50, z: 6 },
    { x: 48, y: 92, z: 6 },
  ]);

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={briefPad} />
      <IsoTopLabel origin={O} x={8} y={10} z={6} label="Brief Anda" ink />

      <polyline className="ln flow" points={linkPath} />

      <g className="up" style={{ "--lift": "6px" } as CSSProperties}>
        <IsoPrism faces={engineerPad} className="hl" />
        <IsoTopLabel origin={O} x={8} y={102} z={6} label="Tim engineer" ink />
      </g>
    </svg>
  );
}
