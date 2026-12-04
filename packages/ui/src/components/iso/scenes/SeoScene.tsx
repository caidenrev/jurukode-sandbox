import { IsoBgGrid, IsoPrism, IsoTopLabel } from "../IsoPrimitives";
import { box, polyline, type IsoOrigin } from "../helpers";
import "../iso.css";

const O: IsoOrigin = { x: 163, y: 80 };

/**
 * Dark-slate SSR -> HTML -> Google SEO pipeline scene (`Section JuruKode` reference).
 */
export function SeoScene({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 240"
      aria-hidden="true"
      className={className ? `iso-scene ${className}` : "iso-scene"}
    >
      <IsoBgGrid width={420} height={240} />

      <IsoPrism faces={box(O, 0, 20, 0, 40, 40, 34)} className="hl" />
      <IsoTopLabel origin={O} x={6} y={36} z={34} label="SSR" ink />

      <IsoPrism faces={box(O, 70, 25, 0, 50, 30, 8)} />
      <IsoTopLabel origin={O} x={76} y={34} z={8} label="HTML" ink />

      <IsoPrism faces={box(O, 140, 20, 0, 40, 40, 34)} className="hl" />
      <IsoTopLabel origin={O} x={144} y={36} z={34} label="Google" ink />

      <polyline
        className="ln flow"
        points={polyline(O, [
          { x: 40, y: 40, z: 17 },
          { x: 70, y: 40, z: 12 },
        ])}
      />
      <polyline
        className="ln flow"
        points={polyline(O, [
          { x: 120, y: 40, z: 12 },
          { x: 140, y: 40, z: 17 },
        ])}
      />
    </svg>
  );
}
