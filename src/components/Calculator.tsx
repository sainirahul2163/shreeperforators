"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { compute, describe, DENSITY, type PerfInput, type Shape, type Layout } from "@/lib/perf";
import { waLink } from "@/lib/site";
import { WaIcon } from "./ActionBar";

const SHAPES: { v: Shape; l: string }[] = [
  { v: "round", l: "Round" },
  { v: "square", l: "Square" },
  { v: "slot", l: "Slot" },
  { v: "hex", l: "Hex" },
];

function Num({ label, value, onChange, step = 0.5, min = 0.5, max = 4000, unit = "mm" }: { label: string; value: number; onChange: (n: number) => void; step?: number; min?: number; max?: number; unit?: string }) {
  return (
    <label className="block">
      <span className="font-mono text-[11px] uppercase tracking-[.12em] text-ink-3">{label}</span>
      <span className="mt-1 flex items-center border border-line-2 bg-card focus-within:border-cobalt">
        <input type="number" inputMode="decimal" value={value} step={step} min={min} max={max}
          onChange={(e) => onChange(Math.max(0, Number(e.target.value)))}
          className="w-full bg-transparent px-3 py-2.5 font-mono text-[15px] outline-none" />
        <span className="px-3 font-mono text-[12px] text-ink-3">{unit}</span>
      </span>
    </label>
  );
}

function Preview({ i }: { i: PerfInput }) {
  const S = 220;
  const scale = S / Math.max(i.p * 6, i.shape === "slot" ? i.pl * 3 : 0, 1);
  const els: React.ReactNode[] = [];
  const p = i.p * scale, d = i.d * scale;
  if (i.shape === "slot") {
    const pl = i.pl * scale, L = i.slotL * scale;
    for (let r = 0, y = -pl; y < S + pl; r++, y += pl / 2) for (let x = (r % 2 ? p / 2 : 0) - p; x < S + p; x += p)
      els.push(<rect key={`${r}-${x}`} x={x - d / 2} y={y} width={d} height={L} rx={d / 2} />);
  } else {
    const stag = i.shape === "hex" || i.layout === "60";
    const rowH = i.shape === "hex" || i.layout === "60" ? p * 0.866 : i.layout === "45" ? p / 2 : p;
    const off = i.layout === "45" ? p / 2 : p / 2;
    for (let r = 0, y = 0; y < S + p; r++, y += rowH) for (let x = (stag || i.layout === "45") && r % 2 ? off : 0; x < S + p; x += p) {
      if (i.shape === "round") els.push(<circle key={`${r}-${x}`} cx={x} cy={y} r={d / 2} />);
      else if (i.shape === "square") els.push(<rect key={`${r}-${x}`} x={x - d / 2} y={y - d / 2} width={d} height={d} />);
      else {
        const rr = d / 1.732;
        const pts = Array.from({ length: 6 }, (_, k) => { const a = (Math.PI / 3) * k + Math.PI / 6; return `${x + rr * Math.cos(a)},${y + rr * Math.sin(a)}`; }).join(" ");
        els.push(<polygon key={`${r}-${x}`} points={pts} />);
      }
    }
  }
  return (
    <svg viewBox={`0 0 ${S} ${S}`} preserveAspectRatio="xMidYMid slice" className="h-full w-full" role="img" aria-label="Preview of the hole pattern">
      <defs><linearGradient id="cg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#e6e9ee" /><stop offset="1" stopColor="#a8b1be" /></linearGradient></defs>
      <rect width={S} height={S} fill="url(#cg)" />
      <g fill="#0b0f15">{els}</g>
    </svg>
  );
}

