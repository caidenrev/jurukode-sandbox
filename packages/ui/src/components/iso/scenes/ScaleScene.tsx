import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../IsoPrimitives";
import { box, fp, pt, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 190, y: 100 };

const BASE_MODULES: ReadonlyArray<readonly [number, number, string]> = [
  [12, 12, "TS"],
  [84, 12, "SQL"],
  [12, 58, "API"],
];

/**
 * Isometric extensible TS / SQL / API modular board (`Section JuruKode` reference).
 */
export function ScaleScene({ className }: { className?: string }) {
  const board = box(O, 0, 0, 0, 150, 100, 8);
  const slotOutline = fp(
    pt(O, 84, 58, 8),
    pt(O, 138, 58, 8),
    pt(O, 138, 92, 8),
    pt(O, 84, 92, 8),
  );
  const extraModule = box(O, 84, 58, 8, 54, 34, 14);

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={board} />

      {BASE_MODULES.map(([mx, my, label]) => (
        <g key={label}>
          <IsoPrism faces={box(O, mx, my, 8, 54, 34, 14)} />
          <IsoTopLabel origin={O} x={mx + 6} y={my + 4} z={22} label={label} ink />
        </g>
      ))}

      <polygon className="guide" points={slotOutline} />

      <g className="pop">
        <IsoPrism faces={extraModule} className="hl" />
        <IsoTopLabel origin={O} x={90} y={62} z={22} label="modul" ink />
      </g>
    </svg>
  );
}
