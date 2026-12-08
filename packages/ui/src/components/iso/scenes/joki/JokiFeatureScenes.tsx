import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoSign, IsoTopLabel } from "../../IsoPrimitives";
import { box, polyline, sign, topGroup, type IsoOrigin } from "../../helpers";
import "../../iso.css";

const FEATURE_ORIGIN: IsoOrigin = { x: 182, y: 82 };

/**
 * 01. Clean commented code slab linked to two floating explanation note blocks.
 */
export function JokiCodeExplainScene({ className }: { className?: string }) {
  const O = FEATURE_ORIGIN;
  const calloutA = polyline(O, [
    { x: 64, y: 24, z: 16 },
    { x: 96, y: 18, z: 24 },
  ]);
  const calloutB = polyline(O, [
    { x: 64, y: 58, z: 16 },
    { x: 96, y: 66, z: 24 },
  ]);

  return (
    <svg
      viewBox="0 0 420 240"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={240} />
      <IsoPrism faces={box(O, -8, -6, 0, 180, 96, 6)} />

      {/* Main Code Slab */}
      <g className="up" style={{ "--lift": "6px", "--i": "0" } as CSSProperties}>
        <IsoPrism faces={box(O, 2, 6, 6, 64, 74, 12)} />
        <g transform={topGroup(O, 2, 6, 18)}>
          <rect x={8} y={10} width={34} height={5} rx={1.5} className="bar b" />
          <rect x={8} y={22} width={46} height={4} rx={1.5} className="bar" />
          <rect x={8} y={32} width={38} height={4} rx={1.5} className="bar g" />
          <rect x={8} y={42} width={44} height={4} rx={1.5} className="bar" />
          <rect x={8} y={54} width={32} height={4} rx={1.5} className="bar b" />
        </g>
      </g>

      {/* Explanation Notes */}
      <g className="up" style={{ "--lift": "9px", "--i": "1" } as CSSProperties}>
        <IsoPrism faces={box(O, 96, 6, 10, 62, 30, 12)} className="hl" />
        <IsoTopLabel origin={O} x={104} y={12} z={22} label="// ALUR" ink />
      </g>
      <g className="up" style={{ "--lift": "9px", "--i": "2" } as CSSProperties}>
        <IsoPrism faces={box(O, 96, 48, 10, 62, 30, 12)} className="hl" led />
        <IsoTopLabel origin={O} x={104} y={54} z={22} label="README" ink />
      </g>

      <polyline className="guide" points={calloutA} />
      <polyline className="guide" points={calloutB} />
    </svg>
  );
}

/**
 * 02. Flexible revision loop: draft v1 -> review checkpoint -> approved ACC slab.
 */
export function JokiRevisionScene({ className }: { className?: string }) {
  const O = FEATURE_ORIGIN;
  const loopPath = polyline(O, [
    { x: 48, y: 40, z: 18 },
    { x: 82, y: 18, z: 32 },
    { x: 118, y: 40, z: 24 },
  ]);

  return (
    <svg
      viewBox="0 0 420 240"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={240} />
      <IsoPrism faces={box(O, -10, -4, 0, 184, 92, 6)} />

      {/* Draft v1 */}
      <g className="up" style={{ "--lift": "5px", "--i": "0" } as CSSProperties}>
        <IsoPrism faces={box(O, 2, 10, 6, 48, 66, 10)} />
        <g transform={topGroup(O, 2, 10, 16)}>
          <rect x={8} y={10} width={28} height={5} rx={1.5} className="bar r" />
          <rect x={8} y={24} width={32} height={4} rx={1.5} className="bar" />
          <rect x={8} y={34} width={26} height={4} rx={1.5} className="bar" />
        </g>
        <IsoTopLabel origin={O} x={8} y={56} z={16} label="REVISI" />
      </g>

      {/* Checkpoint */}
      <g className="up" style={{ "--lift": "8px", "--i": "1" } as CSSProperties}>
        <IsoPrism faces={box(O, 66, 8, 6, 36, 34, 18)} />
      </g>

      {/* Approved ACC */}
      <g className="up" style={{ "--lift": "11px", "--i": "2" } as CSSProperties}>
        <IsoPrism faces={box(O, 114, 10, 6, 50, 66, 20)} className="hl" led />
        <g transform={topGroup(O, 114, 10, 26)}>
          <rect x={8} y={10} width={32} height={5} rx={1.5} className="bar g" />
          <rect x={8} y={24} width={34} height={4} rx={1.5} className="bar b" />
          <rect x={8} y={34} width={30} height={4} rx={1.5} className="bar b" />
        </g>
        <IsoTopLabel origin={O} x={122} y={56} z={26} label="ACC" ink />
      </g>

      <polyline
        className="ln draw flow"
        points={loopPath}
        style={{ "--len": "160" } as CSSProperties}
      />
    </svg>
  );
}

/**
 * 03. Protected student identity & file vault with double isometric perimeter rails.
 */
export function JokiPrivacyScene({ className }: { className?: string }) {
  const O = FEATURE_ORIGIN;
  const outerGuard = polyline(O, [
    { x: 4, y: 4, z: 8 },
    { x: 162, y: 4, z: 8 },
    { x: 162, y: 84, z: 8 },
    { x: 4, y: 84, z: 8 },
    { x: 4, y: 4, z: 8 },
  ]);

  return (
    <svg
      viewBox="0 0 420 240"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={240} />
      <IsoPrism faces={box(O, -6, -4, 0, 178, 96, 6)} />

      {/* 4 Corner Guard Posts */}
      {[
        [10, 10],
        [140, 10],
        [10, 64],
        [140, 64],
      ].map(([x, y], idx) => (
        <IsoPrism
          key={`${x}-${y}`}
          faces={box(O, x, y, 6, 16, 16, 18)}
          className="up"
          index={idx}
          lift={4}
        />
      ))}

      {/* Central Sealed File Core */}
      <g className="up" style={{ "--lift": "10px", "--i": "1" } as CSSProperties}>
        <IsoPrism faces={box(O, 50, 20, 6, 68, 52, 26)} className="hl" led />
        <IsoTopLabel origin={O} x={58} y={36} z={32} label="PRIVAT" ink />
      </g>

      <polyline className="guide" points={outerGuard} />
    </svg>
  );
}

/**
 * 04. Modular 3x2 grid representing 44 student packages starting from Rp 10rb.
 */
export function JokiPackagesScene({ className }: { className?: string }) {
  const O = FEATURE_ORIGIN;
  const badge = sign(O, 98, 28, 66, "Mulai 10rb", 70);
  const heights = [10, 14, 18, 12, 20, 28] as const;

  return (
    <svg
      viewBox="0 0 420 240"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={240} />
      <IsoPrism faces={box(O, -6, -4, 0, 176, 92, 6)} />

      {heights.map((h, idx) => {
        const col = idx % 3;
        const row = Math.floor(idx / 3);
        const isTop = idx === 5;
        return (
          <IsoPrism
            key={idx}
            faces={box(O, 10 + col * 52, 8 + row * 38, 6, 40, 28, h)}
            className={isTop ? "up hl" : "up"}
            index={idx}
            lift={isTop ? 10 : 5}
            led={isTop}
          />
        );
      })}

      <polyline
        className="guide"
        points={polyline(O, [
          { x: 132, y: 40, z: 36 },
          { x: 132, y: 40, z: 66 },
        ])}
      />
      <IsoSign geometry={badge} />
    </svg>
  );
}
