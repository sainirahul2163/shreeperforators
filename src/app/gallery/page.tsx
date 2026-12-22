import type { Metadata } from "next";
import Image from "next/image";
import { PageHero } from "@/components/PageHero";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { photos, galleryOrder } from "@/content/media";
import { buildMetadata, orgId } from "@/lib/seo";
import { SITE_URL, company } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Perforated Sheet Photos & Plant Gallery | Shree Perforators",
  description: "Photos of perforated sheets, expanded metal, laser cut and turret punched parts, cable trays and the Jai Shree Group plants that make them.",
  path: "/gallery",
  keywords: ["perforated sheet photos", "perforated sheet images", "expanded metal photos", "perforated sheet manufacturer Pune gallery"],
});

export default function GalleryPage() {
  const items = galleryOrder.map((k) => photos[k]);
  return (
    <>
      <PageHero
        crumbs={[{ name: "Gallery", path: "/gallery" }]}
        label="Gallery"
        title={<>Real sheets. <span className="serif font-normal text-white/70">Real machines.</span></>}
        intro={<p>Perforated sheets, expanded metal, laser cut and turret punched parts made by the {company.group}, and the plants they come from.</p>}
        photo="turretWide"
      />
      <section className="wrap mt-6">
        <div className="columns-1 gap-4 sm:columns-2 lg:columns-3 [&>figure]:mb-4">
          {items.map((p, i) => (
            <figure key={p.src} data-reveal style={{ ["--delay" as string]: `${(i % 3) * 0.06}s` }} className="group relative break-inside-avoid overflow-hidden rounded-[16px] bg-graphite">
              <Image src={p.src} alt={p.alt} width={p.w} height={p.h} sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="h-auto w-full transition-transform duration-[1.2s] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-[1.04]" />
              <figcaption className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 bg-gradient-to-t from-black/75 to-transparent p-4 pt-12 font-mono text-[11px] uppercase tracking-[.08em] text-white/90 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100">
                <span>{p.caption ?? p.alt}</span><span className="text-white/50">{String(i + 1).padStart(2, "0")}</span>
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-6 text-[14px] text-ink-3">Photos from the {company.group} gallery.</p>
      </section>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ImageGallery",
        name: "Shree Perforators gallery",
        url: `${SITE_URL}/gallery`,
        publisher: { "@id": orgId },
        image: items.map((p) => ({ "@type": "ImageObject", contentUrl: p.src.startsWith("/") ? `${SITE_URL}${p.src}` : p.src, caption: p.caption ?? p.alt })),
      }} />
      <CtaBand />
    </>
  );
}
