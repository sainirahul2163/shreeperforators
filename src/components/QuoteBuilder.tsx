"use client";
import { useSearchParams } from "next/navigation";
import { useMemo, useRef, useState } from "react";
import { products } from "@/content/products";
import { waLink, primaryPhone } from "@/lib/site";
import { WaIcon } from "./ActionBar";

const MATERIALS = ["Mild steel (MS)", "Stainless steel 304", "Stainless steel 316", "Aluminium", "Galvanised (GI)", "Copper", "Brass", "Not sure"];
const MAX_FILE = 4 * 1024 * 1024;
const FINISHES = ["Mill finish", "Painted", "Powder coated", "Polished", "Electroplated", "Anodised", "Hot dip galvanised", "Not sure"];

type State = {
  product: string; material: string; thickness: string; hole: string; pitch: string; size: string; qty: string; finish: string; use: string;
  name: string; phone: string; email: string; company: string; city: string; website: string;
};

function Chip({ on, children, onClick }: { on: boolean; children: React.ReactNode; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={on}
      className={`rounded-lg border px-3 py-2 text-left text-[14px] font-medium transition ${on ? "border-cobalt bg-cobalt text-white" : "border-line-2 bg-card hover:border-ink"}`}>
      {children}
    </button>
  );
}

function Field({ label, name, value, onChange, required, type = "text", placeholder, autoComplete }: { label: string; name: keyof State; value: string; onChange: (k: keyof State, v: string) => void; required?: boolean; type?: string; placeholder?: string; autoComplete?: string }) {
  return (
    <label className="block">
      <span className="text-[13px] font-semibold text-ink-2">{label}{required && <span className="text-cobalt"> *</span>}</span>
      <input name={name} type={type} value={value} required={required} placeholder={placeholder} autoComplete={autoComplete}
        onChange={(e) => onChange(name, e.target.value)}
        className="mt-1 w-full rounded-lg border border-line-2 bg-card px-3 py-2.5 text-[15px] outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/15" />
    </label>
  );
}

