/** Brand mark: a perforated round blank. Holes are real cut-outs (SVG mask), so it works on any background. */
export function LogoMark({ className = "", accent = "#2a4bff" }: { className?: string; accent?: string }) {
  const holes: { x: number; y: number }[] = [];
  const p = 5.6;
  for (let r = 0; r < 8; r++) {
    for (let c = 0; c < 8; c++) {
      const x = 2 + c * p + (r % 2 ? p / 2 : 0);
      const y = 2 + r * p * 0.866;
      if (Math.hypot(x - 18, y - 18) < 12.2) holes.push({ x, y });
    }
  }
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <defs>
        <mask id="sp-holes">
          <rect width="36" height="36" fill="#fff" />
          {holes.map((h) => <circle key={`${h.x}-${h.y}`} cx={h.x} cy={h.y} r={1.55} fill="#000" />)}
        </mask>
      </defs>
      <circle cx="18" cy="18" r="17" fill="currentColor" mask="url(#sp-holes)" />
      <circle cx="18" cy="18" r="3.1" fill={accent} />
    </svg>
  );
}

export function Logo({ tone = "dark" }: { tone?: "dark" | "light" }) {
  const sub = tone === "light" ? "text-white/55" : "text-ink-3";
  return (
    <span className="flex items-center gap-2.5">
      <LogoMark className="h-9 w-9" />
      <span className="leading-none">
        <span className="flex items-baseline gap-1.5">
          <span className="serif text-[22px] leading-none">Shree</span>
          <span className="text-[15px] font-extrabold uppercase tracking-[-0.01em]" style={{ fontStretch: "125%" }}>Perforators</span>
        </span>
        <span className={`mt-1 block font-mono text-[9.5px] uppercase tracking-[.16em] ${sub}`}>Jai Shree Group · Pune</span>
      </span>
    </span>
  );
}
