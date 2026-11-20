// Botellas ilustradas. PROVISIONAL: se sustituyen por fotos de producto
// recortadas cuando el negocio las tenga (ver NEGOCIO.md §9).

export type BottleKind = "blanco" | "reposado" | "anejo" | "flavors" | "mezcal" | "syrup";

type Spec = {
  shape: "square" | "tall";
  liquid: string;
  liquidDeep: string;
  band: string;
  stopper: string;
  label: string;
  labelInk: string;
  frosted?: boolean;
  emblem?: string;
};

const SPECS: Record<BottleKind, Spec> = {
  blanco: { shape: "square", liquid: "#E9F6F7", liquidDeep: "#CFE9EC", band: "#2BB8C6", stopper: "#C99A62", label: "#FBF6EA", labelInk: "#0B3644" },
  reposado: { shape: "square", liquid: "#F4DC8A", liquidDeep: "#E8C55C", band: "#E5197D", stopper: "#B9B4AC", label: "#FBF6EA", labelInk: "#0B3644" },
  anejo: { shape: "square", liquid: "#E2932F", liquidDeep: "#C8741B", band: "#D9B25A", stopper: "#8A552B", label: "#FBF6EA", labelInk: "#0B3644", emblem: "#FBE7A8" },
  flavors: { shape: "tall", liquid: "#F6ECD7", liquidDeep: "#EBDDBF", band: "#D9B25A", stopper: "#D9B25A", label: "#171514", labelInk: "#D9B25A", frosted: true },
  mezcal: { shape: "tall", liquid: "#EEF3EC", liquidDeep: "#DCE6DA", band: "#171514", stopper: "#8A552B", label: "#171514", labelInk: "#F6C12C" },
  syrup: { shape: "tall", liquid: "#C9892C", liquidDeep: "#A96A17", band: "#3FA863", stopper: "#171514", label: "#FBF6EA", labelInk: "#0B3644" },
};

// Emblema: corona de pencas, como en la etiqueta de la casa.
function Emblem({ x, y, s, color }: { x: number; y: number; s: number; color: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill={color}>
      <path d="M0 0C-3-9-3-20 0-32C3-20 3-9 0 0Z" />
      <path d="M-3 0C-10-6-15-15-16-26C-9-19-5-10-3 0Z" />
      <path d="M3 0C5-10 9-19 16-26C15-15 10-6 3 0Z" />
      <path d="M-6 1C-15-1-23-7-28-16C-18-13-11-7-6 1Z" />
      <path d="M6 1C11-7 18-13 28-16C23-7 15-1 6 1Z" />
      <rect x="-22" y="4" width="44" height="3" rx="1.5" />
    </g>
  );
}

