// Papel picado dibujado en SVG: la firma visual del sitio.
// Cada "guirnalda" son 6 banderas colgando de un hilo con caída; se repite
// a lo ancho y cada bandera se mece con un desfase distinto.

const COLORS = ["#E5197D", "#F6C12C", "#2BB8C6", "#F47C20", "#3FA863", "#7A3E9D"];

const SWAG_W = 408;
const FLAG_W = 56;
const FLAG_H = 70;
const SAG = 26;

// Contorno de la bandera con borde inferior en ondas.
const OUTLINE = "M0 0H56V58q-3.5 12-7 0q-3.5 12-7 0q-3.5 12-7 0q-3.5 12-7 0q-3.5 12-7 0q-3.5 12-7 0q-3.5 12-7 0q-3.5 12-7 0Z";

// Tres calados distintos (se recortan con fill-rule evenodd).
const CUTS = [
  // Flor: centro + 8 pétalos
  "M28 22a6 6 0 1 0 .01 0ZM28 9a3.2 3.2 0 1 0 .01 0ZM28 40.6a3.2 3.2 0 1 0 .01 0ZM12.2 24.8a3.2 3.2 0 1 0 .01 0ZM43.8 24.8a3.2 3.2 0 1 0 .01 0ZM16.8 13.6a2.6 2.6 0 1 0 .01 0ZM39.2 13.6a2.6 2.6 0 1 0 .01 0ZM16.8 37a2.6 2.6 0 1 0 .01 0ZM39.2 37a2.6 2.6 0 1 0 .01 0ZM8 50h6v3H8ZM18 50h6v3h-6ZM32 50h6v3h-6ZM42 50h6v3h-6Z",
  // Agave: abanico de pencas
  "M28 44C26 34 26 22 28 8C30 22 30 34 28 44ZM25 44C20 37 16 28 15 16C21 26 24 35 25 44ZM31 44C32 35 35 26 41 16C40 28 36 37 31 44ZM22.5 45C16 41 10 35 7 27C14 32 19 38 22.5 45ZM33.5 45C37 38 42 32 49 27C46 35 40 41 33.5 45ZM7 6h5v5H7ZM44 6h5v5h-5ZM10 50h36v2.6H10Z",
  // Rombos y sol
  "M28 14L38 28L28 42L18 28ZM28 22L32.5 28L28 34L23.5 28ZM9 10L13 16L9 22L5 16ZM47 10L51 16L47 22L43 16ZM9 34L13 40L9 46L5 40ZM47 34L51 40L47 46L43 40ZM20 6h16v2.6H20ZM20 49h16v2.6H20Z",
];

function sagAt(x: number) {
  const t = x / SWAG_W;
  return 4 * SAG * t * (1 - t);
}

function Swag({ offset }: { offset: number }) {
  const flags = Array.from({ length: 6 }, (_, i) => {
    const x = 14 + i * 66;
    const cx = x + FLAG_W / 2;
    const y = 6 + sagAt(cx);
    // Inclinación siguiendo la pendiente del hilo.
    const slope = (4 * SAG * (1 - (2 * cx) / SWAG_W)) / SWAG_W;
    const tilt = (Math.atan(slope) * 180) / Math.PI;
    const k = (i + offset) % COLORS.length;
    return (
      <g key={i} transform={`translate(${x} ${y - 1}) rotate(${tilt.toFixed(2)} ${FLAG_W / 2} 0)`}>
        <g className="picado__flag" style={{ animationDelay: `${-((i * 0.47 + offset * 0.3) % 3.2).toFixed(2)}s` }}>
          <path d={`${OUTLINE}${CUTS[(i + offset) % CUTS.length]}`} fill={COLORS[k]} fillRule="evenodd" />
        </g>
      </g>
    );
  });
  return (
    <svg
      className="picado__swag"
      viewBox={`0 0 ${SWAG_W} ${FLAG_H + SAG + 12}`}
      width={SWAG_W}
      height={FLAG_H + SAG + 12}
      aria-hidden="true"
      focusable="false"
    >
      <path d={`M0 6Q${SWAG_W / 2} ${6 + SAG * 2} ${SWAG_W} 6`} fill="none" stroke="currentColor" strokeWidth="1.4" />
      {flags}
    </svg>
  );
}

type Props = {
  className?: string;
  /** Color del hilo. */
  string?: "dark" | "light";
  count?: number;
};

export default function PapelPicado({ className = "", string = "dark", count = 7 }: Props) {
  return (
    <div className={`picado picado--${string} ${className}`} aria-hidden="true">
      <div className="picado__row">
        {Array.from({ length: count }, (_, i) => (
          <Swag key={i} offset={i * 2} />
        ))}
      </div>
    </div>
  );
}
