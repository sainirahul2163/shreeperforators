import Link from "next/link";
import type { Metadata } from "next";
import { guides } from "@/content/guides";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Perforated Sheet Buyer Guides: Open Area, Weight, Grades & Patterns",
  description: "Practical guides to specifying perforated sheet: open area formulas, weight calculation, hole size vs thickness, SS 304 vs 316, hole patterns and expanded metal.",
  path: "/guides",
});

export default function GuidesPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ name: "Guides", path: "/guides" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold md:text-6xl">Buyer guides</h1>
          <p className="mt-5 max-w-2xl text-[17px] text-ink-2">Short, practical answers to the questions that come up when you specify perforated metal.</p>
        </div>
      </section>
      <div className="wrap mt-12 grid gap-6 md:grid-cols-2">
        {guides.map((g, i) => (
          <Link key={g.slug} href={`/guides/${g.slug}`} className="plate group grid grid-cols-[3rem_1fr] gap-4 p-6 hover:border-ink">
            <span className="font-mono text-sm text-cobalt">{String(i + 1).padStart(2, "0")}</span>
            <span>
              <h2 className="text-xl font-bold leading-snug group-hover:text-cobalt">{g.title}</h2>
              <p className="mt-2 text-[15px] text-ink-2">{g.summary}</p>
              <p className="mt-3 font-mono text-[11px] uppercase tracking-[.12em] text-ink-3">{g.readMins} min read</p>
            </span>
          </Link>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