function Square({ s, id }: { s: Spec; id: string }) {
  return (
    <svg viewBox="0 0 200 320" className="bottle" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-liq`} x1="0" x2="1">
          <stop offset="0" stopColor={s.liquidDeep} />
          <stop offset="0.45" stopColor={s.liquid} />
          <stop offset="1" stopColor={s.liquidDeep} />
        </linearGradient>
        <clipPath id={`${id}-body`}>
          <path d="M24 126Q24 108 42 108H74Q88 108 88 94V78H112V94Q112 108 126 108H158Q176 108 176 126V292Q176 308 160 308H40Q24 308 24 292Z" />
        </clipPath>
      </defs>
      <ellipse cx="100" cy="311" rx="78" ry="6" fill="rgba(0,0,0,.16)" />
      {/* tapón */}
      <rect x="74" y="14" width="52" height="40" rx="6" fill={s.stopper} />
      <rect x="74" y="14" width="52" height="9" rx="4.5" fill="rgba(255,255,255,.28)" />
      <rect x="80" y="52" width="40" height="8" rx="3" fill="#EAF2F3" />
      {/* cuello con banda */}
      <rect x="86" y="58" width="28" height="24" fill="#EAF2F3" opacity=".85" />
      <rect x="84" y="62" width="32" height="13" rx="2" fill={s.band} />
      {/* cuerpo */}
      <g clipPath={`url(#${id}-body)`}>
        <rect x="0" y="70" width="200" height="250" fill="#F4FAFB" />
        <rect x="0" y="116" width="200" height="204" fill={`url(#${id}-liq)`} />
        <rect x="33" y="100" width="11" height="210" fill="rgba(255,255,255,.55)" />
        <rect x="160" y="112" width="6" height="192" fill="rgba(255,255,255,.3)" />
      </g>
      <path
        d="M24 126Q24 108 42 108H74Q88 108 88 94V78H112V94Q112 108 126 108H158Q176 108 176 126V292Q176 308 160 308H40Q24 308 24 292Z"
        fill="none"
        stroke="rgba(11,54,68,.28)"
        strokeWidth="2"
      />
      <Emblem x={100} y={196} s={1.25} color={s.emblem ?? "#C9A24A"} />
      {/* etiqueta */}
      <rect x="40" y="238" width="120" height="50" rx="4" fill={s.label} />
      <rect x="40" y="238" width="120" height="50" rx="4" fill="none" stroke="#C9A24A" strokeWidth="1.5" />
      <rect x="62" y="252" width="76" height="5" rx="2.5" fill={s.labelInk} />
      <rect x="74" y="264" width="52" height="4" rx="2" fill={s.labelInk} opacity=".7" />
      <rect x="82" y="275" width="36" height="3" rx="1.5" fill={s.labelInk} opacity=".4" />
    </svg>
  );
}

function Tall({ s, id }: { s: Spec; id: string }) {
  const body = "M62 118Q62 96 84 86V52H116V86Q138 96 138 118V292Q138 308 122 308H78Q62 308 62 292Z";
  return (
    <svg viewBox="0 0 200 320" className="bottle" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={`${id}-liq`} x1="0" x2="1">
          <stop offset="0" stopColor={s.liquidDeep} />
          <stop offset="0.45" stopColor={s.liquid} />
          <stop offset="1" stopColor={s.liquidDeep} />
        </linearGradient>
        <clipPath id={`${id}-body`}>
          <path d={body} />
        </clipPath>
      </defs>
      <ellipse cx="100" cy="311" rx="46" ry="5" fill="rgba(0,0,0,.16)" />
      <rect x="80" y="14" width="40" height="42" rx="5" fill={s.stopper} />
      <rect x="80" y="14" width="40" height="8" rx="4" fill="rgba(255,255,255,.25)" />
      <rect x="82" y="56" width="36" height="10" fill={s.band} />
      <g clipPath={`url(#${id}-body)`}>
        <rect x="0" y="40" width="200" height="280" fill={s.frosted ? s.liquid : "#F4FAFB"} />
        <rect x="0" y={s.frosted ? 40 : 104} width="200" height="280" fill={`url(#${id}-liq)`} />
        <rect x="70" y="92" width="9" height="212" fill="rgba(255,255,255,.5)" />
      </g>
      <path d={body} fill="none" stroke="rgba(11,54,68,.28)" strokeWidth="2" />
      <rect x="62" y="168" width="76" height="92" fill={s.label} />
      <Emblem x={100} y={214} s={0.78} color={s.labelInk} />
      <rect x="76" y="230" width="48" height="4.5" rx="2.2" fill={s.labelInk} />
      <rect x="84" y="241" width="32" height="3.5" rx="1.7" fill={s.labelInk} opacity=".6" />
    </svg>
  );
}

export default function Bottle({ kind, uid }: { kind: BottleKind; uid: string }) {
  const s = SPECS[kind];
  const id = `b-${uid}-${kind}`;
  return s.shape === "square" ? <Square s={s} id={id} /> : <Tall s={s} id={id} />;
}

/** Color del arco de cada producto (colores del papel picado). */
export const ARCH: Record<BottleKind, string> = {
  blanco: "#2BB8C6",
  reposado: "#E5197D",
  anejo: "#F47C20",
  flavors: "#F6C12C",
  mezcal: "#7A3E9D",
  syrup: "#3FA863",
};
