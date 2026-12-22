import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { locations, locationBySlug } from "@/content/locations";
import { productBySlug, type Product } from "@/content/products";
import { PerfArt } from "@/components/PerfArt";
import { PageHero } from "@/components/PageHero";
import Image from "next/image";
import { productMedia, photos } from "@/content/media";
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
      <PageHero
        crumbs={[{ name: "Locations", path: "/locations" }, { name: l.city, path: `/locations/${l.slug}` }]}
        label={`Supplying ${l.city}`}
        title={l.h1}
        intro={<p>{l.intro}</p>}
        photo="plant"
        aside={
          <div className="rounded-[18px] border border-white/12 bg-ink/60 p-6 backdrop-blur-xl">
            <p className="font-mono text-[11px] uppercase tracking-[.14em] text-white/50">Areas we supply in and around {l.city}</p>
            <ul className="mt-4 flex flex-wrap gap-2">{l.areas.map((a) => <li key={a} className="rounded-full border border-white/20 px-3 py-1.5 text-[13.5px]">{a}</li>)}</ul>
            <div className="mt-6 border-t border-white/10 pt-4 text-[14px] text-white/75">
              <p className="font-mono text-[11px] uppercase tracking-[.14em] text-white/50">Made at</p>
              <address className="mt-1 not-italic">{company.address.full}</address>
              <a href={company.mapsUrl} target="_blank" rel="noopener" className="mt-2 inline-block font-semibold text-signal link-u">Get directions →</a>
            </div>
          </div>
        }
      >
        <Link href="/get-a-quote" className="btn btn-primary !pl-6" data-lead="location-quote">Get a quote <span className="arr">→</span></Link>
        <a href={waLink(`Hello Shree Perforators, I'm in ${l.city} and need a quote. My requirement: `)} target="_blank" rel="noopener" className="btn btn-glass" data-lead="location-whatsapp"><WaIcon className="h-5 w-5 text-[#4ade80]" /> WhatsApp</a>
        <a href={`tel:${primaryPhone.tel}`} className="btn btn-glass" data-lead="location-call">{primaryPhone.display}</a>
      </PageHero>
      <div className="wrap">
        <div className="prose-spec mt-12 max-w-3xl">{l.body.map((b) => <p key={b.slice(0, 20)}>{b}</p>)}</div>
        <section className="mt-12">
          <h2 className="display-md">Popular in {l.city}</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {prods.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="plate group flex items-center gap-4 p-3 pr-5 hover:border-ink">
                <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-[10px]">{productMedia[p.slug]?.hero ? <Image src={photos[productMedia[p.slug]!.hero!].src} alt="" fill sizes="96px" className="object-cover" /> : <PerfArt art={p.art} className="h-full w-full" />}</span>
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