export function QuoteBuilder() {
  const sp = useSearchParams();
  const pre = sp.get("product") || "";
  const preSpec = sp.get("spec") || "";
  const started = useRef(Date.now());
  const [s, setS] = useState<State>({
    product: products.find((p) => p.slug === pre)?.name || (preSpec ? "Metal Perforated Sheets" : ""),
    material: "", thickness: "", hole: "", pitch: "", size: "", qty: "", finish: "", use: preSpec ? `Spec from calculator: ${preSpec}` : "",
    name: "", phone: "", email: "", company: "", city: "", website: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback" | "error">("idle");
  const [file, setFile] = useState<File | null>(null);
  const [fileErr, setFileErr] = useState("");
  function pickFile(f: File | null) {
    setFileErr("");
    if (!f) return setFile(null);
    if (f.size > MAX_FILE) { setFile(null); return setFileErr("That file is over 4 MB. Please send it on WhatsApp instead."); }
    if (!/\.(pdf|dxf|dwg|jpe?g|png|webp|heic)$/i.test(f.name)) { setFile(null); return setFileErr("Please attach a PDF, DXF, DWG or a photo."); }
    setFile(f);
  }
  const set = (k: keyof State, v: string) => setS((x) => ({ ...x, [k]: v }));

  const steps = [
    { n: 1, t: "What do you need?", done: !!s.product },
    { n: 2, t: "Material", done: !!s.material },
    { n: 3, t: "Size and pattern", done: !!(s.thickness || s.use) },
    { n: 4, t: "Your details", done: !!(s.name && s.phone) },
  ];
  const progress = steps.filter((x) => x.done).length;

  const summary = useMemo(() => {
    const lines = [
      `Product: ${s.product || "-"}`,
      `Material: ${s.material || "-"}`,
      s.thickness && `Thickness: ${s.thickness}`,
      s.hole && `Hole: ${s.hole}`,
      s.pitch && `Pitch / pattern: ${s.pitch}`,
      s.size && `Sheet size: ${s.size}`,
      s.qty && `Quantity: ${s.qty}`,
      s.finish && `Finish: ${s.finish}`,
      s.use && `Notes: ${s.use}`,
      s.city && `Delivery city: ${s.city}`,
    ].filter(Boolean);
    return lines.join("\n");
  }, [s]);

  const waText = `Hello Shree Perforators, I'd like a quote.\n${summary}\nName: ${s.name}${s.company ? `, ${s.company}` : ""}`;

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (s.website) return; // honeypot
    setStatus("sending");
    try {
      const payload = { ...s, summary, source: typeof window !== "undefined" ? window.location.href : "", elapsedMs: Date.now() - started.current };
      let res: Response;
      if (file) {
        const fd = new FormData();
        Object.entries(payload).forEach(([k, v]) => fd.append(k, String(v)));
        fd.append("drawing", file);
        res = await fetch("/api/enquiry", { method: "POST", body: fd });
      } else {
        res = await fetch("/api/enquiry", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      }
      if (res.ok) {
        setStatus("sent");
        (window as unknown as { dataLayer?: unknown[] }).dataLayer?.push({ event: "generate_lead", lead_type: "quote_form", product: s.product });
      } else setStatus(res.status === 503 ? "fallback" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div className="plate p-8 md:p-12">
        <p className="eyebrow">Enquiry received</p>
        <h2 className="mt-3 text-3xl font-bold">Thank you, {s.name.split(" ")[0] || "we have it"}.</h2>
        <p className="mt-3 max-w-xl text-ink-2">Our team will call or WhatsApp you on {s.phone}.{file ? " Your drawing came with the enquiry." : " If you have a drawing or a photo of a sample, send it on WhatsApp now so we can price it faster."}</p>
        <a href={waLink(waText + "\n(Attaching drawing)")} target="_blank" rel="noopener" className="btn btn-wa mt-6" data-lead="thanks-whatsapp"><WaIcon /> Send drawing on WhatsApp</a>
      </div>
    );
  }

  return (
    <form onSubmit={submit} className="grid gap-8 lg:grid-cols-[1fr_340px]">
      <div className="space-y-10">
        <section>
          <h2 className="flex items-baseline gap-3 text-xl font-bold"><span className="grid h-7 w-7 place-items-center rounded-full bg-cobalt text-[13px] font-semibold text-white">01</span> What do you need?</h2>
          <div className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-3">
            {products.map((p) => <Chip key={p.slug} on={s.product === p.name} onClick={() => set("product", p.name)}>{p.name}</Chip>)}
          </div>
        </section>
        <section>
          <h2 className="flex items-baseline gap-3 text-xl font-bold"><span className="grid h-7 w-7 place-items-center rounded-full bg-cobalt text-[13px] font-semibold text-white">02</span> Material</h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {MATERIALS.map((m) => <Chip key={m} on={s.material === m} onClick={() => set("material", m)}>{m}</Chip>)}
          </div>
        </section>
        <section>
          <h2 className="flex items-baseline gap-3 text-xl font-bold"><span className="grid h-7 w-7 place-items-center rounded-full bg-cobalt text-[13px] font-semibold text-white">03</span> Size and pattern <span className="text-sm font-normal text-ink-3">(fill what you know)</span></h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Thickness" name="thickness" value={s.thickness} onChange={set} placeholder="e.g. 2 mm or 16 gauge" />
            <Field label="Hole shape and size" name="hole" value={s.hole} onChange={set} placeholder="e.g. Round 5 mm" />
            <Field label="Pitch / pattern" name="pitch" value={s.pitch} onChange={set} placeholder="e.g. 8 mm, 60° staggered" />
            <Field label="Sheet size" name="size" value={s.size} onChange={set} placeholder="e.g. 1250 × 2500 mm" />
            <Field label="Quantity" name="qty" value={s.qty} onChange={set} placeholder="e.g. 50 sheets / 2 tonnes" />
            <label className="block">
              <span className="text-[13px] font-semibold text-ink-2">Finish</span>
              <select value={s.finish} onChange={(e) => set("finish", e.target.value)} className="mt-1 w-full rounded-lg border border-line-2 bg-card px-3 py-2.5 text-[15px] outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/15">
                <option value="">Select</option>
                {FINISHES.map((f) => <option key={f}>{f}</option>)}
              </select>
            </label>
          </div>
          <label className="mt-4 block">
            <span className="text-[13px] font-semibold text-ink-2">Not sure? Tell us what the sheet has to do</span>
            <textarea value={s.use} onChange={(e) => set("use", e.target.value)} rows={3} placeholder="e.g. Guard for a conveyor, needs to let air through and stop fingers"
              className="mt-1 w-full rounded-lg border border-line-2 bg-card px-3 py-2.5 text-[15px] outline-none focus:border-cobalt focus:ring-2 focus:ring-cobalt/15" />
          </label>
          <label className="mt-4 flex cursor-pointer items-center gap-4 rounded-xl border-2 border-dashed border-line-2 bg-card p-5 transition hover:border-cobalt">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-cobalt-soft text-cobalt">
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M12 16V4M7 9l5-5 5 5M4 16v4h16v-4" /></svg>
            </span>
            <span className="min-w-0">
              <span className="block font-semibold">{file ? file.name : "Attach a drawing or photo (optional)"}</span>
              <span className="block text-[13px] text-ink-3">{file ? `${(file.size / 1024 / 1024).toFixed(1)} MB · click to change` : "PDF, DXF, DWG, JPG or PNG, up to 4 MB"}</span>
            </span>
            <input type="file" className="sr-only" accept=".pdf,.dxf,.dwg,.jpg,.jpeg,.png,.webp,.heic" onChange={(e) => pickFile(e.target.files?.[0] ?? null)} />
          </label>
          {fileErr && <p role="alert" className="mt-2 text-[13px] text-cobalt-2">{fileErr}</p>}
        </section>
        <section>
          <h2 className="flex items-baseline gap-3 text-xl font-bold"><span className="grid h-7 w-7 place-items-center rounded-full bg-cobalt text-[13px] font-semibold text-white">04</span> Your details</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field label="Name" name="name" value={s.name} onChange={set} required autoComplete="name" />
            <Field label="Phone / WhatsApp" name="phone" type="tel" value={s.phone} onChange={set} required autoComplete="tel" placeholder="+91" />
            <Field label="Email" name="email" type="email" value={s.email} onChange={set} autoComplete="email" />
            <Field label="Company" name="company" value={s.company} onChange={set} autoComplete="organization" />
            <Field label="Delivery city" name="city" value={s.city} onChange={set} autoComplete="address-level2" />
            <div aria-hidden className="absolute -left-[9999px]">
              <label>Website<input tabIndex={-1} autoComplete="off" value={s.website} onChange={(e) => set("website", e.target.value)} /></label>
            </div>
          </div>
        </section>
      </div>

      <aside className="lg:sticky lg:top-28 lg:self-start">
        <div className="plate p-6 shadow-xl shadow-ink/5">
          <p className="text-[13px] font-semibold uppercase tracking-[.08em] text-ink-3">Your RFQ</p>
          <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-paper-2"><div className="h-full rounded-full bg-cobalt transition-all" style={{ width: `${(progress / 4) * 100}%` }} /></div>
          <ol className="mt-4 space-y-2 text-sm">
            {steps.map((x) => (
              <li key={x.n} className="flex items-center gap-2">
                <span className={`flex h-5 w-5 items-center justify-center rounded-full border font-mono text-[10px] ${x.done ? "border-cobalt bg-cobalt text-white" : "border-line-2 text-ink-3"}`}>{x.done ? "✓" : x.n}</span>
                <span className={x.done ? "text-ink" : "text-ink-3"}>{x.t}</span>
              </li>
            ))}
          </ol>
          <pre className="mt-5 max-h-56 overflow-auto whitespace-pre-wrap border-t border-line pt-4 font-sans text-[13px] leading-relaxed text-ink-2">{summary}</pre>
          <button type="submit" disabled={status === "sending"} className="btn btn-primary mt-5 w-full" data-lead="quote-submit">
            {status === "sending" ? "Sending…" : "Send enquiry"}
          </button>
          <a href={waLink(waText)} target="_blank" rel="noopener" className="btn btn-wa mt-2 w-full" data-lead="quote-whatsapp"><WaIcon /> Send on WhatsApp instead</a>
          {(status === "fallback" || status === "error") && (
            <p role="alert" className="mt-3 text-sm text-ink-2">
              The form could not be sent just now. Please use WhatsApp above or call <a className="font-semibold text-cobalt" href={`tel:${primaryPhone.tel}`}>{primaryPhone.display}</a>.
            </p>
          )}
          <p className="mt-4 text-[12px] leading-relaxed text-ink-3">We use your details only to reply to this enquiry.</p>
        </div>
      </aside>
    </form>
  );
}
