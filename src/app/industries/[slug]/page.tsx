import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries, industryBySlug } from "@/content/industries";
import { productBySlug, type Product } from "@/content/products";
import { PerfArt } from "@/components/PerfArt";
import { PageHero } from "@/components/PageHero";
import Image from "next/image";
import { productMedia, photos, industryMedia } from "@/content/media";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { buildMetadata } from "@/lib/seo";

export function generateStaticParams() { return industries.map((i) => ({ slug: i.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const i = industryBySlug((await params).slug);
  return i ? buildMetadata({ title: i.metaTitle, description: i.metaDescription, path: `/industries/${i.slug}`, keywords: i.keywords }) : {};
}

export default async function IndustryPage({ params }: { params: Promise<{ slug: string }> }) {
  const i = industryBySlug((await params).slug);
  if (!i) notFound();
  const prods = i.products.map(productBySlug).filter(Boolean) as Product[];
  return (
    <>
      <PageHero
        crumbs={[{ name: "Industries", path: "/industries" }, { name: i.name, path: `/industries/${i.slug}` }]}
        label="Industry"
        title={i.h1}
        intro={<p>{i.intro}</p>}
        photo={industryMedia[i.slug]}
      >
        <Link href="/get-a-quote" className="btn btn-primary !pl-6" data-lead="industry-quote">Discuss your part <span className="arr">→</span></Link>
      </PageHero>
      <div className="wrap">
        <section className="mt-16">
          <h2 className="display-md">What we make for {i.name.toLowerCase()}</h2>
          <div className="mt-10 grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2">
            {i.uses.map((u, k) => (
              <div key={u.title} className="bg-card p-7" data-reveal>
                <p className="font-mono text-[12px] text-cobalt">{String(k + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg font-bold">{u.title}</h3>
                <p className="mt-1 text-ink-2">{u.text}</p>
              </div>
            ))}
          </div>
          {i.advice.map((a) => <p key={a} className="mt-6 rounded-r-[14px] border-l-4 border-cobalt bg-cobalt-soft p-5 text-ink-2">{a}</p>)}
        </section>
        <section className="mt-16">
          <h2 className="display-md">Products for this industry</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {prods.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="plate group flex items-center gap-4 p-3 pr-5 transition-colors hover:border-ink">
                <span className="relative h-20 w-24 shrink-0 overflow-hidden rounded-[10px]">{productMedia[p.slug]?.hero ? <Image src={photos[productMedia[p.slug]!.hero!].src} alt="" fill sizes="96px" className="object-cover" /> : <PerfArt art={p.art} className="h-full w-full" />}</span>
                <span><span className="block font-bold group-hover:text-cobalt">{p.name}</span><span className="line-clamp-2 text-[13px] text-ink-3">{p.short}</span></span>
              </Link>
            ))}
          </div>
        </section>
        <Faq faqs={i.faqs} />
      </div>
      <CtaBand />
    </>
  );
}
