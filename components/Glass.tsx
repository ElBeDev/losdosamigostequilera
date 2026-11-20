// Vasos ilustrados para las tarjetas de cocteles.

export type GlassKind = "paloma" | "cantarito" | "margarita" | "derecho";

export const GLASS_BG: Record<GlassKind, string> = {
  paloma: "#F6C12C",
  cantarito: "#2BB8C6",
  margarita: "#3FA863",
  derecho: "#F47C20",
};

function Lime({ x, y, r = 20 }: { x: number; y: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d={`M${-r} 0A${r} ${r} 0 0 1 ${r} 0Z`} fill="#3FA863" />
      <path d={`M${-r + 4} 0A${r - 4} ${r - 4} 0 0 1 ${r - 4} 0Z`} fill="#D8EE9A" />
      <path d={`M0 0V${-r + 5}M0 0L${-(r - 6) * 0.7} ${-(r - 6) * 0.7}M0 0L${(r - 6) * 0.7} ${-(r - 6) * 0.7}`} stroke="#3FA863" strokeWidth="1.5" />
    </g>
  );
}

function Ice({ x, y, a = 0 }: { x: number; y: number; a?: number }) {
  return <rect x={x} y={y} width="30" height="30" rx="5" transform={`rotate(${a} ${x + 15} ${y + 15})`} fill="rgba(255,255,255,.55)" stroke="rgba(255,255,255,.9)" strokeWidth="1.5" />;
}

export default function Glass({ kind }: { kind: GlassKind }) {
  if (kind === "paloma") {
    return (
      <svg viewBox="0 0 200 260" className="glass" aria-hidden="true" focusable="false">
        <ellipse cx="100" cy="246" rx="52" ry="6" fill="rgba(0,0,0,.14)" />
        <path d="M58 40H142L134 240H66Z" fill="rgba(255,255,255,.35)" />
        <path d="M61 78H139L133.500 238H66.500Z" fill="#F7A8B4" />
        <Ice x={72} y={96} a={-10} />
        <Ice x={100} y={122} a={14} />
        <Ice x={76} y={156} a={6} />
        <path d="M58 40H142L134 240H66Z" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
        <rect x="56" y="36" width="88" height="7" rx="3.5" fill="#fff" />
        <Lime x={138} y={42} r={22} />
      </svg>
    );
  }
  if (kind === "cantarito") {
    return (
      <svg viewBox="0 0 200 260" className="glass" aria-hidden="true" focusable="false">
        <ellipse cx="100" cy="246" rx="56" ry="6" fill="rgba(0,0,0,.14)" />
        <path d="M72 62H128Q130 84 152 112Q170 150 150 204Q140 240 100 240Q60 240 50 204Q30 150 48 112Q70 84 72 62Z" fill="#B5562B" />
        <path d="M72 62H128Q130 84 152 112Q170 150 150 204Q140 240 100 240Q60 240 50 204Q30 150 48 112Q70 84 72 62Z" fill="none" stroke="#8E3F1D" strokeWidth="2.5" />
        <path d="M46 136Q100 152 154 136" fill="none" stroke="#F6C12C" strokeWidth="4" strokeLinecap="round" />
        <path d="M44 152Q100 168 156 152" fill="none" stroke="#FFF9F1" strokeWidth="2.5" strokeDasharray="2 7" strokeLinecap="round" />
        <rect x="66" y="52" width="68" height="14" rx="7" fill="#C8683A" />
        <ellipse cx="100" cy="59" rx="28" ry="5" fill="#F7B05B" />
        <Lime x={126} y={56} r={20} />
        <rect x="84" y="20" width="5" height="44" rx="2.5" fill="#E5197D" transform="rotate(-12 86 42)" />
      </svg>
    );
  }
  if (kind === "margarita") {
    return (
      <svg viewBox="0 0 200 260" className="glass" aria-hidden="true" focusable="false">
        <ellipse cx="100" cy="246" rx="54" ry="6" fill="rgba(0,0,0,.14)" />
        <path d="M46 96H154L146 240H54Z" fill="rgba(255,255,255,.35)" />
        <path d="M48 124H152L145.500 238H54.500Z" fill="#DFF0A6" />
        <Ice x={64} y={138} a={8} />
        <Ice x={104} y={150} a={-12} />
        <Ice x={78} y={186} a={-4} />
        <path d="M46 96H154L146 240H54Z" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
        <rect x="42" y="88" width="116" height="11" rx="5.5" fill="#fff" />
        <g fill="#fff">
          <circle cx="54" cy="86" r="2.2" />
          <circle cx="72" cy="84" r="2" />
          <circle cx="92" cy="85" r="2.2" />
          <circle cx="112" cy="84" r="2" />
          <circle cx="130" cy="85" r="2.2" />
          <circle cx="148" cy="86" r="2" />
        </g>
        <Lime x={150} y={96} r={22} />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 260" className="glass" aria-hidden="true" focusable="false">
      <ellipse cx="100" cy="246" rx="46" ry="6" fill="rgba(0,0,0,.14)" />
      <path d="M52 96Q46 170 78 190H122Q154 170 148 96Z" fill="rgba(255,255,255,.35)" />
      <path d="M52 140Q54 176 79 189H121Q146 176 148 140Z" fill="#7A3A0C" />
      <path d="M52 96Q46 170 78 190H122Q154 170 148 96Z" fill="none" stroke="#fff" strokeWidth="3" strokeLinejoin="round" />
      <rect x="94" y="190" width="12" height="38" fill="#fff" />
      <rect x="66" y="226" width="68" height="12" rx="6" fill="#fff" />
      <path d="M62 104Q60 130 66 150" fill="none" stroke="rgba(255,255,255,.8)" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
