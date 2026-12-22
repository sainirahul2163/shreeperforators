import Link from "next/link";
import { primaryPhone, waLink } from "@/lib/site";
import { WaIcon } from "./ActionBar";
import { PerfArt } from "./PerfArt";

export function CtaBand({ title = "Send a drawing. Get a price.", text = "DXF, PDF, a sketch or a photo of a sample with a ruler beside it. Tell us the metal, thickness and quantity, and we will come back with feasibility and a quote." }: { title?: string; text?: string }) {
  return (
    <section className="wrap mt-24">
      <div className="relative overflow-hidden rounded-[2px] bg-cobalt text-white">
        <PerfArt art="round" variant="blueprint" className="pointer-events-none absolute inset-y-0 right-0 hidden h-full w-1/2 opacity-30 md:block" />
        <div className="relative grid gap-8 p-8 md:grid-cols-[1.3fr_1fr] md:p-14">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[.16em] text-signal">Request for quote</p>
            <h2 className="mt-3 text-3xl font-extrabold md:text-5xl">{title}</h2>
            <p className="mt-4 max-w-xl text-white/80">{text}</p>
          </div>
          <div className="flex flex-col justify-end gap-3">
            <Link href="/get-a-quote" className="btn bg-white text-ink hover:bg-paper" data-lead="cta-quote">Build your quote →</Link>
            <a href={waLink()} target="_blank" rel="noopener" className="btn btn-wa" data-lead="cta-whatsapp"><WaIcon /> WhatsApp your drawing</a>
            <a href={`tel:${primaryPhone.tel}`} className="btn border border-white/30 text-white hover:bg-white/10" data-lead="cta-call">Call {primaryPhone.display}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
