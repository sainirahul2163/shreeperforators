"use client";
import Link from "next/link";
import { useState } from "react";
import { Logo } from "./Logo";
import { primaryPhone } from "@/lib/site";
import { products } from "@/content/products";

const nav = [
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/tools/perforated-sheet-calculator", label: "Calculator" },
  { href: "/guides", label: "Guides" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur supports-[backdrop-filter]:bg-paper/75">
      <div className="hidden border-b border-line bg-ink text-paper md:block">
        <div className="wrap flex h-8 items-center justify-between font-mono text-[11px] tracking-wider">
          <span className="text-paper/70">ISO 9001:2015 group · Perforating since 1980 · Talawade, Pune</span>
          <span className="flex gap-5">
            <a href={`tel:${primaryPhone.tel}`} className="link-u">{primaryPhone.display}</a>
            <Link href="/get-a-quote" className="text-signal link-u">Quote in 60 seconds →</Link>
          </span>
        </div>
      </div>
      <div className="wrap flex h-16 items-center justify-between gap-6">
        <Link href="/" aria-label="Shree Perforators home" onClick={() => setOpen(false)}><Logo /></Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {nav.map((n) =>
            n.href === "/products" ? (
              <div key={n.href} className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
                <Link href={n.href} className="rounded px-3 py-2 text-[15px] font-medium text-ink-2 hover:text-ink" aria-expanded={mega} onFocus={() => setMega(true)}>
                  {n.label} <span aria-hidden className="text-ink-3">▾</span>
                </Link>
                {mega && (
                  <div className="absolute left-0 top-full w-[640px] pt-2">
                    <div className="plate grid grid-cols-2 gap-x-6 gap-y-1 p-5 shadow-xl shadow-ink/10">
                      {products.map((p) => (
                        <Link key={p.slug} href={`/products/${p.slug}`} className="group rounded px-2 py-1.5 hover:bg-paper-2" onClick={() => setMega(false)}>
                          <span className="block text-[14px] font-semibold group-hover:text-cobalt">{p.name}</span>
                          <span className="block truncate text-[12px] text-ink-3">{p.short}</span>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <Link key={n.href} href={n.href} className="rounded px-3 py-2 text-[15px] font-medium text-ink-2 hover:text-ink">{n.label}</Link>
            )
          )}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/get-a-quote" className="btn btn-primary hidden sm:inline-flex">Get a quote</Link>
          <button className="btn btn-ghost px-3 lg:hidden" aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            <span className="sr-only">Menu</span>
            <svg width="20" height="20" viewBox="0 0 20 20" aria-hidden><path d={open ? "M4 4l12 12M16 4L4 16" : "M3 6h14M3 10h14M3 14h14"} stroke="currentColor" strokeWidth="1.8" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="border-t border-line bg-paper lg:hidden">
          <div className="wrap grid gap-1 py-4">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="rounded px-2 py-3 text-lg font-semibold">{n.label}</Link>
            ))}
            <Link href="/get-a-quote" onClick={() => setOpen(false)} className="btn btn-primary mt-2">Get a quote</Link>
          </div>
        </nav>
      )}
    </header>
  );
}
