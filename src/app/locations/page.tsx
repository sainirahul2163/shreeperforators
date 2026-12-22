import Link from "next/link";
import type { Metadata } from "next";
import { locations } from "@/content/locations";
import { PageHero } from "@/components/PageHero";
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
      <PageHero crumbs={[{ name: "Locations", path: "/locations" }]} label="Where we supply" title={<>Where we supply</>} intro={<p>Everything is made at {company.address.full}. From there we supply Pune and its industrial belt, the Mumbai region, Nashik and other parts of India.</p>} photo="coils" />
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
