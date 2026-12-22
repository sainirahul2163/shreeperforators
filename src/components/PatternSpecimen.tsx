import { compute, type PerfInput } from "@/lib/perf";

/** True-to-scale pattern swatch drawn from the hole geometry (100 × 100 mm window). */
export function PatternSpecimen({ spec, id, className = "" }: { spec: PerfInput; id: string; className?: string }) {
  const { shape, layout, d, p, slotL, pl } = spec;
  const hole = "#0b0f15";
  let tile: { w: number; h: number; nodes: React.ReactNode };
  const circle = (x: number, y: number, k: string) => <circle key={k} cx={x} cy={y} r={d / 2} fill={hole} />;
  const square = (x: number, y: number, k: string) => <rect key={k} x={x - d / 2} y={y - d / 2} width={d} height={d} fill={hole} />;
  const hex = (x: number, y: number, k: string) => {
    const r = d / Math.sqrt(3);
    const pts = Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + (Math.PI / 3) * i; return `${(x + r * Math.cos(a)).toFixed(3)},${(y + r * Math.sin(a)).toFixed(3)}`; });
    return <polygon key={k} points={pts.join(" ")} fill={hole} />;
  };
  const one = shape === "square" ? square : shape === "hex" ? hex : circle;

  if (shape === "slot") {
    // Staggered slots: columns p apart, alternate columns shifted half a row. One slot per p × pl.
    const w = 2 * p, h = pl, sw = d, sl = slotL;
    const slot = (x: number, y: number, k: string) => <rect key={k} x={x - sw / 2} y={y - sl / 2} width={sw} height={sl} rx={sw / 2} fill={hole} />;
    tile = { w, h, nodes: [slot(0, 0, "a"), slot(w, 0, "b"), slot(0, h, "c"), slot(w, h, "d"), slot(p, h / 2, "e")] };
  } else if (layout === "60" || shape === "hex") {
    const h = p * 0.866;
    tile = { w: p, h: 2 * h, nodes: [one(0, 0, "a"), one(p, 0, "b"), one(0, 2 * h, "c"), one(p, 2 * h, "d"), one(p / 2, h, "e")] };
  } else if (layout === "45") {
    tile = { w: p, h: p, nodes: [one(0, 0, "a"), one(p, 0, "b"), one(0, p, "c"), one(p, p, "d"), one(p / 2, p / 2, "e")] };
  } else {
    tile = { w: p, h: p, nodes: [one(p / 2, p / 2, "a")] };
  }

  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={`st-${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef0f3" />
          <stop offset=".45" stopColor="#c7cdd6" />
          <stop offset=".7" stopColor="#e2e6eb" />
          <stop offset="1" stopColor="#9ea7b4" />
        </linearGradient>
        <pattern id={`pt-${id}`} width={tile.w} height={tile.h} patternUnits="userSpaceOnUse" x="1" y="1">{tile.nodes}</pattern>
      </defs>
      <rect width="100" height="100" fill={`url(#st-${id})`} />
      <rect width="100" height="100" fill={`url(#pt-${id})`} />
    </svg>
  );
}

export function specLabel(s: PerfInput) {
  if (s.shape === "slot") return `Slot ${s.d}×${s.slotL} · P ${s.p}×${s.pl}`;
  const n = s.shape === "round" ? `Ø${s.d}` : s.shape === "square" ? `□${s.d}` : `Hex ${s.d}`;
  const lay = s.shape === "hex" ? "60°" : s.layout === "90" ? "straight" : `${s.layout}° stagger`;
  return `${n} · P${s.p} · ${lay}`;
}

export const specimenOA = (s: PerfInput) => compute(s).oa;
