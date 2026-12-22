"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import { limits } from "@/lib/site";

const METALS = ["Mild steel (MS)", "Stainless steel", "Aluminium", "Galvanised (GI)", "Copper", "Brass", "Titanium"];

type Verdict = { tone: "ok" | "laser" | "no"; title: string; text: string };

/** "Can you make it?" Instant check of a spec against the published limits. */
export function Feasibility({ dark = false }: { dark?: boolean }) {
  const [metal, setMetal] = useState(METALS[0]);
  const [t, setT] = useState("3");
  const [hole, setHole] = useState("5");
  const [w, setW] = useState("1250");
  const [l, setL] = useState("2500");

  const v: Verdict = useMemo(() => {
    const th = parseFloat(t), d = parseFloat(hole), sw = parseFloat(w), sl = parseFloat(l);
    if (!(th > 0)) return { tone: "no", title: "Enter a thickness", text: "Put in the sheet or plate thickness in mm." };
    const [a, b] = [Math.min(sw || 0, sl || 0), Math.max(sw || 0, sl || 0)];
    const tooBig = a > limits.maxSheetMm.w || b > limits.maxSheetMm.l;
    if (th > limits.maxLaserThicknessMm) return { tone: "no", title: "Thicker than our machines take", text: `We punch up to ${limits.maxPerforationThicknessMm} mm and laser cut up to ${limits.maxLaserThicknessMm} mm. Call us to talk through options.` };
    const size = tooBig ? ` The sheet is larger than our ${limits.maxSheetMm.w} × ${limits.maxSheetMm.l} mm maximum, so we would make it in panels.` : "";
    if (th <= limits.maxPerforationThicknessMm && d >= th) return { tone: "ok", title: "Yes, we can punch this", text: `A ${d} mm hole in ${th} mm ${metal.toLowerCase()} is within our CNC punching range, the most economical way to perforate.${size}` };
    if (d > 0 && d < th) return { tone: "laser", title: "Yes, by laser cutting", text: `A hole smaller than the thickness cannot be punched cleanly, so we would laser cut it. Our fibre laser takes up to ${limits.maxLaserThicknessMm} mm.${size}` };
    return { tone: "laser", title: "Yes, by laser cutting", text: `Above ${limits.maxPerforationThicknessMm} mm we laser cut instead of punching, up to ${limits.maxLaserThicknessMm} mm.${size}` };
  }, [metal, t, hole, w, l]);

  const spec = `${metal}, ${t} mm thick, hole ${hole} mm, sheet ${w} × ${l} mm`;
  const tone = v.tone === "ok" ? "border-[#1f9d55] bg-[#1f9d55]/10" : v.tone === "laser" ? "border-cobalt bg-cobalt/10" : "border-line-2 bg-black/5";
  const lbl = dark ? "text-white/70" : "text-ink-2";
  const input = `mt-1 w-full rounded-lg border px-3 py-2.5 text-[15px] outline-none transition focus:border-cobalt ${dark ? "border-white/15 bg-white/5 text-white" : "border-line-2 bg-white text-ink"}`;

  return (
    <div className="grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-stretch">
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
        <label className="col-span-2 block sm:col-span-3"><span className={`text-[13px] font-semibold ${lbl}`}>Metal</span>
          <select value={metal} onChange={(e) => setMetal(e.target.value)} className={input}>{METALS.map((m) => <option key={m} className="text-ink">{m}</option>)}</select>
        </label>
        <label className="block"><span className={`text-[13px] font-semibold ${lbl}`}>Thickness (mm)</span><input inputMode="decimal" value={t} onChange={(e) => setT(e.target.value)} className={input} /></label>
        <label className="block"><span className={`text-[13px] font-semibold ${lbl}`}>Smallest hole (mm)</span><input inputMode="decimal" value={hole} onChange={(e) => setHole(e.target.value)} className={input} /></label>
        <label className="block"><span className={`text-[13px] font-semibold ${lbl}`}>Sheet width (mm)</span><input inputMode="numeric" value={w} onChange={(e) => setW(e.target.value)} className={input} /></label>
        <label className="block"><span className={`text-[13px] font-semibold ${lbl}`}>Sheet length (mm)</span><input inputMode="numeric" value={l} onChange={(e) => setL(e.target.value)} className={input} /></label>
      </div>
      <div aria-live="polite" className={`flex flex-col justify-between rounded-2xl border-2 p-6 ${tone}`}>
        <div>
          <p className={`text-[13px] font-semibold uppercase tracking-[.08em] ${dark ? "text-white/60" : "text-ink-3"}`}>Result</p>
          <p className="mt-2 text-2xl font-bold">{v.title}</p>
          <p className={`mt-2 leading-relaxed ${dark ? "text-white/75" : "text-ink-2"}`}>{v.text}</p>
        </div>
        <Link href={`/get-a-quote?spec=${encodeURIComponent(spec)}`} className="btn btn-primary mt-6 self-start" data-lead="feasibility-quote">Quote this spec <span className="arr">→</span></Link>
      </div>
    </div>
  );
}
