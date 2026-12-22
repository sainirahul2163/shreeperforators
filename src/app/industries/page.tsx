import Link from "next/link";
import type { Metadata } from "next";
import { industries } from "@/content/industries";
import { PerfArt } from "@/components/PerfArt";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Industries We Serve | Perforated Sheets for Auto, Acoustics, Food, Pharma & More",
  description: "Perforated sheets, expanded metal, laser cut parts and mesh for automotive, acoustics, construction, furniture, fabrication, filtration, food and pharma, and appliance makers.",
  path: "/industries",
});

export default function IndustriesPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ name: "Industries", path: "/industries" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold md:text-6xl">Industries we serve</h1>
          <p className="mt-5 max-w-2xl text-[17px] text-ink-2">Every industry asks something different of a perforated sheet. Pick yours to see the parts we make for it and what to specify.</p>
        </div>
      </section>
      <div className="wrap mt-12 grid gap-6 md:grid-cols-2">
        {industries.map((i) => (
          <Link key={i.slug} href={`/industries/${i.slug}`} className="plate group grid overflow-hidden sm:grid-cols-[180px_1fr] hover:border-ink">
            <div className="h-36 border-b border-line sm:h-full sm:border-b-0 sm:border-r"><PerfArt art={i.art} className="h-full w-full" /></div>
            <div className="p-6">
              <h2 className="text-xl font-bold group-hover:text-cobalt">{i.name}</h2>
              <p className="mt-2 text-[15px] text-ink-2">{i.intro.split(". ")[0]}.</p>
              <p className="mt-4 font-mono text-[12px] text-cobalt">See parts and specs →</p>
            </div>
          </Link>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
