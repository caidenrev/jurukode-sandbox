/**
 * Isometric projection config matching the 30deg orthographic grid (`cos(30deg) = 0.866`).
 * X runs down-right, Y runs down-left, and Z runs straight up.
 */
export const S = {
  cos: 0.866,
  sin: 0.5,
  tan: 0.577,
  angleDeg: 30,
  precision: 1,
} as const;

export interface IsoOrigin {
  readonly x: number;
  readonly y: number;
}

export type IsoPoint2D = readonly [number, number];

export interface IsoPoint3D {
  readonly x: number;
  readonly y: number;
  readonly z?: number;
}

export interface IsoBoxFaces {
  readonly top: string;
  readonly left: string;
  readonly right: string;
  readonly edges: readonly string[];
  readonly inset: string | null;
  readonly led: IsoPoint2D | null;
}

export interface IsoLineAttrs {
  readonly x1: string;
  readonly y1: string;
  readonly x2: string;
  readonly y2: string;
}

export interface IsoGridLine {
  readonly x1: number;
  readonly y1: number;
  readonly x2: number;
  readonly y2: number;
}

export type IsoTextPlane = "top" | "left" | "flat";

export interface IsoTextOptions {
  readonly origin: IsoOrigin;
  readonly x: number;
  readonly y: number;
  readonly z?: number;
  readonly plane?: IsoTextPlane;
  readonly dx?: number;
  readonly dy?: number;
  readonly align?: "start" | "middle" | "end";
}

export interface IsoTextAttrs {
  readonly x: number;
  readonly y: number;
  readonly textAnchor: "start" | "middle" | "end";
  readonly transform?: string;
}

export interface IsoSignGeometry {
  readonly box: IsoBoxFaces;
  readonly transform: string;
  readonly textX: number;
  readonly textY: number;
  readonly label: string;
}

/**
 * Projects 3D isometric `(x, y, z)` coordinates onto 2D SVG viewport space.
 */
export function pt(origin: IsoOrigin, x: number, y: number, z = 0): IsoPoint2D {
  return [origin.x + (x - y) * S.cos, origin.y + (x + y) * S.sin - z];
}

/**
 * Formats 2D points into an SVG `points` attribute string.
 */
export function fp(...points: readonly IsoPoint2D[]): string {
  return points
    .map(([px, py]) => `${px.toFixed(S.precision)},${py.toFixed(S.precision)}`)
    .join(" ");
}

/**
 * Computes top (`t`), front-left (`l`), front-right (`r`), floor subdivisions (`edges`),
 * optional inset top frame (`inset`), and highlight corner LED (`led`) for an isometric box.
 */
export function box(
  origin: IsoOrigin,
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
): IsoBoxFaces {
  const p = (px: number, py: number, pz: number): IsoPoint2D =>
    pt(origin, px, py, pz);

  const floorCount = h >= 12 ? Math.floor(h / 6) : 0;
  const edges: string[] = [];
  for (let i = 1; i < floorCount; i += 1) {
    const zz = z + (i * h) / floorCount;
    edges.push(fp(p(x, y + d, zz), p(x + w, y + d, zz), p(x + w, y, zz)));
  }

  let inset: string | null = null;
  if (w >= 30 && d >= 30) {
    const k = 4;
    inset = fp(
      p(x + k, y + k, z + h),
      p(x + w - k, y + k, z + h),
      p(x + w - k, y + d - k, z + h),
      p(x + k, y + d - k, z + h),
    );
  }

  let led: IsoPoint2D | null = null;
  if (w >= 24) {
    const [lx, ly] = p(x + w - 7, y + 7, z + h);
    led = [Number(lx.toFixed(S.precision)), Number(ly.toFixed(S.precision))];
  }

  return {
    top: fp(
      p(x, y, z + h),
      p(x + w, y, z + h),
      p(x + w, y + d, z + h),
      p(x, y + d, z + h),
    ),
    left: fp(
      p(x, y + d, z + h),
      p(x + w, y + d, z + h),
      p(x + w, y + d, z),
      p(x, y + d, z),
    ),
    right: fp(
      p(x + w, y, z + h),
      p(x + w, y + d, z + h),
      p(x + w, y + d, z),
      p(x + w, y, z),
    ),
    edges,
    inset,
    led,
  };
}

