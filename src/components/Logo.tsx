export function LogoMark({ className = "" }: { className?: string }) {
  // A 3x3 punched plate: the brand mark. One hole is "signal" yellow.
  const holes = [0, 1, 2].flatMap((r) => [0, 1, 2].map((c) => ({ r, c })));
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="2" fill="#0e1a2b" />
      {holes.map(({ r, c }) => (
        <circle key={`${r}${c}`} cx={7 + c * 9 + (r % 2 ? 2 : 0)} cy={7 + r * 9} r={2.6} fill={r === 1 && c === 1 ? "#f5c518" : "#f4f2ed"} />
      ))}
    </svg>
  );
}

export function Logo() {
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-8 w-8" />
      <span className="leading-none">
        <span className="block text-[17px] font-extrabold tracking-tight" style={{ fontStretch: "125%" }}>SHREE PERFORATORS</span>
        <span className="mt-1 block font-mono text-[9.5px] uppercase tracking-[.18em] text-ink-3">Jai Shree Group · Pune</span>
      </span>
    </span>
  );
}