export function Calculator() {
  const [i, setI] = useState<PerfInput>({ shape: "round", layout: "60", d: 5, p: 8, slotL: 20, pl: 28, t: 2, mat: "ss304", sw: 1250, sl: 2500 });
  const set = <K extends keyof PerfInput>(k: K) => (v: PerfInput[K]) => setI((s) => ({ ...s, [k]: v }));
  const r = useMemo(() => compute(i), [i]);
  const spec = describe(i);
  const quoteHref = `/get-a-quote?spec=${encodeURIComponent(spec)}`;

  return (
    <div className="plate tick grid overflow-hidden lg:grid-cols-[1.1fr_1fr]">
      <div className="space-y-6 p-6 md:p-8">
        <fieldset>
          <legend className="font-mono text-[11px] uppercase tracking-[.12em] text-ink-3">Hole shape</legend>
          <div className="mt-2 grid grid-cols-4 gap-2">
            {SHAPES.map((s) => (
              <button key={s.v} type="button" onClick={() => set("shape")(s.v)} aria-pressed={i.shape === s.v}
                className={`border px-2 py-2.5 text-sm font-semibold ${i.shape === s.v ? "border-ink bg-ink text-paper" : "border-line-2 hover:border-ink"}`}>{s.l}</button>
            ))}
          </div>
        </fieldset>
        {(i.shape === "round" || i.shape === "square") && (
          <fieldset>
            <legend className="font-mono text-[11px] uppercase tracking-[.12em] text-ink-3">Layout</legend>
            <div className="mt-2 grid grid-cols-3 gap-2">
              {([["60", "60° staggered"], ["90", "Straight"], ["45", "45° staggered"]] as [Layout, string][]).map(([v, l]) => (
                <button key={v} type="button" onClick={() => set("layout")(v)} aria-pressed={i.layout === v}
                  className={`border px-2 py-2.5 text-sm font-semibold ${i.layout === v ? "border-ink bg-ink text-paper" : "border-line-2 hover:border-ink"}`}>{l}</button>
              ))}
            </div>
          </fieldset>
        )}
        <div className="grid grid-cols-2 gap-4">
          <Num label={i.shape === "round" ? "Hole Ø" : i.shape === "slot" ? "Slot width" : "Hole size (across flats)"} value={i.d} onChange={set("d")} />
          <Num label={i.shape === "slot" ? "Pitch across" : "Pitch"} value={i.p} onChange={set("p")} />
          {i.shape === "slot" && <Num label="Slot length" value={i.slotL} onChange={set("slotL")} />}
          {i.shape === "slot" && <Num label="Pitch along" value={i.pl} onChange={set("pl")} />}
          <Num label="Thickness" value={i.t} onChange={set("t")} step={0.1} min={0.1} />
          <label className="block">
            <span className="font-mono text-[11px] uppercase tracking-[.12em] text-ink-3">Material</span>
            <select value={i.mat} onChange={(e) => set("mat")(e.target.value)} className="mt-1 w-full border border-line-2 bg-card px-3 py-2.5 text-[15px] outline-none focus:border-cobalt">
              {Object.entries(DENSITY).map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
            </select>
          </label>
          <Num label="Sheet width" value={i.sw} onChange={set("sw")} step={10} min={10} />
          <Num label="Sheet length" value={i.sl} onChange={set("sl")} step={10} min={10} />
        </div>
      </div>
      <div className="flex flex-col border-t border-line bg-paper-2 lg:border-l lg:border-t-0">
        <div className="aspect-[16/10] border-b border-line lg:aspect-auto lg:h-56"><Preview i={i} /></div>
        <dl className="grid grid-cols-2 divide-x divide-y divide-line border-b border-line">
          {[
            ["Open area", `${r.oa.toFixed(1)}%`],
            ["Ligament", `${r.ligament.toFixed(1)} mm`],
            ["Weight", `${r.kgm2.toFixed(2)} kg/m²`],
            ["Per sheet", `${r.sheetKg.toFixed(1)} kg`],
            ["Holes per sheet", `≈ ${r.holes.toLocaleString("en-IN")}`],
            ["Method", r.method],
          ].map(([k, v]) => (
            <div key={k} className="p-4">
              <dt className="font-mono text-[10.5px] uppercase tracking-[.12em] text-ink-3">{k}</dt>
              <dd className="mt-1 text-xl font-bold tabular-nums" style={{ fontStretch: "110%" }}>{v}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-3 p-5" aria-live="polite">
          {r.ok ? (
            <p className="flex items-center gap-2 text-sm font-semibold text-wa"><span className="h-2 w-2 rounded-full bg-wa" /> Within our published limits</p>
          ) : (
            <ul className="space-y-1.5 text-sm text-ink-2">{r.issues.map((x) => <li key={x} className="flex gap-2"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-signal" />{x}</li>)}</ul>
          )}
          <p className="text-[12px] text-ink-3">Theoretical values. Plain margins and mill tolerance change the real figures.</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link href={quoteHref} className="btn btn-primary" data-lead="calc-quote">Quote this spec</Link>
            <a href={waLink(`Hello Shree Perforators, please quote: ${spec}. Quantity: `)} target="_blank" rel="noopener" className="btn btn-wa" data-lead="calc-whatsapp"><WaIcon /> Send on WhatsApp</a>
          </div>
        </div>
      </div>
    </div>
  );
}
