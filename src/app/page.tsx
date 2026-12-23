import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { CtaBand } from "@/components/CtaBand";
import { Faq } from "@/components/Faq";
import { WaIcon } from "@/components/ActionBar";
import { Photo } from "@/components/Photo";
import { ProductIndex } from "@/components/ProductIndex";
import { PatternSpecimen, specLabel, specimenOA } from "@/components/PatternSpecimen";
import { VideoPlayer } from "@/components/VideoPlayer";
import { HeroVideo } from "@/components/HeroVideo";
import { QuickQuote } from "@/components/QuickQuote";
import { Feasibility } from "@/components/Feasibility";
import { products } from "@/content/products";
import { industries } from "@/content/industries";
import { locations } from "@/content/locations";
import { guides } from "@/content/guides";
import { photos, productMedia, industryMedia, FACTORY_VIDEO, type PhotoKey } from "@/content/media";
import { company, limits, timeline, waLink, primaryPhone } from "@/lib/site";
import { buildMetadata } from "@/lib/seo";
import type { PerfInput } from "@/lib/perf";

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

const base = { slotL: 0, pl: 0, t: 1.5, mat: "ms", sw: 1000, sl: 1000 };
const specimens: { name: string; spec: PerfInput }[] = [
  { name: "Round, staggered", spec: { ...base, shape: "round", layout: "60", d: 5, p: 8 } },
  { name: "Round, straight", spec: { ...base, shape: "round", layout: "90", d: 10, p: 15 } },
  { name: "Fine round", spec: { ...base, shape: "round", layout: "60", d: 2, p: 3.5 } },
  { name: "Square, straight", spec: { ...base, shape: "square", layout: "90", d: 10, p: 14 } },
  { name: "Slotted", spec: { ...base, shape: "slot", layout: "90", d: 4, slotL: 20, p: 8, pl: 26 } },
  { name: "Hexagonal", spec: { ...base, shape: "hex", layout: "60", d: 10, p: 12 } },
  { name: "Round, 45°", spec: { ...base, shape: "round", layout: "45", d: 6, p: 10 } },
  { name: "Large round", spec: { ...base, shape: "round", layout: "60", d: 16, p: 22 } },
];

const capabilities: { k: PhotoKey; n: string; t: string; d: string; href: string; span: string }[] = [
  { k: "turretWide", n: "01", t: "CNC turret punching", d: "Any layout, plain margins, mixed shapes on one sheet.", href: "/products/cnc-turret-punching", span: "md:col-span-4 md:row-span-2" },
  { k: "laser", n: "02", t: "Fibre laser cutting", d: `Up to ${limits.maxLaserThicknessMm} mm. No minimum hole.`, href: "/products/laser-cutting", span: "md:col-span-2" },
  { k: "emStack", n: "03", t: "Expanded metal", d: `Diamond and hex mesh up to ${limits.maxExpandedThicknessMm} mm.`, href: "/products/expanded-metal", span: "md:col-span-2" },
  { k: "leveling", n: "04", t: "Precision levelling", d: "Bow and warpage taken out before dispatch.", href: "/products/sheet-leveling", span: "md:col-span-3" },
  { k: "trayWide", n: "05", t: "Fabricated parts", d: "Cable trays, screens and custom perforated parts.", href: "/products/perforated-cable-tray", span: "md:col-span-3" },
];

const industryLayout: { slug: string; span: string }[] = [
  { slug: "architecture-construction", span: "md:col-span-2 md:row-span-2" },
  { slug: "automotive", span: "" },
  { slug: "appliances", span: "" },
  { slug: "fabrication-engineering", span: "md:col-span-2" },
  { slug: "acoustics", span: "" },
  { slug: "filtration", span: "" },
  { slug: "food-pharma", span: "" },
  { slug: "furniture", span: "" },
];

