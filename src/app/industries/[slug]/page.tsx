import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { industries, industryBySlug } from "@/content/industries";
import { productBySlug, type Product } from "@/content/products";
import { PerfArt } from "@/components/PerfArt";
import { Breadcrumbs } from "@/components/Breadcrumbs";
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
      <section className="relative overflow-hidden border-b border-line">
        <PerfArt art={i.art} className="absolute inset-y-0 right-0 hidden h-full w-[38%] opacity-60 lg:block" />
        <div className="wrap relative py-12 md:py-16">
          <Breadcrumbs items={[{ name: "Industries", path: "/industries" }, { name: i.name, path: `/industries/${i.slug}` }]} />
          <p className="eyebrow mt-8">Industry</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold md:text-6xl">{i.h1}</h1>
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-ink-2">{i.intro}</p>
          <Link href="/get-a-quote" className="btn btn-primary mt-8" data-lead="industry-quote">Discuss your part</Link>
        </div>
      </section>
      <div className="wrap">
        <section className="mt-16">
          <h2 className="text-2xl font-bold md:text-3xl">What we make for {i.name.toLowerCase()}</h2>
          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
            {i.uses.map((u, k) => (
              <div key={u.title} className="bg-card p-6">
                <p className="font-mono text-[12px] text-cobalt">{String(k + 1).padStart(2, "0")}</p>
                <h3 className="mt-2 text-lg font-bold">{u.title}</h3>
                <p className="mt-1 text-ink-2">{u.text}</p>
              </div>
            ))}
          </div>
          {i.advice.map((a) => <p key={a} className="mt-6 border-l-4 border-signal bg-card p-4 text-ink-2">{a}</p>)}
        </section>
        <section className="mt-16">
          <h2 className="text-2xl font-bold md:text-3xl">Products for this industry</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {prods.map((p) => (
              <Link key={p.slug} href={`/products/${p.slug}`} className="plate group flex items-center gap-4 p-4 hover:border-ink">
                <span className="h-16 w-16 shrink-0 overflow-hidden border border-line"><PerfArt art={p.art} className="h-full w-full" /></span>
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
