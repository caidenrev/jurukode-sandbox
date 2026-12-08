import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../../IsoPrimitives";
import { box, polyline, topGroup, type IsoOrigin } from "../../helpers";
import "../../iso.css";

const PROCESS_ORIGIN: IsoOrigin = { x: 185, y: 92 };

/**
 * Curving 5-node isometric campus delivery pipeline for ProcessBentoGrid visualSlot.
 */
export function JokiJourneyScene({ className }: { className?: string }) {
  const O: IsoOrigin = { x: 175, y: 88 };
  const nodes = [
    { x: 4, y: 12, h: 12, hl: false },
    { x: 56, y: 12, h: 18, hl: false },
    { x: 56, y: 64, h: 24, hl: false },
    { x: 112, y: 64, h: 32, hl: false },
    { x: 162, y: 64, h: 42, hl: true },
  ] as const;

  const route = polyline(
    O,
    nodes.map((n) => ({ x: n.x + 16, y: n.y + 16, z: n.h + 10 })),
  );

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, -8, -4, 0, 212, 114, 6)} />
      {nodes.map((node, idx) => (
        <IsoPrism
          key={idx}
          faces={box(O, node.x, node.y, 6, 32, 32, node.h)}
          className={node.hl ? "up hl" : "up"}
          index={idx}
          lift={node.hl ? 10 : 5}
          led={node.hl}
        />
      ))}
      <polyline
        className="ln draw flow"
        points={route}
        style={{ "--len": "280" } as CSSProperties}
      />
    </svg>
  );
}

/**
 * 01. Brief & Soal submission via WhatsApp chat module.
 */
export function JokiBriefScene({ className }: { className?: string }) {
  const O = PROCESS_ORIGIN;
  const sendLine = polyline(O, [
    { x: 48, y: 40, z: 22 },
    { x: 112, y: 40, z: 24 },
  ]);

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, -8, -4, 0, 174, 92, 6)} />

      <g className="up" style={{ "--lift": "6px", "--i": "0" } as CSSProperties}>
        <IsoPrism faces={box(O, 4, 12, 6, 52, 60, 14)} />
        <g transform={topGroup(O, 4, 12, 20)}>
          <rect x={8} y={10} width={34} height={5} rx={1.5} className="bar b" />
          <rect x={8} y={22} width={36} height={4} rx={1.5} className="bar" />
          <rect x={8} y={32} width={28} height={4} rx={1.5} className="bar" />
        </g>
        <IsoTopLabel origin={O} x={10} y={50} z={20} label="BRIEF" />
      </g>

      <g className="up" style={{ "--lift": "9px", "--i": "1" } as CSSProperties}>
        <IsoPrism faces={box(O, 100, 16, 6, 54, 54, 18)} className="hl" led />
        <IsoTopLabel origin={O} x={112} y={32} z={24} label="WA" ink />
      </g>

      <polyline
        className="ln draw flow"
        points={sendLine}
        style={{ "--len": "100" } as CSSProperties}
      />
    </svg>
  );
}

/**
 * 02. Free estimate & best-fit package selection among 3 tiers.
 */
export function JokiEstimateScene({ className }: { className?: string }) {
  const O = PROCESS_ORIGIN;
  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, -8, -4, 0, 176, 90, 6)} />

      {[0, 1, 2].map((idx) => (
        <g
          key={idx}
          className="up"
          style={{ "--lift": idx === 1 ? "10px" : "4px", "--i": String(idx) } as CSSProperties}
        >
          <IsoPrism
            faces={box(O, 8 + idx * 54, 14, 6, 40, 56, idx === 1 ? 26 : 14)}
            className={idx === 1 ? "hl" : undefined}
            led={idx === 1}
          />
          <IsoTopLabel
            origin={O}
            x={14 + idx * 54}
            y={30}
            z={idx === 1 ? 32 : 20}
            label={["A", "FIT", "C"][idx]!}
            ink={idx === 1}
          />
        </g>
      ))}
    </svg>
  );
}

/**
 * 03. Fast specialist build combining code module + database module.
 */
export function JokiBuildScene({ className }: { className?: string }) {
  const O = PROCESS_ORIGIN;
  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, -8, -4, 0, 176, 92, 6)} />

      <g className="up" style={{ "--lift": "6px", "--i": "0" } as CSSProperties}>
        <IsoPrism faces={box(O, 8, 12, 6, 68, 64, 16)} />
        <IsoTopLabel origin={O} x={18} y={32} z={22} label="BUILD" />
      </g>
      <g className="up" style={{ "--lift": "10px", "--i": "1" } as CSSProperties}>
        <IsoPrism faces={box(O, 90, 16, 6, 64, 58, 24)} className="hl" led />
        <IsoTopLabel origin={O} x={100} y={34} z={30} label="SQL" ink />
      </g>

      <polyline
        className="guide"
        points={polyline(O, [
          { x: 76, y: 44, z: 22 },
          { x: 90, y: 44, z: 30 },
        ])}
      />
    </svg>
  );
}

/**
 * 04. Video demo preview, revisions & walkthrough check.
 */
export function JokiDemoScene({ className }: { className?: string }) {
  const O = PROCESS_ORIGIN;
  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, -8, -4, 0, 174, 92, 6)} />

      {/* Video Screen */}
      <g className="up" style={{ "--lift": "6px", "--i": "0" } as CSSProperties}>
        <IsoPrism faces={box(O, 6, 12, 6, 92, 66, 16)} />
        <g transform={topGroup(O, 6, 12, 22)}>
          <polygon points="36,20 36,44 58,32" className="bar b" />
        </g>
        <IsoTopLabel origin={O} x={14} y={56} z={22} label="DEMO" />
      </g>

      {/* Check Approval Cube */}
      <g className="up" style={{ "--lift": "10px", "--i": "1" } as CSSProperties}>
        <IsoPrism faces={box(O, 110, 16, 6, 46, 56, 22)} className="hl" led />
        <g transform={topGroup(O, 110, 16, 28)}>
          <polyline
            className="ck draw"
            points="12,28 20,36 34,20"
            style={{ "--len": "48" } as CSSProperties}
          />
        </g>
      </g>
    </svg>
  );
}

/**
 * 05. Complete handover bundle (Source Code, SQL, Docs) ready to submit.
 */
export function JokiHandoverScene({ className }: { className?: string }) {
  const O = PROCESS_ORIGIN;
  const stack = [
    { label: "DOC", z: 6, hl: false },
    { label: "SQL", z: 16, hl: false },
    { label: "SRC", z: 26, hl: true },
  ] as const;

  return (
    <svg
      viewBox="0 0 420 260"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={260} />
      <IsoPrism faces={box(O, -6, -4, 0, 170, 92, 6)} />

      {stack.map((sheet, idx) => (
        <g
          key={sheet.label}
          className="up"
          style={{ "--lift": `${5 + idx * 3}px`, "--i": String(idx) } as CSSProperties}
        >
          <IsoPrism
            faces={box(O, 34, 14, sheet.z, 94, 62, 8)}
            className={sheet.hl ? "hl" : undefined}
            led={sheet.hl}
          />
          <IsoTopLabel
            origin={O}
            x={48}
            y={36}
            z={sheet.z + 8}
            label={sheet.label}
            ink={sheet.hl}
          />
        </g>
      ))}
    </svg>
  );
}
