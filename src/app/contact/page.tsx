import Link from "next/link";
import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { WaIcon } from "@/components/ActionBar";
import { buildMetadata } from "@/lib/seo";
import { company, waLink } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Contact Shree Perforators, Talawade, Pune | Call or WhatsApp",
  description: `Visit, call ${company.phones[0].display}, WhatsApp or email Shree Perforators, Gat No. 94, Talawade, Pune 411062, for perforated sheets and laser cutting.`,
  path: "/contact",
});

export default function ContactPage() {
  const mapSrc = `https://www.google.com/maps?q=${company.geo.lat},${company.geo.lng}&z=15&output=embed`;
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ name: "Contact", path: "/contact" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold md:text-6xl">Talk to the plant</h1>
          <p className="mt-5 max-w-2xl text-[17px] text-ink-2">The fastest way to a price is a WhatsApp message with a drawing or photo. You can also call, email or visit.</p>
        </div>
      </section>
      <div className="wrap mt-12 grid gap-8 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-6">
          <div className="plate tick p-6">
            <p className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">Factory and office</p>
            <h2 className="mt-2 text-xl font-bold">{company.name}</h2>
            <address className="mt-2 not-italic leading-relaxed text-ink-2">{company.address.full}</address>
            <a href={company.mapsUrl} target="_blank" rel="noopener" className="mt-3 inline-block font-semibold text-cobalt link-u" data-lead="contact-directions">Get directions →</a>
          </div>
          <div className="plate p-6">
            <p className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">Phone</p>
            <ul className="mt-3 space-y-2">
              {company.phones.map((p) => <li key={p.tel}><a href={`tel:${p.tel}`} className="font-mono text-xl font-semibold hover:text-cobalt" data-lead="contact-call">{p.display}</a></li>)}
            </ul>
            <p className="mt-5 font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">Email</p>
            <a href={`mailto:${company.email}`} className="mt-2 block text-lg font-semibold hover:text-cobalt" data-lead="contact-email">{company.email}</a>
            <div className="mt-6 flex flex-wrap gap-3">
              <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa" data-lead="contact-whatsapp"><WaIcon /> WhatsApp us</a>
              <Link href="/get-a-quote" className="btn btn-primary">Get a quote</Link>
            </div>
          </div>
          <a href={company.googleReviewUrl} target="_blank" rel="noopener" className="block text-[14px] text-ink-3 hover:text-cobalt">Worked with us? Leave a Google review ↗</a>
        </div>
        <div className="plate min-h-[420px] overflow-hidden">
          <iframe title="Map to Shree Perforators, Talawade, Pune" src={mapSrc} className="h-full min-h-[420px] w-full" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
        </div>
      </div>
    </>
  );
}
