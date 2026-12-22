import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locations, locationBySlug } from "@/content/locations";
import { productBySlug, type Product } from "@/content/products";
import { PerfArt } from "@/components/PerfArt";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { WaIcon } from "@/components/ActionBar";
import { buildMetadata } from "@/lib/seo";
import { company, waLink, primaryPhone } from "@/lib/site";

export function generateStaticParams() { return locations.map((l) => ({ slug: l.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const l = locationBySlug((await params).slug);
  return l ? buildMetadata({ title: l.metaTitle, description: l.metaDescription, path: `/locations/${l.slug}`, keywords: l.keywords }) : {};
}

export default async function LocationPage({ params }: { params: Promise<{ slug: string }> }) {
  const l = locationBySlug((await params).slug);
  if (!l) notFound();
  const prods = l.popular.map(productBySlug).filter(Boolean) as Product[];
  const others = locations.filter((x) => x.slug !== l.slug);
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap grid gap-10 py-12 md:py-16 lg:grid-cols-[1.3fr_1fr]">
          <div>
            <Breadcrumbs items={[{ name: "Locations", path: "/locations" }, { name: l.city, path: `/locations/${l.slug}` }]} />
            <h1 className="mt-8 text-4xl font-extrabold leading-[1.03] md:text-6xl">{l.h1}</h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-2">{l.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/get-a-quote" className="btn btn-primary" data-lead="location-quote">Get a quote</Link>
              <a href={waLink(`Hello Shree Perforators, I'm in ${l.city} and need a quote. My requirement: `)} target="_blank" rel="noopener" className="btn btn-ghost" data-lead="location-whatsapp"><WaIcon className="h-5 w-5 text-wa" /> WhatsApp</a>
              <a href={`tel:${primaryPhone.tel}`} className="btn btn-ghost" data-lead="location-call">{primaryPhone.display}</a>
            </div>
          </div>
          <div className="plate tick p-6">
            <p className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">Areas we supply in and around {l.city}</p>
            <ul className="mt-4 flex flex-wrap gap-2">{l.areas.map((a) => <li key={a} className="border border-line-2 px-3 py-1.5 text-[14px]">{a}</li>)}</ul>
            <div className="mt-6 border-t border-line pt-4 text-[14px] text-ink-2">
              <p className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">Made at</p>
              <address className="mt-1 not-italic">{company.address.full}</address>
              <a href={company.mapsUrl} target="_blank" rel="noopener" className="mt-2 inline-block font-semibold text-cobalt link-u">Get directions →</a>
            </div>
          </div>
        </div>
      </section>
      <div className="wrap">
        <div className="prose-spec mt-12 max-w-3xl">{l.body.map((b) => <p key={b.slice(0, 20)}>{b}</p>)}</div>
        <section className="mt-12">
          <h2 className="text-2xl font-bold md:text-3xl">Popular in {l.city}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {prods.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="plate group flex items-center gap-4 p-4 hover:border-ink">
                <span className="h-16 w-16 shrink-0 overflow-hidden border border-line"><PerfArt art={p.art} className="h-full w-full" /></span>
                <span><span className="block font-bold group-hover:text-cobalt">{p.name} in {l.city}</span><span className="line-clamp-2 text-[13px] text-ink-3">{p.short}</span></span>
              </Link>
            ))}
          </div>
        </section>
        <Faq faqs={l.faqs} />
        <section className="mt-16">
          <h2 className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">We also supply</h2>
          <ul className="mt-4 flex flex-wrap gap-2">{others.map((o) => <li key={o.slug}><Link href={`/locations/${o.slug}`} className="inline-block border border-line-2 px-3 py-1.5 text-[14px] font-semibold hover:border-cobalt hover:text-cobalt">{o.city}</Link></li>)}</ul>
        </section>
      </div>
      <CtaBand />
    </>
  );
}
