import Link from "next/link";
import Image from "next/image";
import { primaryPhone, waLink, company } from "@/lib/site";
import { WaIcon } from "./ActionBar";
import { photos } from "@/content/media";

export function CtaBand({ title = "Send a drawing. Get a price.", text = "DXF, PDF, a sketch, or a photo of a sample with a ruler beside it. Tell us the metal, thickness and quantity, and we come back with feasibility and a quote." }: { title?: string; text?: string }) {
  return (
    <section className="wrap mt-28">
      <div data-reveal="clip" className="on-dark relative overflow-hidden rounded-[22px] bg-graphite text-white">
        <Image src={photos.laser.src} alt="" fill sizes="100vw" className="object-cover opacity-40" />
        <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/90 to-graphite/40" />
        <div className="grain" aria-hidden />
        <div className="relative grid gap-10 p-8 md:grid-cols-[1.4fr_1fr] md:p-16">
          <div>
            <p className="label"><span className="n">RFQ</span><span>Request for quote</span></p>
            <h2 className="display-lg mt-5">{title}</h2>
            <p className="mt-5 max-w-xl text-white/70">{text}</p>
            <p className="mt-8 font-mono text-[12px] text-white/45">{company.address.locality}, {company.address.city} · {company.certification} certified company</p>
          </div>
          <div className="flex flex-col justify-end gap-3">
            <Link href="/get-a-quote" className="btn btn-primary justify-between !py-4 !pl-6 text-base" data-lead="cta-quote">Build your quote <span className="arr">→</span></Link>
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa justify-between !py-4 !pl-6 text-base" data-lead="cta-whatsapp">WhatsApp your drawing <WaIcon /></a>
            <a href={`tel:${primaryPhone.tel}`} className="btn btn-glass justify-between !py-4 !pl-6 text-base" data-lead="cta-call">Call {primaryPhone.display} <span aria-hidden>↗</span></a>
          </div>
        </div>
      </div>
    </section>
  );
}