export default function Home() {
  const indexItems = products.slice(0, 10).map((p) => {
    const k = productMedia[p.slug]?.hero;
    return { slug: p.slug, name: p.name, short: p.short, category: p.category, art: p.art, img: k ? photos[k].src : undefined };
  });

  return (
    <>
      {/* ───────── HERO ───────── */}
      <section className="on-dark relative -mt-[var(--hh)] flex min-h-[calc(100svh-60px)] flex-col overflow-hidden bg-ink text-white md:min-h-[100svh] lg:block">
        <div className="absolute inset-0">
          <HeroVideo poster={photos.hero.src} posterAlt={photos.hero.alt} src={FACTORY_VIDEO} start={12} end={28} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-ink/95 via-ink/75 to-ink/45 lg:via-ink/70 lg:to-ink/35" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/20 to-ink/50 lg:via-transparent lg:to-ink/40" />

        <div className="wrap relative grid flex-1 content-center gap-12 pb-8 pt-[calc(var(--hh)+24px)] sm:pb-12 lg:min-h-[100svh] lg:grid-cols-[1.2fr_minmax(360px,430px)] lg:items-center lg:pb-44 lg:pt-[calc(var(--hh)+40px)]">
          <div className="min-w-0">
            <p className="rise text-[11px] font-semibold uppercase tracking-[.16em] text-signal sm:text-[13px] sm:tracking-[.18em]">{company.tagline.replace(/·/g, "•")}</p>
            <h1 className="mt-4 sm:mt-5">
              <span className="rise d1 block text-[2.35rem] font-bold leading-[1.04] tracking-[-0.03em] min-[400px]:text-[2.6rem] sm:text-[3.2rem] lg:text-[clamp(3.4rem,5.6vw,5rem)] lg:leading-[1.02]">Metal Sheet Perforators</span>
              <span className="rise d2 mt-2.5 block text-[1.1rem] font-medium leading-snug text-white/85 sm:mt-3 sm:text-[1.35rem] md:text-[1.75rem]">&amp; perforated sheet manufacturer in Pune</span>
            </h1>
            <p className="rise d3 mt-4 max-w-xl text-[15px] leading-relaxed text-white/70 sm:hidden">
              Perforated sheets up to {limits.maxPerforationThicknessMm} mm, laser cutting up to {limits.maxLaserThicknessMm} mm, expanded metal and wire mesh, made in our Talawade plant.
            </p>
            <p className="rise d3 mt-6 hidden max-w-xl text-[17px] leading-relaxed text-white/70 sm:block">
              Perforated sheets in MS, SS, aluminium and GI up to {limits.maxPerforationThicknessMm} mm, fibre laser cutting up to {limits.maxLaserThicknessMm} mm, expanded metal and wire mesh. Punched, cut, levelled and finished in one plant at Talawade, part of the {company.group}, perforating since 1980.
            </p>
            <div className="rise d4 mt-5 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-wrap sm:gap-3">
              <a href={`tel:${primaryPhone.tel}`} className="btn btn-glass px-3 sm:px-6" data-lead="hero-call">
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>
                <span className="sm:hidden">Call now</span><span className="hidden sm:inline">{primaryPhone.display}</span>
              </a>
              <a href={waLink()} target="_blank" rel="noopener" className="btn btn-glass px-3 sm:px-6" data-lead="hero-whatsapp"><WaIcon className="h-5 w-5 shrink-0 text-[#4ade80]" /> <span className="sm:hidden">WhatsApp</span><span className="hidden sm:inline">WhatsApp a drawing</span></a>
            </div>
            <ul className="rise d5 mt-5 flex flex-wrap gap-x-4 gap-y-2 text-[13px] text-white/75 sm:mt-10 sm:gap-x-7 sm:gap-y-3 sm:text-[14px]">
              {[company.certification + " certified", "Manufacturer, not a trader", "Supplying across India"].map((t) => (
                <li key={t} className="flex items-center gap-1.5 sm:gap-2"><svg viewBox="0 0 20 20" className="h-4 w-4 shrink-0 text-signal" fill="currentColor" aria-hidden><path d="M8 13.6 4.4 10l-1.4 1.4L8 16.4l9-9-1.4-1.4z" /></svg>{t}</li>
              ))}
            </ul>
          </div>
          <div className="rise d3 hidden lg:block" id="quick-quote"><QuickQuote /></div>
        </div>

        <div className="relative border-t border-white/10 bg-ink/50 backdrop-blur-md lg:absolute lg:inset-x-0 lg:bottom-0">
          <dl className="wrap grid grid-cols-2 md:grid-cols-4">
            {[
              [`${limits.maxPerforationThicknessMm} mm`, "CNC punching, max thickness", "Max punching"],
              [`${limits.maxLaserThicknessMm} mm`, "Fibre laser, max thickness", "Max laser cutting"],
              [`${limits.maxSheetMm.w} × ${limits.maxSheetMm.l}`, "Largest sheet, mm", "Largest sheet, mm"],
              ["Since 1980", "Making perforated sheets", "Perforating"],
            ].map(([v, l, m], i) => (
              <div key={l} className={`min-w-0 py-2.5 sm:py-5 ${i % 2 ? "border-l border-white/10 pl-4 sm:pl-6" : ""} ${i >= 2 ? "border-t border-white/10 md:border-t-0" : ""} ${i === 2 ? "md:border-l md:pl-6" : ""}`}>
                <dd className="whitespace-nowrap text-[1.1rem] font-bold leading-tight tabular-nums sm:text-[1.35rem] lg:text-[1.6rem]">{v}</dd>
                <dt className="mt-0.5 text-[12px] leading-tight text-white/55 sm:text-[13px]"><span className="sm:hidden">{m}</span><span className="hidden sm:inline">{l}</span></dt>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Quick quote on phones and tablets, right under the hero */}
      <section className="bg-ink px-0 pb-10 pt-8 lg:hidden" aria-label="Quick quote">
        <div className="wrap max-w-xl scroll-mt-[calc(var(--hh)+12px)]" id="quick-quote-m"><QuickQuote /></div>
      </section>

      {/* ───────── MARQUEE ───────── */}
      <div className="overflow-hidden border-b border-line bg-card py-5 md:py-6" aria-hidden>
        <div className="marquee marquee-slow items-center">
          {[0, 1].map((k) => (
            <span key={k} className="flex items-center">
              {["CNC perforation", "Turret punching", "Fibre laser cutting", "Expanded metal", "Precision levelling", "Shearing & bending", "Powder coating", "Wire mesh", "Cable trays"].map((t, i) => (
                <span key={t} className="flex items-center">
                  <span className={`px-7 text-[1.25rem] font-semibold leading-none md:text-[1.6rem] ${i % 2 ? "text-ink-3" : "text-ink"}`} style={{ letterSpacing: "-0.02em" }}>{t}</span>
                  <span className="h-2 w-2 shrink-0 rounded-full bg-cobalt" />
                </span>
              ))}
            </span>
          ))}
        </div>
      </div>

      {/* ───────── WHO WE ARE ───────── */}
      <section className="wrap mt-24 md:mt-36">
        <div className="grid gap-14 lg:grid-cols-[1.35fr_1fr]">
          <div>
            <p className="label" data-reveal><span>Who we are</span></p>
            <p className="mt-8 text-[1.75rem] font-semibold leading-[1.15] md:text-[2.75rem]" style={{ letterSpacing: "-0.025em" }} data-reveal>
              One family has been putting holes in metal <span className="serif text-cobalt">since 1980.</span> Today our Pune plant punches plate up to {limits.maxPerforationThicknessMm} mm, laser cuts up to {limits.maxLaserThicknessMm} mm and <span className="serif">levels every sheet flat</span> before it leaves.
            </p>
            <div className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4" data-reveal>
              {[["1970", "Group founded, wire mesh"], ["1980", "Perforation begins"], ["1997", "Talawade, Pune unit"], ["2015", "Fibre laser added"]].map(([y, t]) => (
                <div key={y} className="bg-card p-5">
                  <p className="font-mono text-2xl font-semibold text-ink">{y}</p>
                  <p className="mt-1 text-[13.5px] leading-snug text-ink-2">{t}</p>
                </div>
              ))}
            </div>
            <Link href="/about" className="btn btn-ghost mt-8" data-reveal>Our story <span aria-hidden>→</span></Link>
          </div>
          <div className="relative min-h-[460px]">
            <div data-reveal="clip" className="absolute right-0 top-0 h-[72%] w-[86%]"><Photo k="laser" caption sizes="(min-width: 1024px) 34vw, 86vw" className="h-full w-full" /></div>
            <div data-reveal="clip" style={{ ["--delay" as string]: ".15s" }} className="absolute bottom-0 left-0 h-[46%] w-[58%] ring-8 ring-paper"><Photo k="roundBlank" caption sizes="(min-width: 1024px) 24vw, 58vw" className="h-full w-full" /></div>
          </div>
        </div>
      </section>

      {/* ───────── PRODUCTS ───────── */}
      <section className="wrap mt-28 md:mt-40" aria-labelledby="prod-h">
        <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="label"><span>Product index</span></p>
            <h2 id="prod-h" className="display-lg mt-5 max-w-3xl">Everything with holes in it, <span className="serif text-ink-2">made under one roof.</span></h2>
          </div>
          <Link href="/products" className="btn btn-ink">All {products.length} products <span className="arr">→</span></Link>
        </div>
        <div className="mt-12" data-reveal><ProductIndex items={indexItems} /></div>
      </section>

      {/* ───────── CAPABILITIES BENTO ───────── */}
      <section className="wrap mt-28 md:mt-40" aria-labelledby="cap-h">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end" data-reveal>
          <div>
            <p className="label"><span>In-house processes</span></p>
            <h2 id="cap-h" className="display-lg mt-5">One plant. <span className="serif">Every step.</span></h2>
          </div>
          <p className="max-w-md text-[17px] leading-relaxed text-ink-2 md:justify-self-end">Perforating, cutting, shearing, bending, levelling and finishing all happen here. That is why we can take one-off and special jobs, not just tonnage.</p>
        </div>
        <div className="mt-12 grid auto-rows-[260px] gap-4 md:grid-cols-6 md:auto-rows-[240px]">
          {capabilities.map((c, i) => (
            <Link key={c.t} href={c.href} data-reveal="clip" style={{ ["--delay" as string]: `${i * 0.08}s` }} className={`group relative overflow-hidden rounded-[18px] ${c.span}`}>
              <Photo k={c.k} sizes="(min-width: 768px) 60vw, 100vw" className="!absolute inset-0 !rounded-none" />
              <span className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <span className="absolute right-5 top-5 grid h-10 w-10 place-items-center rounded-full bg-white/10 text-white backdrop-blur-md transition-all duration-500 group-hover:rotate-[-45deg] group-hover:bg-cobalt">→</span>
              <span className="absolute inset-x-5 bottom-5 text-white">
                <span className="block text-2xl font-bold md:text-[1.7rem]" style={{ letterSpacing: "-0.03em" }}>{c.t}</span>
                <span className="mt-1 block max-w-sm text-[14.5px] text-white/70">{c.d}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* ───────── PATTERN LIBRARY ───────── */}
      <section className="on-dark relative mt-28 overflow-hidden bg-ink py-24 text-white md:mt-40 md:py-32" aria-labelledby="pat-h">
        <div className="holes-light absolute inset-0" aria-hidden />
        <div className="wrap relative">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end" data-reveal>
            <div>
              <p className="label"><span>Pattern library</span></p>
              <h2 id="pat-h" className="display-lg mt-5">Pick a pattern. <span className="serif text-white/60">See the open area.</span></h2>
            </div>
            <p className="max-w-md text-[17px] leading-relaxed text-white/65 md:justify-self-end">Each swatch is drawn to scale from its hole size and pitch, over a 100 mm square. The open area is calculated, not guessed. Need something else? Any pitch our tooling allows, or laser cut.</p>
          </div>
          <ul className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-4">
            {specimens.map((s, i) => (
              <li key={s.name} data-reveal style={{ ["--delay" as string]: `${(i % 4) * 0.07}s` }} className="group">
                <div className="relative aspect-square overflow-hidden rounded-[16px] ring-1 ring-white/10">
                  <PatternSpecimen spec={s.spec} id={`h${i}`} className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.6]" />
                  <span className="absolute right-3 top-3 rounded-full bg-ink/80 px-2.5 py-1 font-mono text-[11px] text-signal backdrop-blur">{specimenOA(s.spec).toFixed(1)}% open</span>
                </div>
                <p className="mt-3 font-semibold">{s.name}</p>
                <p className="font-mono text-[12px] text-white/50">{specLabel(s.spec)}</p>
              </li>
            ))}
          </ul>
          <div className="mt-14 flex flex-col items-start justify-between gap-6 rounded-[18px] border border-white/10 bg-white/[.04] p-6 md:flex-row md:items-center md:p-8" data-reveal>
            <div>
              <p className="text-xl font-bold md:text-2xl">Open area & weight calculator</p>
              <p className="mt-1 max-w-xl text-white/60">Enter hole, pitch, thickness and metal. Get open area, kg/m², sheet weight and hole count, and whether it can be punched or needs laser.</p>
            </div>
            <Link href="/tools/perforated-sheet-calculator" className="btn btn-light shrink-0">Open the calculator <span className="arr !bg-ink/10">→</span></Link>
          </div>
        </div>
      </section>

      {/* ───────── FEASIBILITY ───────── */}
      <section className="wrap mt-28 md:mt-36" aria-labelledby="feas-h">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end" data-reveal>
          <div>
            <p className="label">Free check</p>
            <h2 id="feas-h" className="display-lg mt-4">Can you make it? <span className="serif">Find out in ten seconds.</span></h2>
          </div>
          <p className="max-w-md text-[17px] leading-relaxed text-ink-2 md:justify-self-end">Enter the metal, thickness and smallest hole. We tell you straight away whether it can be punched, needs laser cutting, or is outside what our machines take.</p>
        </div>
        <div className="plate mt-10 p-6 md:p-8" data-reveal><Feasibility /></div>
      </section>

      {/* ───────── HOW ORDERING WORKS ───────── */}
      <section className="wrap mt-28 md:mt-40" aria-labelledby="how-h">
        <div data-reveal>
          <p className="label"><span>How ordering works</span></p>
          <h2 id="how-h" className="display-lg mt-5 max-w-3xl">Drawing to dispatch <span className="serif">in three steps.</span></h2>
        </div>
        <ol className="mt-14 grid gap-4 md:grid-cols-3">
          {[
            ["Send the spec", "Material, thickness, hole, pitch, sheet size and quantity. Or a drawing, a sample photo, or just what the sheet has to do."],
            ["Get feasibility and a price", "We check it against our tooling and limits, suggest changes if something can't be punched, and quote."],
            ["We make, level and dispatch", "Punched or laser cut, levelled flat, finished as asked and delivered to your site."],
          ].map(([t, d], i) => (
            <li key={t} data-reveal style={{ ["--delay" as string]: `${i * 0.1}s` }} className="plate relative overflow-hidden p-7 md:p-8">
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-cobalt-soft text-xl font-bold text-cobalt">{i + 1}</span>
              <h3 className="mt-6 text-xl font-bold">{t}</h3>
              <p className="mt-2 leading-relaxed text-ink-2">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ───────── INDUSTRIES ───────── */}
      <section className="on-dark mt-28 bg-ink py-24 text-white md:mt-40 md:py-32" aria-labelledby="ind-h">
        <div className="wrap">
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end" data-reveal>
            <div>
              <p className="label"><span>Industries</span></p>
              <h2 id="ind-h" className="display-lg mt-5">Where our sheets <span className="serif">end up.</span></h2>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/65">From car exhausts to building facades, washing machine drums to grain screens. Eight industries buy from us for one reason: the holes are exactly where the drawing says.</p>
            </div>
            <Link href="/industries" className="btn btn-glass justify-self-start md:justify-self-end">All industries <span className="arr" aria-hidden>→</span></Link>
          </div>
        </div>

        {/* phones: swipeable cards; tablets and up: bento grid */}
        <div className="mt-12 md:mx-auto md:max-w-[1320px] md:px-10">
          <ul className="flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-4 [scrollbar-width:none] md:grid md:grid-flow-dense md:grid-cols-4 md:auto-rows-[230px] md:gap-4 md:overflow-visible md:px-0 md:pb-0 lg:auto-rows-[270px] [&::-webkit-scrollbar]:hidden">
            {industryLayout.map(({ slug, span }, i) => {
              const ind = industries.find((x) => x.slug === slug);
              if (!ind) return null;
              const big = span.includes("row-span-2");
              return (
                <li key={slug} className={`w-[78vw] max-w-[340px] shrink-0 snap-start md:w-auto md:max-w-none ${span}`} data-reveal style={{ ["--delay" as string]: `${(i % 4) * 0.06}s` }}>
                  <Link href={`/industries/${slug}`} className="group relative block h-[420px] overflow-hidden rounded-[20px] bg-graphite md:h-full">
                    <Photo k={industryMedia[slug] ?? "ps1"} sizes={big ? "(min-width: 768px) 50vw, 80vw" : "(min-width: 768px) 25vw, 80vw"} className="!absolute inset-0 !rounded-none" imgClassName="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.06]" />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-black/0" />
                    <span className="absolute left-5 top-5 rounded-full border border-white/25 bg-black/30 px-3 py-1 text-[11px] font-semibold uppercase tracking-[.12em] text-white/85 backdrop-blur-md">{photos[industryMedia[slug] ?? "ps1"].caption}</span>
                    <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4">
                      <span className="min-w-0">
                        <span className={`block font-bold leading-tight ${big ? "text-[1.6rem] md:text-[2.1rem]" : "text-[1.35rem]"}`}>{ind.name}</span>
                        <span className="mt-2 block text-[13.5px] leading-snug text-white/70">{ind.uses.slice(0, big ? 3 : 2).map((u) => u.title).join(" · ")}</span>
                      </span>
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white/15 backdrop-blur-md transition-colors duration-300 group-hover:bg-cobalt" aria-hidden>→</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 px-5 text-[12px] text-white/40 md:px-0">Scene photos: Unsplash, under the Unsplash License. They show where perforated metal is used, not our own jobs.</p>
        </div>
      </section>

      {/* ───────── INSIDE THE PLANT ───────── */}
      <section className="wrap mt-28 md:mt-40" aria-labelledby="vid-h">
        <div className="grid gap-6 md:grid-cols-[1fr_1fr] md:items-end" data-reveal>
          <div>
            <p className="label"><span>Inside the group</span></p>
            <h2 id="vid-h" className="display-lg mt-5">See how it&apos;s <span className="serif">made.</span></h2>
          </div>
          <p className="max-w-md text-[17px] leading-relaxed text-ink-2 md:justify-self-end">A short film from the {company.group}: perforation lines, expanded metal and wire mesh, in the family&apos;s own plants.</p>
        </div>
        <div className="mt-12" data-reveal="clip">
          <VideoPlayer src={FACTORY_VIDEO} poster={photos.unit1.src} label={`${company.group} · plant film`} />
        </div>
      </section>

      {/* ───────── STORY ───────── */}
      <section className="on-dark relative mt-28 overflow-hidden bg-graphite text-white md:mt-40">
        <div className="absolute inset-0 opacity-30"><Image src={photos.plant.src} alt="" fill sizes="100vw" className="object-cover" /></div>
        <div className="absolute inset-0 bg-gradient-to-b from-graphite via-graphite/90 to-graphite" />
        <div className="grain" aria-hidden />
        <div className="wrap relative py-24 md:py-32">
          <div className="grid gap-8 md:grid-cols-[1.2fr_1fr] md:items-end" data-reveal>
            <div>
              <p className="label"><span>Our story</span></p>
              <h2 className="display-lg mt-5">Three generations <span className="serif text-white/60">of making holes in metal.</span></h2>
            </div>
            <p className="max-w-md text-white/65 md:justify-self-end">From a wire mesh business in Delhi in 1970 to CNC perforation and fibre lasers in Talawade. Same family, same motto: <span className="serif text-white">{company.groupMotto}.</span></p>
          </div>
          <ol className="mt-16 grid gap-px overflow-hidden rounded-[18px] border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
            {timeline.map((t, i) => (
              <li key={t.year + t.text} data-reveal style={{ ["--delay" as string]: `${(i % 4) * 0.07}s` }} className="bg-graphite/95 p-6 md:p-7">
                <p className="font-mono text-[1.65rem] font-semibold text-signal">{t.year}</p>
                <p className="mt-3 text-[15px] leading-relaxed text-white/75">{t.text}</p>
              </li>
            ))}
          </ol>
          <Link href="/about" className="btn btn-glass mt-10">Read our story <span className="arr">→</span></Link>
        </div>
      </section>

      {/* ───────── GALLERY STRIP ───────── */}
      <section className="mt-28 md:mt-40" aria-labelledby="gal-h">
        <div className="wrap flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="label"><span>Gallery</span></p>
            <h2 id="gal-h" className="display-lg mt-5">Real sheets. <span className="serif">Real machines.</span></h2>
          </div>
          <Link href="/gallery" className="btn btn-ink">Open the gallery <span className="arr">→</span></Link>
        </div>
        <div className="mt-12 overflow-hidden" aria-hidden>
          <div className="marquee gap-4 [animation-duration:70s] hover:[animation-play-state:paused]">
            {[0, 1].map((r) => (
              <span key={r} className="flex gap-4 pr-4">
                {(["turret1", "ps1", "emCeiling", "dimple", "unit2", "ps2", "louver", "laser1", "em1", "steps", "ps3", "trayCnc"] as PhotoKey[]).map((k) => (
                  <span key={k} className="relative h-[240px] w-[320px] shrink-0 md:h-[300px] md:w-[400px]"><Photo k={k} caption sizes="400px" className="h-full w-full" /></span>
                ))}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── GUIDES + LOCATIONS ───────── */}
      <section className="wrap mt-28 grid gap-14 md:mt-40 lg:grid-cols-[1.5fr_1fr]">
        <div>
          <div className="flex flex-wrap items-end justify-between gap-6" data-reveal>
            <div>
              <p className="label"><span>Buyer guides</span></p>
              <h2 className="display-md mt-5">Specify it right <span className="serif">the first time.</span></h2>
            </div>
            <Link href="/guides" className="link-u font-semibold">All guides →</Link>
          </div>
          <div className="mt-10 border-t border-ink/80">
            {guides.slice(0, 4).map((g) => (
              <Link key={g.slug} href={`/guides/${g.slug}`} data-reveal className="group grid grid-cols-[1fr_auto] items-center gap-6 border-b border-line py-6">
                <span>
                  <span className="block text-xl font-bold leading-snug transition-colors group-hover:text-cobalt">{g.title}</span>
                  <span className="mt-1 block text-[15px] text-ink-2">{g.summary}</span>
                </span>
                <span className="font-mono text-[12px] text-ink-3">{g.readMins} min</span>
              </Link>
            ))}
          </div>
        </div>
        <div data-reveal className="on-dark relative self-start overflow-hidden rounded-[22px] bg-cobalt p-8 text-white md:p-10">
          <div className="holes-light absolute inset-0 opacity-70" aria-hidden />
          <p className="label relative"><span>Where we supply</span></p>
          <h2 className="relative mt-5 text-3xl font-extrabold leading-tight md:text-[2.2rem]" style={{ letterSpacing: "-0.03em" }}>Made in Talawade. Delivered across Maharashtra and India.</h2>
          <ul className="relative mt-8 flex flex-wrap gap-2">
            {locations.map((l) => (
              <li key={l.slug}><Link href={`/locations/${l.slug}`} className="inline-block rounded-full border border-white/30 px-4 py-2 text-[14.5px] font-semibold transition-colors hover:bg-white hover:text-cobalt">{l.city}</Link></li>
            ))}
          </ul>
        </div>
      </section>

      <div className="wrap"><Faq faqs={homeFaqs} /></div>
      <CtaBand />
    </>
  );
}
