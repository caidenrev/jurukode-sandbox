import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoSign, IsoTopLabel } from "../../IsoPrimitives";
import { box, polyline, sign, topGroup, type IsoOrigin } from "../../helpers";
import "../../iso.css";

const WHY_ORIGIN: IsoOrigin = { x: 170, y: 98 };

/**
 * Brand-tone isometric student-friendly pricing staircase + "Mulai 10rb" badge.
 */
export function JokiWhyBudgetScene({ className }: { className?: string }) {
  const O = WHY_ORIGIN;
  const badge = sign(O, 98, 20, 96, "Mulai 10rb", 80);
  const heights = [12, 22, 34, 48] as const;

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, -8, -8, 0, 192, 74, 6)} />

      {heights.map((h, idx) => (
        <IsoPrism
          key={idx}
          faces={box(O, 6 + idx * 42, 8, 6, 28, 38, h)}
          className={idx === 0 ? "up hl" : "up"}
          index={idx}
          lift={6}
          led={idx === 0}
        />
      ))}

      <polyline
        className="guide"
        points={polyline(O, [
          { x: 144, y: 26, z: 60 },
          { x: 144, y: 26, z: 96 },
        ])}
      />
      <IsoSign geometry={badge} />
    </svg>
  );
}

/**
 * Brand-tone central hub prism linked radially to surrounding IT specialization cubes.
 */
export function JokiWhySpecsScene({ className }: { className?: string }) {
  const O: IsoOrigin = { x: 195, y: 92 };
  const satellites = [
    { x: 4, y: 12, label: "WEB" },
    { x: 132, y: 12, label: "ML" },
    { x: 4, y: 66, label: "IOT" },
    { x: 132, y: 66, label: "TA" },
  ] as const;

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, -8, -6, 0, 184, 104, 6)} />

      {satellites.map((sat, idx) => (
        <g key={sat.label}>
          <polyline
            className="ln draw"
            points={polyline(O, [
              { x: sat.x + 18, y: sat.y + 14, z: 18 },
              { x: 84, y: 50, z: 24 },
            ])}
            style={{ "--len": "110" } as CSSProperties}
          />
          <g
            className="up"
            style={{ "--lift": "5px", "--i": String(idx) } as CSSProperties}
          >
            <IsoPrism faces={box(O, sat.x, sat.y, 6, 36, 26, 12)} />
            <IsoTopLabel origin={O} x={sat.x + 4} y={sat.y + 6} z={18} label={sat.label} />
          </g>
        </g>
      ))}

      <g className="up" style={{ "--lift": "10px", "--i": "2" } as CSSProperties}>
        <IsoPrism faces={box(O, 60, 30, 6, 50, 40, 26)} className="hl" led />
        <IsoTopLabel origin={O} x={68} y={40} z={32} label="11 SKILL" ink />
      </g>
    </svg>
  );
}

/**
 * Brand-tone thesis defense briefing podium with checklist and "Siap Sidang" badge.
 */
export function JokiWhyBriefingScene({ className }: { className?: string }) {
  const O = WHY_ORIGIN;
  const badge = sign(O, 98, 20, 88, "Siap Sidang", 82);

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, -6, -6, 0, 188, 92, 6)} />

      <g className="up" style={{ "--lift": "6px", "--i": "0" } as CSSProperties}>
        <IsoPrism faces={box(O, 8, 12, 6, 76, 62, 14)} />
        <g transform={topGroup(O, 8, 12, 20)}>
          <rect x={10} y={12} width={54} height={5} rx={1.5} className="bar b" />
          <rect x={10} y={24} width={44} height={4} rx={1.5} className="bar" />
          <rect x={10} y={34} width={48} height={4} rx={1.5} className="bar" />
        </g>
      </g>

      <g className="up" style={{ "--lift": "10px", "--i": "1" } as CSSProperties}>
        <IsoPrism faces={box(O, 102, 16, 6, 58, 54, 22)} className="hl" led />
        <g transform={topGroup(O, 102, 16, 28)}>
          <polyline
            className="ck draw"
            points="16,26 24,34 40,18"
            style={{ "--len": "50" } as CSSProperties}
          />
        </g>
      </g>

      <polyline
        className="guide"
        points={polyline(O, [
          { x: 132, y: 24, z: 38 },
          { x: 132, y: 24, z: 88 },
        ])}
      />
      <IsoSign geometry={badge} />
    </svg>
  );
}

/**
 * Brand-tone sealed private archive vault with dashed perimeter + "100% Privat" badge.
 */
export function JokiWhyPrivacyScene({ className }: { className?: string }) {
  const O = WHY_ORIGIN;
  const badge = sign(O, 98, 20, 88, "100% Privat", 84);
  const guardBox = polyline(O, [
    { x: 18, y: 10, z: 8 },
    { x: 158, y: 10, z: 8 },
    { x: 158, y: 74, z: 8 },
    { x: 18, y: 74, z: 8 },
    { x: 18, y: 10, z: 8 },
  ]);

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      data-tone="brand"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, -6, -4, 0, 188, 92, 6)} />
      <polyline className="guide" points={guardBox} />

      <g className="up" style={{ "--lift": "9px", "--i": "0" } as CSSProperties}>
        <IsoPrism faces={box(O, 54, 18, 6, 70, 50, 26)} className="hl" led />
        <IsoTopLabel origin={O} x={64} y={36} z={32} label="AMAN" ink />
      </g>

      <polyline
        className="guide"
        points={polyline(O, [
          { x: 120, y: 24, z: 40 },
          { x: 120, y: 24, z: 88 },
        ])}
      />
      <IsoSign geometry={badge} />
    </svg>
  );
}
