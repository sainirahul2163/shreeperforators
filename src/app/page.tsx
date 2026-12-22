import Link from "next/link";
import type { Metadata } from "next";
import { HeroDrawing } from "@/components/HeroDrawing";
import { PerfArt } from "@/components/PerfArt";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { WaIcon } from "@/components/ActionBar";
import { products } from "@/content/products";
import { industries } from "@/content/industries";
import { locations } from "@/content/locations";
import { guides } from "@/content/guides";
import { company, limits, timeline, waLink } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Metal Sheet Perforators & Perforated Sheet Manufacturer, Pune",
  absoluteTitle: true,
  description:
    "Shree Perforators, Pune: perforated sheets in MS, SS, aluminium & GI up to 12 mm, laser cutting up to 14 mm, expanded metal and wire mesh. Get a quote today.",
  path: "/",
  keywords: ["metal sheet perforators", "perforated sheet manufacturer in Pune", "metal perforated sheets", "perforators Pune", "perforated sheet Talawade", "laser cutting Pune"],
});

const homeFaqs = [
  { q: "Are you a manufacturer or a trader?", a: "A manufacturer. We perforate, laser cut, shear, bend, level and finish at our own plant in Talawade, Pune. The Jai Shree Group has made wire mesh since 1970 and perforated sheets since 1980." },
  { q: "What is the maximum thickness and sheet size?", a: `We punch plate up to ${limits.maxPerforationThicknessMm} mm and laser cut up to ${limits.maxLaserThicknessMm} mm. The largest sheet we handle is ${limits.maxSheetMm.w} × ${limits.maxSheetMm.l} mm.` },
  { q: "Which metals do you work with?", a: "Mild steel, stainless steel, aluminium, galvanised steel, copper, brass and titanium, plus PVC and PP sheet for perforation." },
  { q: "How do I get a quote?", a: "Use the quote builder on this site, or WhatsApp a drawing or photo with the material, thickness and quantity. You can also call us." },
  { q: "Do you supply outside Pune?", a: "Yes. We supply Mumbai, Thane, Navi Mumbai, Nashik and other parts of India." },
];

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-line">
        <div className="grid-paper absolute inset-0 opacity-70" aria-hidden />
        <div className="wrap relative grid items-center gap-10 py-14 md:py-20 lg:grid-cols-[1.05fr_1fr]">
          <div className="reveal">
            <p className="eyebrow">Talawade, Pune · {company.certification} group · Since 1970</p>
            <h1 className="mt-5 text-[2.6rem] font-extrabold leading-[0.98] md:text-[4.4rem]">
              Metal sheet <span className="relative whitespace-nowrap text-cobalt">perforators<svg className="absolute -bottom-2 left-0 h-3 w-full" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden>{Array.from({ length: 20 }, (_, i) => <circle key={i} cx={5 + i * 10} cy={6} r={2.4} fill="#f5c518" />)}</svg></span>
              <span className="mt-3 block text-[1.35rem] font-semibold leading-snug text-ink-2 md:text-[1.75rem]" style={{ fontStretch: "100%", letterSpacing: "-0.005em" }}>and perforated sheet manufacturer in Pune</span>
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-2">
              Perforated sheets in any metal up to {limits.maxPerforationThicknessMm} mm, fibre laser cutting up to {limits.maxLaserThicknessMm} mm, expanded metal, wire mesh and cable trays. Punched, cut, levelled and finished in our own plant, then delivered across Maharashtra and India.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/get-a-quote" className="btn btn-primary" data-lead="hero-quote">Get a quote in 60 seconds →</Link>
              <a href={waLink()} target="_blank" rel="noopener" className="btn btn-ghost" data-lead="hero-whatsapp"><WaIcon className="h-5 w-5 text-wa" /> WhatsApp a drawing</a>
            </div>
            <dl className="mt-10 grid max-w-xl grid-cols-3 border-y border-line">
              {[
                [`${limits.maxPerforationThicknessMm}`, "mm", "Max punching"],
                [`${limits.maxLaserThicknessMm}`, "mm", "Max laser"],
                ["2.2×4", "m", "Max sheet"],
              ].map(([v, u, l]) => (
                <div key={l} className="border-r border-line py-4 pr-3 last:border-r-0 [&:not(:first-child)]:pl-4">
                  <dt className="font-mono text-[10.5px] uppercase tracking-[.12em] text-ink-3">{l}</dt>
                  <dd className="mt-1 font-mono text-3xl font-semibold tabular-nums">{v}<span className="ml-1 text-sm text-ink-3">{u}</span></dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="reveal [animation-delay:.15s]">
            <HeroDrawing />
          </div>
        </div>
      </section>

      {/* TICKER */}
      <div className="overflow-hidden border-b border-line bg-ink py-3 text-paper" aria-hidden>
        <div className="marquee font-mono text-[12px] uppercase tracking-[.18em]">
          {[0, 1].map((k) => (
            <span key={k} className="flex gap-12">
              {["Round", "Square", "Slotted", "Hexagonal", "Decorative", "Expanded", "Laser cut", "Turret punched", "Levelled flat", "Coil to coil"].map((t) => (
                <span key={t} className="flex items-center gap-12">{t}<span className="text-signal">●</span></span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* PRODUCTS INDEX */}
      <section className="wrap mt-20 md:mt-28" aria-labelledby="prod-h">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Product index</p>
            <h2 id="prod-h" className="mt-3 max-w-2xl text-3xl font-extrabold md:text-5xl">Everything with holes in it, made in one plant</h2>
          </div>
          <Link href="/products" className="btn btn-ghost">All {products.length} products →</Link>
        </div>
        <ol className="mt-10 border-t border-ink">
          {products.slice(0, 10).map((p, i) => (
            <li key={p.slug} className="border-b border-line">
              <Link href={`/products/${p.slug}`} className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-4 py-5 md:grid-cols-[3.5rem_1.1fr_1.4fr_7rem_auto] md:gap-8">
                <span className="font-mono text-sm text-ink-3">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-lg font-bold transition-colors group-hover:text-cobalt md:text-xl" style={{ fontStretch: "112%" }}>{p.name}</span>
                <span className="hidden text-[15px] text-ink-2 md:block">{p.short}</span>
                <span className="hidden h-14 overflow-hidden border border-line md:block"><PerfArt art={p.art} className="h-full w-full transition-transform duration-500 group-hover:scale-110" /></span>
                <span className="font-mono text-cobalt transition-transform group-hover:translate-x-1" aria-hidden>→</span>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      {/* HOW TO ORDER + CALC */}
      <section className="mt-24 border-y border-line bg-paper-2">
        <div className="wrap grid gap-12 py-16 md:py-20 lg:grid-cols-2">
          <div>
            <p className="eyebrow">How ordering works</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">From drawing to dispatch, in three steps</h2>
            <ol className="mt-8 space-y-6">
              {[
                ["Send the spec", "Material, thickness, hole, pitch, sheet size and quantity. Or a drawing, a sample photo, or just what the sheet has to do."],
                ["Get feasibility and a price", "We check it against our tooling and limits, suggest changes if something can't be punched, and quote."],
                ["We make, level and dispatch", "Punched or laser cut, levelled flat, finished as asked and delivered to your site."],
              ].map(([t, d], i) => (
                <li key={t} className="grid grid-cols-[3rem_1fr] gap-4">
                  <span className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink font-mono font-semibold">{i + 1}</span>
                  <div><h3 className="text-lg font-bold">{t}</h3><p className="mt-1 text-ink-2">{d}</p></div>
                </li>
              ))}
            </ol>
          </div>
          <div className="plate tick flex flex-col justify-between p-8">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[.14em] text-cobalt">Free tool</p>
              <h3 className="mt-2 text-2xl font-extrabold">Open area & weight calculator</h3>
              <p className="mt-3 text-ink-2">Enter hole, pitch, thickness and metal. Get open area, kg/m², sheet weight and hole count, and see straight away whether it can be punched or needs laser cutting.</p>
            </div>
            <div className="mt-6 grid grid-cols-3 gap-px border border-line bg-line font-mono">
              {[["Ø5 / P8", "60° stag."], ["35.4%", "open area"], ["10.24", "kg/m² SS 2 mm"]].map(([a, b]) => (
                <div key={b} className="bg-card p-3"><div className="text-lg font-semibold">{a}</div><div className="text-[11px] text-ink-3">{b}</div></div>
              ))}
            </div>
            <Link href="/tools/perforated-sheet-calculator" className="btn btn-ink mt-6 self-start">Open the calculator →</Link>
          </div>
        </div>
      </section>

      {/* INDUSTRIES */}
      <section className="wrap mt-24" aria-labelledby="ind-h">
        <p className="eyebrow">Industries</p>
        <h2 id="ind-h" className="mt-3 max-w-2xl text-3xl font-extrabold md:text-5xl">Where our sheets end up</h2>
        <div className="mt-10 grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {industries.map((ind) => (
            <Link key={ind.slug} href={`/industries/${ind.slug}`} className="group relative bg-card p-6 transition-colors hover:bg-paper">
              <div className="mb-5 h-20 overflow-hidden border border-line"><PerfArt art={ind.art} variant="steel" className="h-full w-full opacity-90 transition-transform duration-500 group-hover:scale-110" /></div>
              <h3 className="text-lg font-bold group-hover:text-cobalt">{ind.name}</h3>
              <p className="mt-1 line-clamp-2 text-[14px] text-ink-2">{ind.uses.map((u) => u.title).join(" · ")}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* WHY / IN-HOUSE */}
      <section className="wrap mt-24 grid gap-12 lg:grid-cols-[1fr_1.2fr]">
        <div>
          <p className="eyebrow">Why buy from the plant</p>
          <h2 className="mt-3 text-3xl font-extrabold md:text-4xl">One roof. One drawing. Flat sheets.</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-ink-2">
            The group is 100% privately owned with zero debt and keeps raw material in stock. That is what lets us take one-off and special jobs, not just tonnage, and keep every step in-house.
          </p>
        </div>
        <ul className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {[
            ["CNC perforation", "Multi-perforation and coil-to-coil lines for long runs."],
            ["CNC turret punching", "Any layout, plain margins, mixed shapes."],
            ["Fibre laser cutting", "Up to 14 mm, no minimum hole."],
            ["Shearing and bending", "Cut to size and formed in-house."],
            ["Precision levelling", "Bow and warpage control on every order."],
            ["Finishing", "Painting, polishing, electroplating, powder coating."],
            ["Dies and tools", "Special dies, tools and machines developed in-house."],
            [company.certification, "Group certified quality management."],
          ].map(([t, d]) => (
            <li key={t} className="bg-card p-5">
              <h3 className="flex items-center gap-2 font-bold"><span className="h-2 w-2 rounded-full bg-cobalt" />{t}</h3>
              <p className="mt-1 text-[14px] text-ink-2">{d}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* STORY */}
      <section className="mt-24 bg-ink text-paper">
        <div className="wrap grid gap-12 py-20 lg:grid-cols-[1fr_1.3fr]">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.16em] text-signal">Our story</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">Three generations of making holes in metal</h2>
            <p className="mt-5 max-w-md text-paper/70">From a wire mesh business in Delhi in 1970 to CNC perforation and fibre lasers in Talawade. Same family, same motto: {company.groupMotto}.</p>
            <Link href="/about" className="btn mt-8 border border-paper/30 text-paper hover:bg-paper/10">Read our story →</Link>
          </div>
          <ol className="relative border-l border-paper/20 pl-8">
            {timeline.map((t) => (
              <li key={t.year + t.text} className="relative pb-7 last:pb-0">
                <span className="absolute -left-[37px] top-1.5 h-[11px] w-[11px] rounded-full border-2 border-signal bg-ink" />
                <p className="font-mono text-sm text-signal">{t.year}</p>
                <p className="mt-1 text-paper/85">{t.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* GUIDES */}
      <section className="wrap mt-24" aria-labelledby="guides-h">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="eyebrow">Buyer guides</p>
            <h2 id="guides-h" className="mt-3 text-3xl font-extrabold md:text-4xl">Specify it right the first time</h2>
          </div>
          <Link href="/guides" className="btn btn-ghost">All guides →</Link>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {guides.slice(0, 3).map((g) => (
            <Link key={g.slug} href={`/guides/${g.slug}`} className="plate group p-6 transition hover:border-ink">
              <p className="font-mono text-[11px] uppercase tracking-[.12em] text-ink-3">{g.readMins} min read</p>
              <h3 className="mt-3 text-xl font-bold leading-snug group-hover:text-cobalt">{g.title}</h3>
              <p className="mt-2 text-[15px] text-ink-2">{g.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* LOCATIONS */}
      <section className="wrap mt-24">
        <div className="plate grid gap-8 p-8 md:grid-cols-[1fr_1.5fr] md:p-10">
          <div>
            <p className="eyebrow">Where we supply</p>
            <h2 className="mt-3 text-2xl font-extrabold md:text-3xl">Made in Talawade. Delivered across Maharashtra and India.</h2>
          </div>
          <ul className="flex flex-wrap content-start gap-2">
            {locations.map((l) => (
              <li key={l.slug}><Link href={`/locations/${l.slug}`} className="inline-block border border-line-2 px-4 py-2 text-[15px] font-semibold hover:border-cobalt hover:text-cobalt">Perforated sheets in {l.city}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap"><Faq faqs={homeFaqs} /></div>
      <CtaBand />
    </>
  );
}
