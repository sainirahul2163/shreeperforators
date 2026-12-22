import Link from "next/link";
import Image from "next/image";
import { productMedia, photos } from "@/content/media";
import type { Metadata } from "next";
import { products, productCategories } from "@/content/products";
import { PerfArt } from "@/components/PerfArt";
import { PageHero } from "@/components/PageHero";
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
      <PageHero crumbs={[{ name: "Products", path: "/products" }]} label="Catalogue" title={<>Products and processes</>} intro={<p>Perforated sheets in every common metal, plus the processes and mesh products that usually go with them. Each one is made in our Talawade plant.</p>} photo="ps14w" />
      <div className="wrap">
        {productCategories.map((cat, ci) => (
          <section key={cat} className="mt-20">
            <div className="flex items-end justify-between gap-6 border-b border-ink/80 pb-5" data-reveal>
              <h2 className="display-md">{cat}</h2>
              <span className="font-mono text-[12px] text-ink-3">({String(ci + 1).padStart(2, "0")}) · {products.filter((p) => p.category === cat).length} items</span>
            </div>
            <div className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {products.filter((p) => p.category === cat).map((p, i) => {
                const k = productMedia[p.slug]?.hero;
                return (
                  <Link key={p.slug} href={`/products/${p.slug}`} className="group block" data-reveal style={{ ["--delay" as string]: `${(i % 3) * 0.07}s` }}>
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-[18px]">
                      {k ? <Image src={photos[k].src} alt={photos[k].alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-105" />
                        : <PerfArt art={p.art} className="h-full w-full transition-transform duration-[1.2s] group-hover:scale-105" />}
                      <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white/85 text-ink backdrop-blur transition-all duration-500 group-hover:rotate-[-45deg] group-hover:bg-cobalt group-hover:text-white">→</span>
                    </span>
                    <h3 className="mt-5 text-[1.45rem] font-bold leading-tight group-hover:text-cobalt" style={{ fontStretch: "112%", letterSpacing: "-0.02em" }}>{p.name}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-2">{p.short}</p>
                  </Link>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "ItemList", itemListElement: products.map((p, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE_URL}/products/${p.slug}`, name: p.name })) }} />
      <CtaBand />
    </>
  );
}
