import Link from "next/link";
import { Photo } from "@/components/Photo";
import { industryMedia } from "@/content/media";
import type { Metadata } from "next";
import { industries } from "@/content/industries";
import { PageHero } from "@/components/PageHero";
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
      <PageHero crumbs={[{ name: "Industries", path: "/industries" }]} label="Industries" title={<>Industries we serve</>} intro={<p>Every industry asks something different of a perforated sheet. Pick yours to see the parts we make for it and what to specify.</p>} photo="unit3" />
      <div className="wrap mt-16 grid gap-6 md:grid-cols-2">
        {industries.map((i, n) => (
          <Link key={i.slug} href={`/industries/${i.slug}`} data-reveal style={{ ["--delay" as string]: `${(n % 2) * 0.08}s` }} className="group relative block aspect-[16/11] overflow-hidden rounded-[20px]">
            <Photo k={industryMedia[i.slug] ?? "ps1"} sizes="(min-width: 768px) 50vw, 100vw" className="duo !absolute inset-0 !rounded-none" />
            <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-black/5" />
            <span className="absolute left-6 top-6 font-mono text-[12px] text-white/60">{String(n + 1).padStart(2, "0")}</span>
            <span className="absolute inset-x-6 bottom-6 text-white">
              <h2 className="text-[1.9rem] font-bold leading-tight" style={{ fontStretch: "115%", letterSpacing: "-0.03em" }}>{i.name}</h2>
              <p className="mt-2 max-w-lg text-[15px] text-white/70">{i.intro.split(". ")[0]}.</p>
              <span className="mt-4 inline-flex items-center gap-2 font-mono text-[12px] text-signal">See parts and specs <span className="transition-transform group-hover:translate-x-1">→</span></span>
            </span>
          </Link>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