/**
 * Generates radial-maskable 30deg dotted grid lines covering `width x height` plus overscan padding
 * so stretched aspect-ratio SVG tiles never reveal a clipped grid boundary.
 */
export function isoGridLines(
  width: number,
  height: number,
  step = 42,
  pad = 140,
): readonly IsoGridLine[] {
  const lines: IsoGridLine[] = [];
  const xMin = -pad;
  const xMax = width + pad;
  const span = xMax - xMin;
  const dy = S.tan * span;

  for (let c = -pad - dy; c < height + pad; c += step) {
    lines.push({
      x1: xMin,
      y1: Number(c.toFixed(1)),
      x2: xMax,
      y2: Number((c + dy).toFixed(1)),
    });
    lines.push({
      x1: xMin,
      y1: Number((c + dy).toFixed(1)),
      x2: xMax,
      y2: Number(c.toFixed(1)),
    });
  }
  return lines;
}

/**
 * Computes an SVG transform matrix aligned flat on the horizontal isometric top plane.
 */
export function topGroup(origin: IsoOrigin, x: number, y: number, z = 0): string {
  const [px, py] = pt(origin, x, y, z);
  return `matrix(${S.cos} ${S.sin} -${S.cos} ${S.sin} ${px.toFixed(S.precision)} ${py.toFixed(S.precision)})`;
}

/**
 * Computes an SVG transform matrix aligned flat on the front-left vertical isometric face.
 */
export function leftGroup(
  origin: IsoOrigin,
  x: number,
  y: number,
  z = 0,
): string {
  const [px, py] = pt(origin, x, y, z);
  return `matrix(${S.cos} ${S.sin} 0 1 ${px.toFixed(S.precision)} ${py.toFixed(S.precision)})`;
}

/**
 * Computes coordinates and optional isometric plane transform for `<text>` labels.
 */
export function text({
  origin,
  x,
  y,
  z = 0,
  plane = "flat",
  dx = 0,
  dy = 0,
  align = "start",
}: IsoTextOptions): IsoTextAttrs {
  if (plane === "top") {
    return {
      x: dx,
      y: dy,
      textAnchor: align,
      transform: topGroup(origin, x, y, z),
    };
  }

  if (plane === "left") {
    return {
      x: dx,
      y: dy,
      textAnchor: align,
      transform: leftGroup(origin, x, y, z),
    };
  }

  const [px, py] = pt(origin, x, y, z);
  return {
    x: Number((px + dx).toFixed(S.precision)),
    y: Number((py + dy).toFixed(S.precision)),
    textAnchor: align,
  };
}

/**
 * Builds `<line>` attributes between two 3D isometric points.
 */
export function line(origin: IsoOrigin, a: IsoPoint3D, b: IsoPoint3D): IsoLineAttrs {
  const [x1, y1] = pt(origin, a.x, a.y, a.z ?? 0);
  const [x2, y2] = pt(origin, b.x, b.y, b.z ?? 0);
  return {
    x1: x1.toFixed(S.precision),
    y1: y1.toFixed(S.precision),
    x2: x2.toFixed(S.precision),
    y2: y2.toFixed(S.precision),
  };
}

/**
 * Builds a `<polyline>` points string across an ordered sequence of 3D isometric points.
 */
export function polyline(
  origin: IsoOrigin,
  points: readonly IsoPoint3D[],
): string {
  return fp(...points.map((point) => pt(origin, point.x, point.y, point.z ?? 0)));
}

/**
 * Builds an isometric signboard prism with label transform mounted on its front-left face.
 */
export function sign(
  origin: IsoOrigin,
  x: number,
  y: number,
  z: number,
  label: string,
  w: number,
  h = 14,
  dd = 8,
): IsoSignGeometry {
  return {
    box: box(origin, x, y, z, w, dd, h),
    transform: leftGroup(origin, x, y + dd, z + h),
    textX: 6,
    textY: 10,
    label,
  };
}

export {
  topGroup as tg,
  text as tx,
  line as ln,
  sign as sg,
};
