import Link from "next/link";
import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { CtaBand } from "@/components/CtaBand";
import { buildMetadata } from "@/lib/seo";
import { company, timeline } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "About Shree Perforators | Jai Shree Group, Perforating Since 1980",
  description: "Shree Perforators is the Talawade, Pune unit of the Jai Shree Group: wire mesh since 1970, perforated sheets since 1980, Pune since 1997, CNC since 2013 and fibre laser since 2015.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ name: "About", path: "/about" }]}
        label="Our story"
        title={<>A family that has made holes in metal <span className="serif font-normal text-white/70">since 1980.</span></>}
        photo="plant"
        intro={<p>{company.name} is the Talawade, Pune unit of the {company.group}. The group makes perforated sheets, laser cut parts, turret punched parts, expanded metal, welded mesh, crimped mesh, wire mesh and demister pads from plants in Mumbai and Pune.</p>}
      />
      <section className="wrap mt-6 grid gap-4 md:grid-cols-3" aria-label="Photos">
        {(["unit1", "laser", "emStack"] as const).map((k, i) => (
          <div key={k} data-reveal="clip" style={{ ["--delay" as string]: `${i * 0.08}s` }} className="relative aspect-[4/3]"><Photo k={k} caption sizes="(min-width: 768px) 33vw, 100vw" className="!absolute inset-0" /></div>
        ))}
      </section>
      <div className="wrap">
        <section className="mt-16 grid gap-12 lg:grid-cols-2">
          <div className="prose-spec">
            <h2 className="!mt-0">How it started</h2>
            <p>Mr. Tejaram Jangid started a wire mesh business in Delhi in 1970. In 1980 the business moved into perforated sheets and expanded metal. His sons, Mr. Inder Jangid and Mr. Shyam Jangid, set up the plant at Bhayander in Mumbai, and in 1997 Mr. Raichand Jangid opened the unit at Talawade, Pune.</p>
            <p>Since then the Pune side has grown step by step: a larger plant in 2006, a separate crimped mesh and vibrating screen plant in 2009, CNC machines in 2013, and a welded mesh plant with fibre laser cutting in 2015.</p>
            <h2>How we work</h2>
            <p>The group is 100% privately owned with zero debt and keeps raw material in stock. We focus on quality, timely delivery and good service, with trained operators and supervisors and a constant push to reduce rejections. That lets us take on customised and special jobs, not only standard sizes.</p>
            <p>Our motto is simple: {company.groupMotto}.</p>
          </div>
          <ol className="relative ml-2 border-l border-ink/30 pl-8">
            {timeline.map((t) => (
              <li key={t.year + t.text} className="relative pb-8 last:pb-0">
                <span className="absolute -left-[42px] top-0.5 flex h-5 w-5 items-center justify-center rounded-full border-2 border-ink bg-paper"><span className="h-1.5 w-1.5 rounded-full bg-cobalt" /></span>
                <p className="font-mono text-sm font-semibold text-cobalt">{t.year}</p>
                <p className="mt-1 text-ink-2">{t.text}</p>
              </li>
            ))}
          </ol>
        </section>
        <section className="mt-20 grid gap-6 md:grid-cols-3">
          {[
            ["Vision", "Grow sales and production of our core products and give customers the best quality."],
            ["Mission", "Quality, timely delivery and good service on every order."],
            ["Quality", `${company.certification} certified group, with a focus on reducing rejections through trained operators and supervisors.`],
          ].map(([t, d]) => (
            <div key={t} className="plate p-8" data-reveal><p className="font-mono text-[12px] uppercase tracking-[.08em] text-cobalt">{t}</p><p className="mt-4 text-xl leading-snug text-ink">{d}</p></div>
          ))}
        </section>
        <section className="mt-20">
          <h2 className="display-md">The Jai Shree Group</h2>
          <p className="mt-3 max-w-2xl text-ink-2">Sister companies you may also deal with:</p>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {company.sisterSites.map((s) => (
              <li key={s.url}><a href={s.url} rel="noopener" className="plate flex items-center justify-between p-6 font-bold transition-colors hover:border-ink hover:text-cobalt">{s.name} ↗</a></li>
            ))}
          </ul>
          <p className="mt-8"><Link href="/capabilities" className="font-semibold text-cobalt link-u">See our machines, sizes and limits →</Link></p>
        </section>
      </div>
      <CtaBand />
    </>
  );
}
