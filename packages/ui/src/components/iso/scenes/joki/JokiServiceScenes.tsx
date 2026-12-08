import type { CSSProperties } from "react";
import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../../IsoPrimitives";
import { box, polyline, pt, topGroup, type IsoOrigin } from "../../helpers";
import "../../iso.css";

const SERVICE_ORIGIN: IsoOrigin = { x: 255, y: 82 };

function ServiceSceneShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="group overflow-hidden rounded-[14px] border border-[#E5E7EB] bg-white p-2 sm:p-3">
      {children}
    </div>
  );
}

/**
 * Fullstack Web & CRUD isometric scene: browser client wired to API slab and SQL stack.
 */
export function JokiWebScene({ className }: { className?: string }) {
  const O = SERVICE_ORIGIN;
  const flow = polyline(O, [
    { x: 108, y: 65, z: 22 },
    { x: 146, y: 65, z: 22 },
    { x: 146, y: 90, z: 24 },
  ]);

  return (
    <ServiceSceneShell>
      <svg
        viewBox="0 0 560 320"
        aria-hidden="true"
        className={className ? `iso-scene ${className}` : "iso-scene"}
      >
        <IsoBgGrid width={560} height={320} />
        <IsoPrism faces={box(O, -20, -10, 0, 250, 155, 6)} />

        {/* Browser CRUD Window */}
        <g className="up" style={{ "--lift": "6px", "--i": "0" } as CSSProperties}>
          <IsoPrism faces={box(O, -4, 12, 6, 112, 110, 14)} />
          <g transform={topGroup(O, -4, 12, 20)}>
            <rect x={8} y={8} width={96} height={10} rx={2} className="bar b" />
            <rect x={8} y={26} width={44} height={34} rx={2} className="bar" />
            <rect x={58} y={26} width={46} height={34} rx={2} className="bar" />
            <rect x={8} y={68} width={96} height={10} rx={2} className="bar" />
            <rect x={8} y={84} width={64} height={10} rx={2} className="bar g" />
          </g>
          <IsoTopLabel origin={O} x={2} y={100} z={20} label="WEB CRUD" ink />
        </g>

        {/* Backend Route & 3-tier SQL Database */}
        <g className="up" style={{ "--lift": "8px", "--i": "1" } as CSSProperties}>
          <IsoPrism faces={box(O, 142, 12, 6, 72, 48, 12)} />
          <IsoTopLabel origin={O} x={150} y={24} z={18} label="API" ink />
        </g>

        <g className="up" style={{ "--lift": "11px", "--i": "2" } as CSSProperties}>
          <IsoPrism faces={box(O, 142, 72, 6, 72, 54, 10)} className="hl" />
          <IsoPrism faces={box(O, 142, 72, 18, 72, 54, 10)} className="hl" />
          <IsoPrism faces={box(O, 142, 72, 30, 72, 54, 10)} className="hl" led />
          <IsoTopLabel origin={O} x={152} y={86} z={40} label="SQL DB" ink />
        </g>

        <polyline
          className="ln draw flow"
          points={flow}
          style={{ "--len": "160" } as CSSProperties}
        />
      </svg>
    </ServiceSceneShell>
  );
}

/**
 * Skripsi & TA IT isometric scene: BAB 1-5 stepped thesis modules linked to live demo display.
 */
export function JokiSkripsiScene({ className }: { className?: string }) {
  const O: IsoOrigin = { x: 255, y: 100 };
  const chapters = ["BAB 1", "BAB 2", "BAB 3", "BAB 4", "BAB 5"] as const;
  const flow = polyline(O, [
    { x: 162, y: 20, z: 48 },
    { x: 162, y: 58, z: 48 },
    { x: 184, y: 58, z: 32 },
  ]);

  return (
    <ServiceSceneShell>
      <svg
        viewBox="0 0 560 320"
        aria-hidden="true"
        className={className ? `iso-scene ${className}` : "iso-scene"}
      >
        <IsoBgGrid width={560} height={320} />
        <IsoPrism faces={box(O, -18, -12, 0, 260, 140, 6)} />

        {chapters.map((label, idx) => (
          <g
            key={label}
            className="up"
            style={{ "--lift": `${5 + idx * 2}px`, "--i": String(idx) } as CSSProperties}
          >
            <IsoPrism
              faces={box(O, -4 + idx * 36, 4, 6, 30, 68, 12 + idx * 7)}
              className={idx === 4 ? "hl" : undefined}
              led={idx === 4}
            />
            <IsoTopLabel
              origin={O}
              x={-1 + idx * 36}
              y={14}
              z={18 + idx * 7}
              label={label}
              ink={idx === 4}
            />
          </g>
        ))}

        {/* Live Defense Demo Slab */}
        <g className="up" style={{ "--lift": "10px", "--i": "4" } as CSSProperties}>
          <IsoPrism faces={box(O, 174, 34, 6, 56, 80, 26)} className="hl" />
          <g transform={topGroup(O, 174, 34, 32)}>
            <rect x={8} y={10} width={40} height={6} rx={1.5} className="bar b" />
            <rect x={8} y={24} width={32} height={4} rx={1.5} className="bar" />
            <rect x={8} y={36} width={38} height={24} rx={2} className="bar g" />
          </g>
          <IsoTopLabel origin={O} x={180} y={92} z={32} label="SIDANG" ink />
        </g>

        <polyline
          className="ln draw"
          points={flow}
          style={{ "--len": "160" } as CSSProperties}
        />
      </svg>
    </ServiceSceneShell>
  );
}

