import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { products, productBySlug } from "@/content/products";
import { industries } from "@/content/industries";
import { PerfArt } from "@/components/PerfArt";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { StickyQuote, PrintButton } from "@/components/StickyQuote";
import { productMedia, photos } from "@/content/media";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { WaIcon } from "@/components/ActionBar";
import { buildMetadata, orgId } from "@/lib/seo";
import { SITE_URL, waLink, primaryPhone, company } from "@/lib/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = productBySlug((await params).slug);
  if (!p) return {};
  return buildMetadata({ title: p.metaTitle, description: p.metaDescription, path: `/products/${p.slug}`, keywords: [p.primaryKeyword, ...p.keywords] });
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = productBySlug((await params).slug);
  if (!p) notFound();
  const related = p.related.map(productBySlug).filter(Boolean) as typeof products;
  const usedIn = industries.filter((i) => i.products.includes(p.slug));
  const media = productMedia[p.slug];
  const gallery = media?.gallery ?? [];
  const toc = [
    ["overview", "Overview"],
    ["specs", "Specifications"],
    ["applications", "Applications"],
    ...p.sections.map((s, i) => [`s${i}`, s.heading] as [string, string]),
    ...(p.table ? [["table", "Size table"] as [string, string]] : []),
    ["faq-h", "FAQ"],
  ];

  return (
    <>
      <PageHero
        crumbs={[{ name: "Products", path: "/products" }, { name: p.name, path: `/products/${p.slug}` }]}
        label={p.category}
        title={p.h1}
        photo={media?.hero}
        intro={<p id="overview">{p.intro}</p>}
        aside={
          <div id="specs" className="overflow-hidden rounded-[18px] border border-white/12 bg-ink/60 backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-3">
              <span className="font-mono text-[11px] uppercase tracking-[.1em] text-white/55">Specification</span>
              <span className="h-2 w-2 rounded-full bg-signal" />
            </div>
            <table className="spec-table">
              <caption className="sr-only">{p.name} specifications</caption>
              <tbody>
                {p.specs.map((s) => (
                  <tr key={s.label}><th scope="row" className="w-[42%]">{s.label}</th><td className="font-mono text-[13px]">{s.value}</td></tr>
                ))}
                {p.finishes && <tr><th scope="row">Finishes</th><td className="text-[14px]">{p.finishes.join(", ")}</td></tr>}
              </tbody>
            </table>
          </div>
        }
      >
        <Link href={`/get-a-quote?product=${p.slug}`} className="btn btn-primary !pl-6" data-lead="product-quote">Get a quote <span className="arr">→</span></Link>
        <a href={waLink(`Hello Shree Perforators, I need a quote for ${p.name}. My requirement: `)} target="_blank" rel="noopener" className="btn btn-glass" data-lead="product-whatsapp"><WaIcon className="h-5 w-5 text-[#4ade80]" /> WhatsApp</a>
        <a href={`tel:${primaryPhone.tel}`} className="btn btn-glass" data-lead="product-call">{primaryPhone.display}</a>
        <PrintButton />
      </PageHero>
      <StickyQuote name={p.name} slug={p.slug} />

      {gallery.length > 0 ? (
        <section className="wrap mt-6" aria-label={`${p.name} photos`}>
          <div className={`grid gap-4 ${gallery.length >= 3 ? "md:grid-cols-[1.4fr_1fr_1fr]" : "md:grid-cols-2"}`}>
            {gallery.slice(0, 3).map((k, i) => (
              <div key={k} data-reveal="clip" style={{ ["--delay" as string]: `${i * 0.08}s` }} className={`relative ${i === 0 ? "aspect-[4/3] md:aspect-auto md:min-h-[340px]" : "aspect-[4/3]"}`}>
                <Photo k={k} caption sizes="(min-width: 768px) 40vw, 100vw" className="h-full w-full !absolute inset-0" />
              </div>
            ))}
          </div>
        </section>
      ) : (
        <section className="wrap mt-6" aria-hidden>
          <div data-reveal="clip" className="relative h-[220px] overflow-hidden rounded-[18px] md:h-[300px]"><PerfArt art={p.art} className="h-full w-full" /></div>
        </section>
      )}

      <div className="wrap mt-16 grid gap-12 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">
          <nav aria-label="On this page" className="sticky top-28">
            <p className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">On this page</p>
            <ul className="mt-4 space-y-2 border-l border-line text-[14px]">
              {toc.map(([id, label]) => (
                <li key={id}><a href={`#${id}`} className="-ml-px block border-l border-transparent pl-4 text-ink-2 hover:border-cobalt hover:text-cobalt">{label}</a></li>
              ))}
            </ul>
            <Link href={`/get-a-quote?product=${p.slug}`} className="btn btn-ink mt-8 w-full">Quote this</Link>
          </nav>
        </aside>

        <article className="min-w-0">
          <div className={`grid gap-6 ${p.patterns ? "md:grid-cols-2" : ""}`}>
            <section className="plate p-7">
              <h2 className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">Materials</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {p.materials.map((m) => <li key={m} className="chip">{m}</li>)}
              </ul>
            </section>
            {p.patterns && (
              <section className="plate p-7">
                <h2 className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">Patterns</h2>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {p.patterns.map((m) => <li key={m} className="chip">{m}</li>)}
                </ul>
                <Link href="/guides/perforated-sheet-hole-patterns" className="mt-4 inline-block text-[14px] font-semibold text-cobalt link-u">Hole patterns explained →</Link>
              </section>
            )}
          </div>

          <section id="applications" className="mt-14">
            <h2 className="display-md">Applications</h2>
            <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
              {p.applications.map((a) => <li key={a} className="flex gap-3 border-b border-line pb-3 text-ink-2"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cobalt" />{a}</li>)}
            </ul>
            {p.features && (
              <div className="mt-8 flex flex-wrap gap-2">
                {p.features.map((f) => <span key={f} className="rounded-full bg-cobalt-soft px-3.5 py-1.5 text-[14px] font-medium text-cobalt-2">{f}</span>)}
              </div>
            )}
          </section>

          <div className="prose-spec mt-6 max-w-3xl">
            {p.sections.map((s, i) => (
              <section key={s.heading} id={`s${i}`}>
                <h2>{s.heading}</h2>
                {s.body.map((b) => <p key={b.slice(0, 24)}>{b}</p>)}
              </section>
            ))}
          </div>

          {p.table && (
            <section id="table" className="mt-10 overflow-x-auto">
              <table className="spec-table plate">
                <caption className="mb-3 text-left text-lg font-bold">{p.table.caption}</caption>
                <thead><tr>{p.table.head.map((h) => <th key={h} scope="col">{h}</th>)}</tr></thead>
                <tbody>{p.table.rows.map((r) => <tr key={r.join()}>{r.map((c, i) => <td key={i} className="font-mono text-[13px]">{c}</td>)}</tr>)}</tbody>
              </table>
            </section>
          )}

          {p.category === "Perforated sheet" && (
            <section className="mt-12 grid items-center gap-6 rounded-[18px] border border-cobalt/30 bg-cobalt-soft p-7 md:grid-cols-[1fr_auto]">
              <div>
                <h2 className="text-lg font-bold">Work out open area and weight before you ask</h2>
                <p className="mt-1 text-ink-2">Our calculator checks hole, pitch and thickness against our punching limits.</p>
              </div>
              <Link href="/tools/perforated-sheet-calculator" className="btn btn-primary">Open calculator</Link>
            </section>
          )}

          {usedIn.length > 0 && (
            <section className="mt-14">
              <h2 className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">Used in</h2>
              <ul className="mt-4 flex flex-wrap gap-2">
                {usedIn.map((i) => <li key={i.slug}><Link href={`/industries/${i.slug}`} className="chip font-semibold hover:border-cobalt hover:text-cobalt">{i.name}</Link></li>)}
              </ul>
            </section>
          )}

          <Faq faqs={p.faqs} title={`${p.name}: common questions`} stacked />

          {related.length > 0 && (
            <section className="mt-20">
              <h2 className="display-md">Related products</h2>
              <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {related.map((r) => (
                  <Link key={r.slug} href={`/products/${r.slug}`} className="group block">
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-[16px]">
                      {productMedia[r.slug]?.hero ? <Image src={photos[productMedia[r.slug]!.hero!].src} alt="" fill sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover transition-transform duration-700 group-hover:scale-105" /> : <PerfArt art={r.art} className="h-full w-full" />}
                    </span>
                    <span className="mt-3 block font-bold group-hover:text-cobalt">{r.name}</span>
                    <span className="line-clamp-1 text-[13.5px] text-ink-3">{r.short}</span>
                  </Link>
                ))}
              </div>
            </section>
          )}
        </article>
      </div>

      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "Product",
        "@id": `${SITE_URL}/products/${p.slug}#product`,
        name: p.name,
        description: p.metaDescription,
        url: `${SITE_URL}/products/${p.slug}`,
        image: media?.hero && photos[media.hero].src.startsWith("/") ? `${SITE_URL}${photos[media.hero].src}` : media?.hero ? photos[media.hero].src : `${SITE_URL}/opengraph-image`,
        category: p.category,
        material: p.materials.join(", "),
        brand: { "@type": "Brand", name: company.name },
        manufacturer: { "@id": orgId },
        additionalProperty: p.specs.map((s) => ({ "@type": "PropertyValue", name: s.label, value: s.value })),
      }} />
      <CtaBand title={`Need ${/^[A-Z]{2,}/.test(p.name) ? p.name : p.name.toLowerCase()}?`} />
    </>
  );
}
