import Link from "next/link";
import type { Metadata } from "next";
import { locations } from "@/content/locations";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { buildMetadata } from "@/lib/seo";
import { company } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Locations We Supply | Perforated Sheets in Pune, Mumbai, Thane, Nashik",
  description: "Shree Perforators supplies perforated sheets, laser cutting and wire mesh from Talawade, Pune to Pimpri-Chinchwad, Chakan, Mumbai, Thane, Navi Mumbai, Nashik and across India.",
  path: "/locations",
});

export default function LocationsPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ name: "Locations", path: "/locations" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold md:text-6xl">Where we supply</h1>
          <p className="mt-5 max-w-2xl text-[17px] text-ink-2">Everything is made at {company.address.full}. From there we supply Pune and its industrial belt, the Mumbai region, Nashik and other parts of India.</p>
        </div>
      </section>
      <div className="wrap mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {locations.map((l) => (
          <Link key={l.slug} href={`/locations/${l.slug}`} className="plate group p-6 hover:border-ink">
            <p className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">Perforated sheets in</p>
            <h2 className="mt-1 text-2xl font-extrabold group-hover:text-cobalt">{l.city}</h2>
            <p className="mt-3 text-[14px] text-ink-2">{l.areas.slice(0, 5).join(" · ")}</p>
          </Link>
        ))}
      </div>
      <CtaBand />
    </>
  );
}
