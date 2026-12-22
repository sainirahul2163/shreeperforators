"use client";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "./Logo";
import { primaryPhone, company, waLink } from "@/lib/site";
import { products } from "@/content/products";
import { photos } from "@/content/media";

const nav = [
  { href: "/products", label: "Products" },
  { href: "/industries", label: "Industries" },
  { href: "/capabilities", label: "Capabilities" },
  { href: "/gallery", label: "Gallery" },
  { href: "/tools/perforated-sheet-calculator", label: "Calculator" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

const groups: { title: string; cats: string[] }[] = [
  { title: "Perforated sheet", cats: ["Perforated sheet"] },
  { title: "Processing", cats: ["Processing"] },
  { title: "Mesh & fabricated", cats: ["Wire mesh", "Fabricated"] },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [darkTop, setDarkTop] = useState(pathname === "/");
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => {
    setOpen(false); setMega(false);
    setDarkTop(!!document.querySelector("main .on-dark:first-child"));
  }, [pathname]);

  const overHero = darkTop && !scrolled && !open;
  const tone = overHero ? "text-white" : "text-ink";
  const shell = overHero
    ? "bg-transparent border-transparent"
    : "bg-paper/95 border-line backdrop-blur-xl supports-[backdrop-filter]:bg-paper/90";

  return (
    <header className={`fixed inset-x-0 top-0 z-40 border-b transition-[background,border-color,color] duration-500 ${shell} ${tone}`}>
      <div className={`hidden overflow-hidden transition-[height,opacity] duration-300 lg:block ${scrolled ? "h-0 opacity-0" : "h-[38px] opacity-100"}`}>
        <div className={`border-b ${overHero ? "border-white/10" : "border-line"}`}>
          <div className="wrap flex h-[37px] items-center justify-between text-[12.5px]">
            <p className={`font-semibold uppercase tracking-[0.14em] ${overHero ? "text-white/70" : "text-ink-3"}`}>{company.tagline.replace(/·/g, "•")}</p>
            <div className={`flex items-center gap-6 ${overHero ? "text-white/80" : "text-ink-2"}`}>
              <span>Talawade, Pune</span>
              <a href={`mailto:${company.email}`} className="link-u">{company.email}</a>
              <a href={`tel:${primaryPhone.tel}`} className="link-u font-semibold" data-lead="topbar-call">{primaryPhone.display}</a>
              <a href={waLink()} target="_blank" rel="noopener" className="link-u font-semibold text-[#25d366]" data-lead="topbar-whatsapp">WhatsApp</a>
            </div>
          </div>
        </div>
      </div>
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <Link href="/" aria-label="Shree Perforators home"><Logo tone={overHero ? "light" : "dark"} /></Link>
        <nav aria-label="Main" className="hidden items-center gap-0.5 lg:flex">
          {nav.map((n) =>
            n.href === "/products" ? (
              <div key={n.href} className="relative" onMouseEnter={() => setMega(true)} onMouseLeave={() => setMega(false)}>
                <Link href={n.href} className={`flex items-center gap-1 rounded-lg px-3.5 py-2 text-[14.5px] font-medium ${overHero ? "hover:bg-white/10" : "hover:bg-ink/5"}`} aria-expanded={mega} onFocus={() => setMega(true)}>
                  {n.label}
                  <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className={`transition-transform ${mega ? "rotate-180" : ""}`}><path d="M2 3.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" /></svg>
                </Link>
                <div className={`absolute left-1/2 top-full w-[920px] -translate-x-[38%] pt-3 transition-all duration-300 ${mega ? "visible translate-y-0 opacity-100" : "invisible -translate-y-2 opacity-0"}`}>
                  <div className="grid grid-cols-[1fr_1fr_1fr_250px] gap-6 overflow-hidden rounded-[18px] border border-line bg-card p-6 text-ink shadow-2xl shadow-ink/15">
                    {groups.map((g) => (
                      <div key={g.title}>
                        <p className="text-[11.5px] font-semibold uppercase tracking-[.1em] text-ink-3">{g.title}</p>
                        <ul className="mt-3 space-y-0.5">
                          {products.filter((p) => g.cats.includes(p.category)).map((p) => (
                            <li key={p.slug}>
                              <Link href={`/products/${p.slug}`} className="group block rounded-lg px-2 py-1.5 hover:bg-paper-2">
                                <span className="block text-[14px] font-semibold group-hover:text-cobalt">{p.name}</span>
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                    <Link href="/products/perforated-sheets" className="group relative flex min-h-[260px] flex-col justify-end overflow-hidden rounded-xl p-4 text-white">
                      <Image src={photos.hero.src} alt="" fill sizes="250px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      <span className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                      <span className="relative text-[11px] font-semibold uppercase tracking-[.1em] text-signal">Most asked for</span>
                      <span className="relative mt-1 text-lg font-bold leading-tight">Metal perforated sheets, up to 12 mm</span>
                    </Link>
                  </div>
                </div>
              </div>
            ) : (
              <Link key={n.href} href={n.href} aria-current={pathname.startsWith(n.href) ? "page" : undefined}
                className={`rounded-lg px-3.5 py-2 text-[14.5px] font-medium ${overHero ? "hover:bg-white/10" : "hover:bg-ink/5"} aria-[current=page]:text-cobalt`}>{n.label}</Link>
            )
          )}
        </nav>
        <div className="flex items-center gap-2">
                    <Link href="/get-a-quote" className="btn btn-primary ml-2 hidden !py-2.5 sm:inline-flex" data-lead="header-quote">Get a quote</Link>
          <button className={`grid h-11 w-11 place-items-center rounded-lg border lg:hidden ${overHero ? "border-white/30" : "border-line-2"}`} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>
            <span className="sr-only">Menu</span>
            <svg width="18" height="18" viewBox="0 0 20 20" aria-hidden><path d={open ? "M4 4l12 12M16 4L4 16" : "M3 7h14M3 13h14"} stroke="currentColor" strokeWidth="1.8" /></svg>
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Mobile" className="h-[calc(100dvh-var(--hh))] overflow-y-auto border-t border-line bg-paper lg:hidden">
          <div className="wrap grid gap-1 py-6">
            {[{ href: "/", label: "Home" }, ...nav, { href: "/guides", label: "Guides" }].map((n, i) => (
              <Link key={n.href} href={n.href} className="rise flex items-baseline justify-between border-b border-line py-4 text-[1.5rem] font-semibold" style={{ animationDelay: `${i * 40}ms` }}>
                {n.label}<span className="text-xs text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              </Link>
            ))}
            <Link href="/get-a-quote" className="btn btn-primary mt-6">Get a quote</Link>
            <a href={`tel:${primaryPhone.tel}`} className="btn btn-ghost">{primaryPhone.display}</a>
          </div>
        </nav>
      )}
    </header>
  );
}
