import { IsoBgGrid, IsoPrism } from "../IsoPrimitives";
import { box, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 130, y: 10 };

/**
 * 40 isometric project tiles (`8x5` grid = 40+ delivered projects)
 * adapted cleanly from `partner-engineering.html`.
 */
export function AboutTilesScene({ className }: { className?: string }) {
  const tiles = Array.from({ length: 40 }, (_, k) => {
    const i = k % 8;
    const j = Math.floor(k / 8);
    return {
      key: k,
      faces: box(O, i * 16, j * 16, 0, 12, 12, 4),
      highlighted: k === 39,
      stepIndex: i + j,
    };
  });

  return (
    <svg
      viewBox="0 0 300 130"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={300} height={130} />
      {tiles.map((tile) => (
        <IsoPrism
          key={tile.key}
          faces={tile.faces}
          className={tile.highlighted ? "up hl" : "up"}
          index={tile.stepIndex}
          lift={5}
        />
      ))}
    </svg>
  );
}
