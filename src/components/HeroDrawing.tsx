/**
 * The home hero visual: a perforated sheet drawn as an engineering drawing,
 * with dimension lines and a title block. Pure SVG, server-rendered, no images.
 */
export function HeroDrawing() {
  const p = 30, d = 18, rowH = p * 0.866;
  const holes: { x: number; y: number; hl?: boolean }[] = [];
  for (let r = 0; r < 11; r++) for (let c = 0; c < 12; c++) {
    const x = 70 + c * p + (r % 2 ? p / 2 : 0);
    const y = 80 + r * rowH;
    if (x < 440) holes.push({ x, y, hl: r === 4 && c === 5 });
  }
  return (
    <svg viewBox="0 0 560 520" className="h-auto w-full" role="img" aria-label="Engineering drawing of a perforated sheet: round holes, 60 degree staggered pattern">
      <defs>
        <linearGradient id="hs" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#eef0f3" />
          <stop offset=".6" stopColor="#c7ced8" />
          <stop offset="1" stopColor="#9da7b5" />
        </linearGradient>
        <marker id="ar" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#1f3fd6" />
        </marker>
        <clipPath id="sheet"><rect x="52" y="60" width="396" height="300" /></clipPath>
      </defs>

      {/* sheet with shadow */}
      <rect x="60" y="68" width="396" height="300" fill="#0e1a2b" opacity=".08" />
      <rect x="52" y="60" width="396" height="300" fill="url(#hs)" stroke="#0e1a2b" strokeWidth="1.2" />
      <g clipPath="url(#sheet)">
        {holes.map((h, i) => (
          <circle key={i} cx={h.x} cy={h.y} r={d / 2} fill={h.hl ? "#f5c518" : "#0e1a2b"} />
        ))}
      </g>

      {/* highlight ring + pitch triangle */}
      <g stroke="#1f3fd6" strokeWidth="1.2" fill="none">
        <circle cx={70 + 5 * p} cy={80 + 4 * rowH} r={d / 2 + 6} strokeDasharray="3 3" />
        <path d={`M${70 + 5 * p},${80 + 4 * rowH} L${70 + 6 * p},${80 + 4 * rowH} L${70 + 5 * p + p / 2},${80 + 3 * rowH} Z`} />
      </g>

      {/* leader: hole dia */}
      <g fontFamily="JetBrains Mono Variable, monospace" fontSize="12" fill="#1f3fd6">
        <path d={`M${70 + 5 * p + 10},${80 + 4 * rowH + 10} L478,250 L540,250`} stroke="#1f3fd6" strokeWidth="1" fill="none" />
        <text x="482" y="244">Ø 5.0</text>
        <path d={`M${70 + 6 * p - 6},${80 + 3.4 * rowH} L478,170 L540,170`} stroke="#1f3fd6" strokeWidth="1" fill="none" />
        <text x="482" y="164">P 8.0</text>
        <text x="482" y="184" fill="#6b7685">60° STAG.</text>
      </g>

      {/* dimension lines */}
      <g stroke="#1f3fd6" strokeWidth="1">
        <line x1="52" y1="36" x2="448" y2="36" markerStart="url(#ar)" markerEnd="url(#ar)" />
        <line x1="52" y1="28" x2="52" y2="58" />
        <line x1="448" y1="28" x2="448" y2="58" />
        <line x1="24" y1="60" x2="24" y2="360" markerStart="url(#ar)" markerEnd="url(#ar)" />
        <line x1="16" y1="60" x2="50" y2="60" />
        <line x1="16" y1="360" x2="50" y2="360" />
      </g>
      <g fontFamily="JetBrains Mono Variable, monospace" fontSize="12" fill="#1f3fd6">
        <rect x="205" y="27" width="92" height="18" fill="#f4f2ed" />
        <text x="251" y="40" textAnchor="middle">≤ 4000</text>
        <g transform="translate(28 210) rotate(-90)">
          <rect x="-40" y="-10" width="80" height="18" fill="#f4f2ed" />
          <text x="0" y="3" textAnchor="middle">≤ 2200</text>
        </g>
      </g>

      {/* title block */}
      <g fontFamily="JetBrains Mono Variable, monospace" fontSize="10.5">
        <rect x="236" y="392" width="304" height="112" fill="#fbfaf7" stroke="#0e1a2b" strokeWidth="1.2" />
        <line x1="236" y1="420" x2="540" y2="420" stroke="#0e1a2b" />
        <line x1="236" y1="448" x2="540" y2="448" stroke="#d8d3c8" />
        <line x1="236" y1="476" x2="540" y2="476" stroke="#d8d3c8" />
        <line x1="388" y1="420" x2="388" y2="504" stroke="#d8d3c8" />
        <text x="248" y="411" fontSize="12" fontWeight="700" fill="#0e1a2b" letterSpacing="1">SHREE PERFORATORS · PUNE</text>
        <text x="248" y="438" fill="#6b7685">MAT</text><text x="282" y="438" fill="#0e1a2b">MS·SS·AL·GI·CU</text>
        <text x="400" y="438" fill="#6b7685">OPEN</text><text x="440" y="438" fill="#0e1a2b">35.4 %</text>
        <text x="248" y="466" fill="#6b7685">PUNCH</text><text x="292" y="466" fill="#0e1a2b">≤ 12 mm</text>
        <text x="400" y="466" fill="#6b7685">LASER</text><text x="446" y="466" fill="#0e1a2b">≤ 14 mm</text>
        <text x="248" y="494" fill="#6b7685">ISO</text><text x="282" y="494" fill="#0e1a2b">9001:2015 GRP</text>
        <text x="400" y="494" fill="#6b7685">SINCE</text><text x="446" y="494" fill="#0e1a2b">1980</text>
      </g>
      <text x="52" y="398" fontFamily="JetBrains Mono Variable, monospace" fontSize="10" fill="#6b7685">FIG. 01 — ROUND, 60° STAGGERED</text>
    </svg>
  );
}
