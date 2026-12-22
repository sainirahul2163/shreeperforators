import type { Art } from "@/content/products";

type Variant = "steel" | "blueprint" | "ink";

const W = 400;
const H = 300;

function hexPath(cx: number, cy: number, r: number) {
  const pts = Array.from({ length: 6 }, (_, i) => {
    const a = (Math.PI / 3) * i + Math.PI / 6;
    return `${(cx + r * Math.cos(a)).toFixed(1)},${(cy + r * Math.sin(a)).toFixed(1)}`;
  });
  return `M${pts.join("L")}Z`;
}

function shapes(art: Art, hole: string, stroke: string) {
  const out: React.ReactNode[] = [];
  let k = 0;
  const push = (n: React.ReactNode) => out.push(<g key={k++}>{n}</g>);

  if (art === "round" || art === "decor") {
    const p = 22;
    const rowH = p * 0.866;
    for (let r = 0, y = 10; y < H + p; r++, y += rowH) {
      for (let x = r % 2 ? p / 2 : 0; x < W + p; x += p) {
        let rad = 7;
        if (art === "decor") {
          const d = Math.hypot(x - W * 0.62, y - H * 0.45);
          rad = Math.max(1.2, 9.5 - d / 26);
        }
        push(<circle cx={x} cy={y} r={rad} fill={hole} />);
      }
    }
  } else if (art === "square") {
    const p = 26;
    for (let y = 6; y < H; y += p) for (let x = 6; x < W; x += p) push(<rect x={x} y={y} width={16} height={16} fill={hole} />);
  } else if (art === "slot") {
    const pw = 18, pl = 52;
    for (let r = 0, y = 8; y < H + pl; r++, y += pl / 2) {
      for (let x = r % 2 ? pw / 2 : 0; x < W + pw; x += pw) push(<rect x={x} y={y} width={8} height={40} rx={4} fill={hole} />);
    }
  } else if (art === "hex") {
    const p = 24, rowH = p * 0.866;
    for (let r = 0, y = 10; y < H + p; r++, y += rowH) {
      for (let x = r % 2 ? p / 2 : 0; x < W + p; x += p) push(<path d={hexPath(x, y, 10)} fill={hole} />);
    }
  } else if (art === "diamond") {
    const dx = 56, dy = 26;
    for (let r = 0, y = 0; y < H + dy; r++, y += dy) {
      for (let x = r % 2 ? dx / 2 : 0; x < W + dx; x += dx) {
        push(<path d={`M${x - dx / 2 + 6},${y} L${x},${y - dy + 5} L${x + dx / 2 - 6},${y} L${x},${y + dy - 5}Z`} fill={hole} />);
      }
    }
  } else if (art === "mesh") {
    for (let x = 10; x < W; x += 34) push(<line x1={x} y1={0} x2={x} y2={H} stroke={stroke} strokeWidth={3.5} />);
    for (let y = 10; y < H; y += 34) push(<line x1={0} y1={y} x2={W} y2={y} stroke={stroke} strokeWidth={3.5} />);
    for (let x = 10; x < W; x += 34) for (let y = 10; y < H; y += 34) push(<circle cx={x} cy={y} r={3.6} fill={stroke} />);
  } else if (art === "crimp") {
    for (let x = 10; x < W; x += 26) push(<path d={Array.from({ length: 13 }, (_, i) => `${i ? "L" : "M"}${x + (i % 2 ? 3 : -3)},${i * 26}`).join(" ")} stroke={stroke} strokeWidth={4} fill="none" />);
    for (let y = 10; y < H; y += 26) push(<path d={Array.from({ length: 17 }, (_, i) => `${i ? "L" : "M"}${i * 26},${y + (i % 2 ? 3 : -3)}`).join(" ")} stroke={stroke} strokeWidth={4} fill="none" />);
  } else if (art === "knit") {
    for (let y = 0; y < H + 20; y += 16) {
      let d = `M-20,${y}`;
      for (let x = -20; x < W + 20; x += 20) d += ` q10,-14 20,0`;
      push(<path d={d} stroke={stroke} strokeWidth={2.2} fill="none" opacity={0.85} />);
    }
  } else if (art === "laser") {
    push(<path d="M60,70 h180 a30,30 0 0 1 30,30 v40 h70 v90 h-280 Z" fill="none" stroke={stroke} strokeWidth={2.5} strokeDasharray="1 0" />);
    for (let x = 90; x < 240; x += 26) for (let y = 100; y < 220; y += 26) push(<circle cx={x} cy={y} r={6} fill={hole} />);
    push(<circle cx={300} cy={190} r={20} fill="none" stroke={stroke} strokeWidth={2.5} />);
    push(<path d="M330,40 L270,70" stroke="#c9ff3d" strokeWidth={2} />);
    push(<circle cx={270} cy={70} r={4} fill="#c9ff3d" />);
  } else if (art === "tray") {
    push(<path d="M40,90 L40,230 L360,230 L360,90" fill="none" stroke={stroke} strokeWidth={3} />);
    for (let x = 64; x < 350; x += 30) {
      push(<rect x={x} y={196} width={14} height={22} rx={7} fill={hole} />);
      push(<rect x={x} y={120} width={14} height={22} rx={7} fill={hole} opacity={0.6} />);
    }
  }
  return out;
}

export function PerfArt({ art, variant = "steel", className = "", title }: { art: Art; variant?: Variant; className?: string; title?: string }) {
  const id = `g-${art}-${variant}`;
  const bg = variant === "blueprint" ? "#2a4bff" : variant === "ink" ? "#0b0f15" : `url(#${id})`;
  const hole = variant === "steel" ? "#0b0f15" : variant === "blueprint" ? "#f2f0eb" : "#f2f0eb";
  const stroke = variant === "steel" ? "#39424f" : "#f2f0eb";
  const lineArt = art === "mesh" || art === "crimp" || art === "knit";
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title} preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e6e9ee" />
          <stop offset=".55" stopColor="#c3cad4" />
          <stop offset="1" stopColor="#9aa4b2" />
        </linearGradient>
      </defs>
      <rect width={W} height={H} fill={lineArt && variant === "steel" ? "#e8e5de" : bg} />
      {shapes(art, hole, stroke)}
    </svg>
  );
}
