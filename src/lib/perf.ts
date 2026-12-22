/** Standard perforated-sheet geometry. Used by the calculator and quote builder. */
export type Shape = "round" | "square" | "slot" | "hex";
export type Layout = "60" | "90" | "45";

export const DENSITY: Record<string, { label: string; rho: number }> = {
  ms: { label: "Mild steel (MS)", rho: 7.85 },
  ss304: { label: "Stainless steel 304", rho: 7.93 },
  ss316: { label: "Stainless steel 316", rho: 7.98 },
  gi: { label: "Galvanised steel (GI)", rho: 7.85 },
  al: { label: "Aluminium", rho: 2.7 },
  cu: { label: "Copper", rho: 8.96 },
  brass: { label: "Brass", rho: 8.5 },
  ti: { label: "Titanium", rho: 4.51 },
};

export type PerfInput = {
  shape: Shape; layout: Layout; d: number; p: number; slotL: number; pl: number; t: number; mat: string; sw: number; sl: number;
};

/** Holes per mm² for the given layout */
function holeDensity(i: PerfInput) {
  if (i.shape === "slot") return 1 / (i.p * i.pl);
  if (i.shape === "hex") return 1 / (0.866 * i.p * i.p);
  if (i.layout === "60") return 1 / (0.866 * i.p * i.p);
  if (i.layout === "45") return 2 / (i.p * i.p);
  return 1 / (i.p * i.p);
}

function holeArea(i: PerfInput) {
  if (i.shape === "round") return (Math.PI * i.d * i.d) / 4;
  if (i.shape === "square") return i.d * i.d;
  if (i.shape === "hex") return 0.866 * i.d * i.d;
  return i.d * (i.slotL - i.d) + (Math.PI * i.d * i.d) / 4;
}

export function compute(i: PerfInput) {
  const n = holeDensity(i);
  const oa = Math.min(99, Math.max(0, holeArea(i) * n * 100));
  const ligament = i.p - i.d;
  const rho = DENSITY[i.mat]?.rho ?? 7.85;
  const kgm2 = i.t * rho * (1 - oa / 100);
  const areaM2 = (i.sw * i.sl) / 1e6;
  const sheetKg = kgm2 * areaM2;
  const holes = Math.round(n * i.sw * i.sl);
  const issues: string[] = [];
  let method = "CNC punching";
  if (ligament <= 0 || (i.shape === "slot" && i.pl <= i.slotL)) issues.push("Holes overlap: increase the pitch.");
  if (i.shape !== "slot" && i.d < i.t) { method = "Laser cutting"; issues.push("Hole is smaller than the thickness, so it can't be punched. We would laser cut it."); }
  if (i.shape === "slot" && i.d < i.t) { method = "Laser cutting"; issues.push("Slot width is smaller than the thickness, so it can't be punched. We would laser cut it."); }
  if (i.t > 12 && method === "CNC punching") { method = "Laser cutting"; issues.push("Punching goes up to 12 mm. Thicker plate is laser cut."); }
  if (i.t > 14) issues.push("Above our 14 mm laser limit. Call us to discuss.");
  if (ligament > 0 && ligament < i.t * 0.8) issues.push("Ligament is narrower than the thickness. The sheet may distort; consider a larger pitch.");
  const [a, b] = [Math.min(i.sw, i.sl), Math.max(i.sw, i.sl)];
  if (a > 2200 || b > 4000) issues.push("Larger than our 2200 × 4000 mm maximum sheet. Split into panels.");
  return { oa, ligament, kgm2, sheetKg, holes, method, ok: issues.length === 0, issues };
}

export function describe(i: PerfInput) {
  const shape = i.shape === "slot" ? `Slot ${i.d}×${i.slotL} mm, pitch ${i.p}×${i.pl} mm` : `${i.shape[0].toUpperCase()}${i.shape.slice(1)} ${i.d} mm, pitch ${i.p} mm${i.shape === "round" || i.shape === "square" ? `, ${i.layout === "90" ? "straight" : i.layout + "° staggered"}` : ""}`;
  return `${DENSITY[i.mat]?.label ?? i.mat}, ${i.t} mm thick · ${shape} · sheet ${i.sw}×${i.sl} mm`;
}
