"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { waLink } from "@/lib/site";
import { WaIcon } from "./ActionBar";

/** Desktop-only bar that slides up once the visitor has scrolled past the product header. */
export function StickyQuote({ name, slug }: { name: string; slug: string }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const f = () => setOn(window.scrollY > 700 && window.innerHeight + window.scrollY < document.body.scrollHeight - 900);
    f();
    window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  return (
    <div className={`no-print fixed inset-x-0 bottom-5 z-30 hidden justify-center transition-all duration-500 md:flex ${on ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-6 opacity-0"}`}>
      <div className="flex items-center gap-4 rounded-2xl border border-line bg-card/95 py-2.5 pl-5 pr-2.5 shadow-2xl shadow-ink/15 backdrop-blur-xl">
        <span className="text-[15px] font-semibold">Need {name}?</span>
        <a href={waLink(`Hello Shree Perforators, I need a quote for ${name}. My requirement: `)} target="_blank" rel="noopener" className="btn btn-ghost !py-2" data-lead="sticky-whatsapp"><WaIcon className="h-4 w-4 text-wa" /> WhatsApp</a>
        <Link href={`/get-a-quote?product=${slug}`} className="btn btn-primary !py-2" data-lead="sticky-quote">Get a quote</Link>
      </div>
    </div>
  );
}

export function PrintButton({ label = "Print or save spec sheet" }: { label?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className="btn btn-glass" data-lead="spec-print">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden><path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z" /></svg>
      {label}
    </button>
  );
}
