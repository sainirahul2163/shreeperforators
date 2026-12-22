import Link from "next/link";
import type { Metadata } from "next";
import { products, productCategories } from "@/content/products";
import { PerfArt } from "@/components/PerfArt";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Perforated Sheets, Expanded Metal & Wire Mesh Products",
  description: "Perforated sheets in MS, SS, aluminium and GI, decorative sheets, expanded metal, laser cutting, turret punching, wire mesh, cable trays and special screens.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ name: "Products", path: "/products" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold md:text-6xl">Products and processes</h1>
          <p className="mt-5 max-w-2xl text-[17px] text-ink-2">Perforated sheets in every common metal, plus the processes and mesh products that usually go with them. Each one is made in our Talawade plant.</p>
        </div>
      </section>
      <div className="wrap">
        {productCategories.map((cat) => (
          <section key={cat} className="mt-16">
            <h2 className="flex items-center gap-3 font-mono text-[12px] uppercase tracking-[.16em] text-ink-3"><span className="h-px w-8 bg-ink" />{cat}</h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {products.filter((p) => p.category === cat).map((p) => (
                <Link key={p.slug} href={`/products/${p.slug}`} className="plate group overflow-hidden transition hover:border-ink">
                  <div className="h-40 overflow-hidden border-b border-line"><PerfArt art={p.art} className="h-full w-full transition-transform duration-500 group-hover:scale-105" /></div>
                  <div className="p-5">
                    <h3 className="text-xl font-bold group-hover:text-cobalt">{p.name}</h3>
                    <p className="mt-2 text-[15px] text-ink-2">{p.short}</p>
                    <p className="mt-4 font-mono text-[12px] text-cobalt">View specs →</p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        ))}
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/products/${p.slug}`, name: p.name })) }} />
      <CtaBand />
    </>
  );
}
