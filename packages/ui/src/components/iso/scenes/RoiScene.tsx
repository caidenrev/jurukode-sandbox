import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoSign } from "../IsoPrimitives";
import { box, polyline, sign, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 150, y: 105 };
const HEIGHTS = [14, 26, 40, 58] as const;

export interface IsoSceneProps {
  className?: string;
}

/**
 * Isometric ROI & conversion staircase chart (`Section JuruKode` reference).
 */
export function RoiScene({ className }: IsoSceneProps) {
  const basePlate = box(O, -10, -10, 0, 190, 70, 6);
  const badge = sign(O, 106, 17, 108, "Konversi", 86);

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={basePlate} />
      {HEIGHTS.map((height, index) => (
        <IsoPrism
          key={index}
          faces={box(O, 6 + index * 42, 6, 6, 28, 38, height)}
          className={index === 3 ? "up hl" : "up"}
          index={index}
          lift={6}
        />
      ))}
      <polyline
        className="ln draw up"
        points={polyline(
          O,
          HEIGHTS.map((height, index) => ({
            x: 20 + index * 42,
            y: 25,
            z: 6 + height + 10,
          })),
        )}
        style={{ "--len": "260", "--lift": "6px" } as CSSProperties}
      />
      <polyline
        className="guide"
        points={polyline(O, [
          { x: 146, y: 25, z: 74 },
          { x: 146, y: 25, z: 108 },
        ])}
      />
      <IsoSign geometry={badge} />
    </svg>
  );
}