/**
 * Mobile Flutter & Android isometric scene: twin phone slabs wired to cloud API and APK build cube.
 */
export function JokiMobileScene({ className }: { className?: string }) {
  const O: IsoOrigin = { x: 255, y: 92 };
  const signal = polyline(O, [
    { x: 96, y: 55, z: 26 },
    { x: 140, y: 55, z: 26 },
    { x: 140, y: 92, z: 32 },
  ]);

  return (
    <ServiceSceneShell>
      <svg
        viewBox="0 0 560 320"
        aria-hidden="true"
        className={className ? `iso-scene ${className}` : "iso-scene"}
      >
        <IsoBgGrid width={560} height={320} />
        <IsoPrism faces={box(O, -16, -12, 0, 248, 145, 6)} />

        {/* Screen 1 */}
        <g className="up" style={{ "--lift": "7px", "--i": "0" } as CSSProperties}>
          <IsoPrism faces={box(O, -2, 8, 6, 52, 98, 16)} />
          <g transform={topGroup(O, -2, 8, 22)}>
            <rect x={8} y={10} width={36} height={8} rx={2} className="bar b" />
            <rect x={8} y={26} width={36} height={24} rx={2} className="bar" />
            <rect x={8} y={56} width={36} height={24} rx={2} className="bar" />
          </g>
        </g>

        {/* Screen 2 */}
        <g className="up" style={{ "--lift": "9px", "--i": "1" } as CSSProperties}>
          <IsoPrism faces={box(O, 60, 14, 6, 52, 98, 20)} className="hl" />
          <g transform={topGroup(O, 60, 14, 26)}>
            <rect x={8} y={10} width={36} height={18} rx={2} className="bar b" />
            <rect x={8} y={36} width={28} height={6} rx={1.5} className="bar g" />
            <rect x={8} y={48} width={34} height={6} rx={1.5} className="bar" />
            <rect x={8} y={72} width={36} height={12} rx={2} className="bar b" />
          </g>
        </g>

        {/* REST & APK Output */}
        <g className="up" style={{ "--lift": "6px", "--i": "2" } as CSSProperties}>
          <IsoPrism faces={box(O, 144, 14, 6, 68, 48, 14)} />
          <IsoTopLabel origin={O} x={152} y={24} z={20} label="REST API" ink />
        </g>
        <g className="up" style={{ "--lift": "12px", "--i": "3" } as CSSProperties}>
          <IsoPrism faces={box(O, 144, 72, 6, 68, 50, 26)} className="hl" led />
          <IsoTopLabel origin={O} x={154} y={82} z={32} label=".APK" ink />
        </g>

        <polyline
          className="ln draw flow"
          points={signal}
          style={{ "--len": "160" } as CSSProperties}
        />
      </svg>
    </ServiceSceneShell>
  );
}

/**
 * Machine Learning & AI isometric scene: dataset matrix -> neural pillars -> 94% accuracy output.
 */
