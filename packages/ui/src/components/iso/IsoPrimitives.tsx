import { useId, type CSSProperties } from "react";
import {
  isoGridLines,
  topGroup,
  type IsoBoxFaces,
  type IsoOrigin,
  type IsoSignGeometry,
} from "./helpers";

export interface IsoPrismProps {
  faces: IsoBoxFaces;
  className?: string;
  index?: number;
  lift?: number;
  led?: boolean;
  style?: CSSProperties;
}

/**
 * Renders top, front-left, front-right polygons, floor edges, inset bevel,
 * and optional highlighted LED indicator of an isometric box.
 */
export function IsoPrism({
  faces,
  className,
  index,
  lift,
  led,
  style,
}: IsoPrismProps) {
  const showLed = Boolean(faces.led && (led ?? /\bhl\b/.test(className ?? "")));
  const mergedStyle: CSSProperties | undefined =
    index !== undefined || lift !== undefined || style
      ? ({
          ...style,
          ...(index !== undefined ? { "--i": String(index) } : {}),
          ...(lift !== undefined ? { "--lift": `${lift}px` } : {}),
        } as CSSProperties)
      : undefined;

  return (
    <g className={className} style={mergedStyle}>
      <polygon className="t" points={faces.top} />
      <polygon className="l" points={faces.left} />
      <polygon className="r" points={faces.right} />
      {faces.edges.map((points, idx) => (
        <polyline key={idx} className="ed" points={points} />
      ))}
      {faces.inset ? <polygon className="in" points={faces.inset} /> : null}
      {showLed && faces.led ? (
        <circle className="led" cx={faces.led[0]} cy={faces.led[1]} r={1.8} />
      ) : null}
    </g>
  );
}

export interface IsoSignProps {
  geometry: IsoSignGeometry;
  className?: string;
}

/**
 * Renders an isometric signboard prism with monospace text aligned on its left face.
 */
export function IsoSign({ geometry, className }: IsoSignProps) {
  return (
    <g className={className}>
      <IsoPrism faces={geometry.box} />
      <text
        className="mono ink"
        x={geometry.textX}
        y={geometry.textY}
        transform={geometry.transform}
      >
        {geometry.label}
      </text>
    </g>
  );
}

export interface IsoTopLabelProps {
  origin: IsoOrigin;
  x: number;
  y: number;
  z?: number;
  label: string;
  ink?: boolean;
}

/**
 * Renders text flat on an isometric top face (`y + 8` baseline offset).
 */
export function IsoTopLabel({
  origin,
  x,
  y,
  z = 0,
  label,
  ink = false,
}: IsoTopLabelProps) {
  return (
    <g transform={topGroup(origin, x, y + 8, z)}>
      <text className={ink ? "mono ink" : "mono"}>{label}</text>
    </g>
  );
}

export interface IsoBgGridProps {
  width?: number;
  height?: number;
}

/**
 * Wide radial-masked 30deg isometric dotted backdrop grid (SSR-safe via `useId`).
 */
export function IsoBgGrid({ width = 420, height = 260 }: IsoBgGridProps) {
  const rawId = useId().replace(/:/g, "");
  const maskId = `iso-m-${rawId}`;
  const gradId = `iso-g-${rawId}`;
  const pad = 140;
  const lines = isoGridLines(width, height, 42, pad);
  const cx = width / 2;
  const cy = height / 2;
  const radius = Math.max(width, height) * 0.62;

  return (
    <>
      <defs>
        <radialGradient
          id={gradId}
          gradientUnits="userSpaceOnUse"
          cx={cx}
          cy={cy}
          r={radius}
        >
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="45%" stopColor="#d4d4d4" />
          <stop offset="78%" stopColor="#525252" />
          <stop offset="100%" stopColor="#000000" />
        </radialGradient>
        <mask
          id={maskId}
          maskUnits="userSpaceOnUse"
          x={-pad}
          y={-pad}
          width={width + pad * 2}
          height={height + pad * 2}
        >
          <rect
            x={-pad}
            y={-pad}
            width={width + pad * 2}
            height={height + pad * 2}
            fill={`url(#${gradId})`}
          />
        </mask>
      </defs>
      <g className="bgrid" mask={`url(#${maskId})`}>
        {lines.map((item, idx) => (
          <line
            key={idx}
            x1={item.x1}
            y1={item.y1}
            x2={item.x2}
            y2={item.y2}
          />
        ))}
      </g>
    </>
  );
}
