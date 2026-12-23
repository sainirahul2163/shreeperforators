"use client";
import Link from "next/link";
import { useId, useRef, useState } from "react";
import { products } from "@/content/products";
import { waLink } from "@/lib/site";
import { WaIcon } from "./ActionBar";

const MATERIALS = ["Mild steel (MS)", "Stainless steel", "Aluminium", "Galvanised (GI)", "Copper / brass", "Not sure"];

/** Short hero enquiry. Posts to /api/enquiry; if delivery is not configured, hands off to WhatsApp with the same text. */
export function QuickQuote() {
  const hid = useId();
  const started = useRef(Date.now());
  const [f, setF] = useState({ product: products[0].name, material: "", thickness: "", qty: "", name: "", phone: "", website: "" });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback">("idle");
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => setF((x) => ({ ...x, [k]: e.target.value }));
  const summary = [`Product: ${f.product}`, f.material && `Material: ${f.material}`, f.thickness && `Thickness: ${f.thickness}`, f.qty && `Quantity: ${f.qty}`].filter(Boolean).join("\n");
  const wa = waLink(`Hello Shree Perforators, I'd like a quote.\n${summary}\nName: ${f.name}`);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (f.website) return;
    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...f, summary, source: window.location.href + "#hero-quote", elapsedMs: Date.now() - started.current }) });
      if (res.ok) {
        setStatus("sent");
        (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "generate_lead", lead_type: "hero_quote", product: f.product });
      } else setStatus("fallback");
    } catch { setStatus("fallback"); }
  }

  const input = "w-full rounded-lg border border-line-2 bg-white px-3 py-2.5 text-[15px] text-ink outline-none transition focus:border-cobalt focus:ring-2 focus:ring-cobalt/15";

  if (status === "sent") {
    return (
      <div className="rounded-2xl bg-white p-7 text-ink shadow-2xl shadow-black/30">
        <p className="eyebrow">Enquiry received</p>
        <p className="mt-2 text-2xl font-bold">Thank you{f.name ? `, ${f.name.split(" ")[0]}` : ""}.</p>
        <p className="mt-2 text-ink-2">We will call or WhatsApp you on {f.phone}. Have a drawing? Send it on WhatsApp to get the price faster.</p>
        <a href={wa} target="_blank" rel="noopener" className="btn btn-wa mt-5 w-full" data-lead="hero-thanks-whatsapp"><WaIcon /> Send drawing on WhatsApp</a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="rounded-2xl bg-white p-6 text-ink shadow-2xl shadow-black/30 md:p-7" aria-labelledby={hid}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <p id={hid} className="text-xl font-bold">Get a quick quote</p>
          <p className="mt-1 text-[14px] text-ink-3">Reply on call or WhatsApp, usually the same working day.</p>
        </div>
        <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-[#25d366] shadow-[0_0_0_4px_rgb(37_211_102_/_.18)]" aria-hidden />
      </div>
      <div className="mt-5 grid gap-3">
        <label className="block"><span className="sr-only">Product</span>
          <select value={f.product} onChange={set("product")} className={input}>{products.map((p) => <option key={p.slug}>{p.name}</option>)}</select>
        </label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block"><span className="sr-only">Material</span>
            <select value={f.material} onChange={set("material")} className={input}><option value="">Material</option>{MATERIALS.map((m) => <option key={m}>{m}</option>)}</select>
          </label>
          <label className="block"><span className="sr-only">Thickness</span><input value={f.thickness} onChange={set("thickness")} placeholder="Thickness (mm)" className={input} /></label>
        </div>
        <label className="block"><span className="sr-only">Quantity</span><input value={f.qty} onChange={set("qty")} placeholder="Quantity (sheets, kg or pieces)" className={input} /></label>
        <div className="grid grid-cols-2 gap-3">
          <label className="block"><span className="sr-only">Name</span><input required value={f.name} onChange={set("name")} placeholder="Your name *" autoComplete="name" className={input} /></label>
          <label className="block"><span className="sr-only">Phone or WhatsApp</span><input required type="tel" value={f.phone} onChange={set("phone")} placeholder="Phone / WhatsApp *" autoComplete="tel" className={input} /></label>
        </div>
        <div aria-hidden className="absolute -left-[9999px]"><input tabIndex={-1} autoComplete="off" value={f.website} onChange={set("website")} /></div>
      </div>
      <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-4 w-full !py-3.5 text-base" data-lead="hero-quote-submit">{status === "sending" ? "Sending…" : "Get my quote"} <span className="arr">→</span></button>
      {status === "fallback" ? (
        <a href={wa} target="_blank" rel="noopener" className="btn btn-wa mt-2 w-full" data-lead="hero-quote-whatsapp"><WaIcon /> Send this on WhatsApp</a>
      ) : (
        <p className="mt-3 text-center text-[13px] text-ink-3">Have a drawing? <Link href="/get-a-quote" className="font-semibold text-cobalt link-u">Attach it in the full form</Link> or <a href={wa} target="_blank" rel="noopener" className="font-semibold text-[#128c4a] link-u">WhatsApp it</a></p>
      )}
    </form>
  );
}