export function JokiMlScene({ className }: { className?: string }) {
  const O: IsoOrigin = { x: 250, y: 98 };
  const curve = polyline(O, [
    { x: 162, y: 84, z: 32 },
    { x: 176, y: 66, z: 44 },
    { x: 192, y: 50, z: 54 },
    { x: 208, y: 34, z: 66 },
  ]);

  return (
    <ServiceSceneShell>
      <svg
        viewBox="0 0 560 320"
        aria-hidden="true"
        className={className ? `iso-scene ${className}` : "iso-scene"}
      >
        <IsoBgGrid width={560} height={320} />
        <IsoPrism faces={box(O, -18, -10, 0, 262, 138, 6)} />

        {/* Input Dataset 2x3 Matrix */}
        {[0, 1].map((row) =>
          [0, 1, 2].map((col) => (
            <g
              key={`${row}-${col}`}
              className="up"
              style={{ "--lift": "5px", "--i": String(row + col) } as CSSProperties}
            >
              <IsoPrism
                faces={box(O, -2 + row * 28, 8 + col * 34, 6, 22, 26, 10 + col * 4)}
              />
            </g>
          )),
        )}

        {/* Hidden Layer Pillars */}
        {[0, 1, 2].map((idx) => (
          <g
            key={idx}
            className="up"
            style={{ "--lift": `${7 + idx * 2}px`, "--i": String(idx + 1) } as CSSProperties}
          >
            <IsoPrism
              faces={box(O, 78, 8 + idx * 36, 6, 30, 28, 26 + idx * 8)}
              className={idx === 1 ? "hl" : undefined}
            />
          </g>
        ))}

        {/* Neural Connectors */}
        {[0, 1, 2].map((idx) => (
          <line
            key={`c-${idx}`}
            className="guide"
            x1={pt(O, 48, 22 + idx * 34, 20)[0].toFixed(1)}
            y1={pt(O, 48, 22 + idx * 34, 20)[1].toFixed(1)}
            x2={pt(O, 78, 22 + idx * 36, 32)[0].toFixed(1)}
            y2={pt(O, 78, 22 + idx * 36, 32)[1].toFixed(1)}
          />
        ))}

        {/* Output Accuracy Block */}
        <g className="up" style={{ "--lift": "11px", "--i": "3" } as CSSProperties}>
          <IsoPrism faces={box(O, 144, 18, 6, 78, 88, 22)} className="hl" led />
          <IsoTopLabel origin={O} x={152} y={84} z={28} label="ACC 94%" ink />
        </g>

        <polyline
          className="ln draw"
          points={curve}
          style={{ "--len": "160" } as CSSProperties}
        />
      </svg>
    </ServiceSceneShell>
  );
}

/**
 * IoT ESP32 & Telemetry isometric scene: controller board with GPIO pins wired to sensor & monitor.
 */
export function JokiIotScene({ className }: { className?: string }) {
  const O: IsoOrigin = { x: 250, y: 92 };
  const wireA = polyline(O, [
    { x: 54, y: 102, z: 16 },
    { x: 54, y: 118, z: 16 },
    { x: 146, y: 118, z: 16 },
    { x: 146, y: 94, z: 24 },
  ]);

  return (
    <ServiceSceneShell>
      <svg
        viewBox="0 0 560 320"
        aria-hidden="true"
        className={className ? `iso-scene ${className}` : "iso-scene"}
      >
        <IsoBgGrid width={560} height={320} />
        <IsoPrism faces={box(O, -18, -10, 0, 260, 148, 6)} />

        {/* ESP32 Board */}
        <g className="up" style={{ "--lift": "6px", "--i": "0" } as CSSProperties}>
          <IsoPrism faces={box(O, -2, 10, 6, 98, 84, 10)} />
          <IsoPrism faces={box(O, 14, 24, 16, 46, 46, 12)} className="hl" led />
          <IsoTopLabel origin={O} x={18} y={32} z={28} label="ESP32" ink />
          {[0, 1, 2, 3].map((pin) => (
            <IsoPrism
              key={pin}
              faces={box(O, 76, 18 + pin * 16, 16, 10, 8, 7)}
            />
          ))}
        </g>

        {/* Sensor Node */}
        <g className="up" style={{ "--lift": "8px", "--i": "1" } as CSSProperties}>
          <IsoPrism faces={box(O, 4, 106, 6, 56, 22, 16)} className="ok" />
          <IsoTopLabel origin={O} x={10} y={108} z={22} label="DHT22" ink />
        </g>

        {/* Telemetry Dashboard Block */}
        <g className="up" style={{ "--lift": "10px", "--i": "2" } as CSSProperties}>
          <IsoPrism faces={box(O, 134, 16, 6, 86, 84, 22)} className="hl" />
          <g transform={topGroup(O, 134, 16, 28)}>
            <rect x={10} y={10} width={64} height={8} rx={2} className="bar b" />
            <rect x={10} y={26} width={28} height={34} rx={2} className="bar g" />
            <rect x={44} y={26} width={30} height={34} rx={2} className="bar" />
          </g>
          <IsoTopLabel origin={O} x={142} y={84} z={28} label="TELEMETRY" ink />
        </g>

        <polyline
          className="ln draw flow"
          points={wireA}
          style={{ "--len": "220" } as CSSProperties}
        />
      </svg>
    </ServiceSceneShell>
  );
}
