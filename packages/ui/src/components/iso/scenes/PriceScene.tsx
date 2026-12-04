import { IsoBgGrid, IsoPrism, IsoSign } from "../IsoPrimitives";
import { box, polyline, sign, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 170, y: 78 };

/**
 * Isometric 17-package transparent pricing matrix (`Section JuruKode` reference).
 */
export function PriceScene({ className }: { className?: string }) {
  const cubes = Array.from({ length: 17 }, (_, k) => {
    const i = k % 6;
    const j = Math.floor(k / 6);
    return {
      key: k,
      faces: box(O, i * 30, j * 30, 0, 22, 22, 8),
      highlighted: k === 0,
      stepIndex: i + j,
    };
  });

  const badge = sign(O, -37, -10, 34, "Mulai Rp 1 juta", 96);

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      {cubes.map((cube) => (
        <IsoPrism
          key={cube.key}
          faces={cube.faces}
          className={cube.highlighted ? "up hl" : "up"}
          index={cube.stepIndex}
          lift={8}
        />
      ))}
      <polyline
        className="guide"
        points={polyline(O, [
          { x: 11, y: -2, z: 34 },
          { x: 11, y: 11, z: 8 },
        ])}
      />
      <IsoSign geometry={badge} />
    </svg>
  );
}
