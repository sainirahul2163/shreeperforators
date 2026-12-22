import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { buildMetadata } from "@/lib/seo";
import { company, limits } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Capabilities: Punching to 12 mm, Laser to 14 mm, 2200×4000",
  description: "CNC perforation and turret punching up to 12 mm, fibre laser cutting up to 14 mm, sheets up to 2200 × 4000 mm, coil processing, levelling and finishing.",
  path: "/capabilities",
});

const rows = [
  ["Perforation / punching", `Up to ${limits.maxPerforationThicknessMm} mm plate`, "CNC perforation, CNC turret punching, multi-perforation"],
  ["Laser cutting", `Up to ${limits.maxLaserThicknessMm} mm plate`, "CNC fibre laser, any drawing"],
  ["Expanded metal", `Up to ${limits.maxExpandedThicknessMm} mm`, "Widths 900, 1250, 1500 mm; coil or custom length"],
  ["Max sheet size", `${limits.maxSheetMm.w} × ${limits.maxSheetMm.l} mm`, "Width × length"],
  ["Minimum punched hole", "= sheet thickness", "Smaller holes are laser cut"],
  ["Coil processing", "Coil to coil, coil to pieces", "For volume perforation"],
  ["Secondary", "Shearing, bending, levelling", "Bow and warpage control"],
  ["Finishing", "Painting, polishing, electroplating", "Powder coating, anodising, hot dip galvanising on request"],
];

export default function CapabilitiesPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ name: "Capabilities", path: "/capabilities" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold md:text-6xl">Capabilities, sizes and limits</h1>
          <p className="mt-5 max-w-2xl text-[17px] text-ink-2">The numbers our tooling holds. Check your drawing against them, or let our calculator do it.</p>
        </div>
      </section>
      <div className="wrap mt-12">
        <div className="grid gap-px border border-ink bg-ink sm:grid-cols-2 lg:grid-cols-4">
          {[[`${limits.maxPerforationThicknessMm} mm`, "Max punching"], [`${limits.maxLaserThicknessMm} mm`, "Max laser cutting"], [`${limits.maxSheetMm.w}×${limits.maxSheetMm.l}`, "Max sheet (mm)"], ["= t", "Min punched hole"]].map(([v, l]) => (
            <div key={l} className="bg-paper p-6"><p className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">{l}</p><p className="mt-2 font-mono text-4xl font-semibold">{v}</p></div>
          ))}
        </div>
        <div className="mt-12 overflow-x-auto">
          <table className="spec-table plate">
            <thead><tr><th scope="col">Process</th><th scope="col">Range</th><th scope="col">Notes</th></tr></thead>
            <tbody>{rows.map((r) => <tr key={r[0]}><td className="font-semibold">{r[0]}</td><td className="font-mono text-[13px]">{r[1]}</td><td className="text-ink-2">{r[2]}</td></tr>)}</tbody>
          </table>
        </div>
        <section className="prose-spec mt-14 max-w-3xl">
          <h2>Materials</h2>
          <p>Carbon steel, stainless steel, aluminium, galvanised steel, copper, brass and titanium. PVC and PP sheet can also be perforated. Expanded metal is also made in nickel sheet.</p>
          <h2>Tooling and special jobs</h2>
          <p>Round, square, oblong and rectangular dies are standard. The group develops custom dies, tools and special machinery for special jobs such as embossed plates and trays, dimple de-stoner screens, huller and herringbone screens, perforated test sieves and pulverizer screens.</p>
          <h2>Quality</h2>
          <p>The group is {company.certification} certified. Ask us for the mill test certificate of the raw material when your project needs traceability.</p>
        </section>
        <p className="mt-6"><Link href="/tools/perforated-sheet-calculator" className="btn btn-primary">Check a spec in the calculator</Link></p>
      </div>
      <CtaBand />
    </>
  );
}
