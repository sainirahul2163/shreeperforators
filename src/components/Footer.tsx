import Link from "next/link";
import { Logo } from "./Logo";
import { company } from "@/lib/site";
import { products } from "@/content/products";
import { industries } from "@/content/industries";
import { locations } from "@/content/locations";

export function Footer() {
  return (
    <footer className="mt-24 bg-ink text-paper">
      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <div className="inline-block rounded bg-paper p-3 text-ink"><Logo /></div>
          <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-paper/70">
            Manufacturer of metal perforated sheets, expanded metal, laser cut parts and wire mesh in Talawade, Pune. A {company.group} company: wire mesh since 1970, perforation since 1980.
          </p>
          <address className="mt-6 not-italic text-[14px] leading-relaxed text-paper/80">
            {company.address.full}
          </address>
          <ul className="mt-4 space-y-1 font-mono text-[13px]">
            {company.phones.map((p) => (
              <li key={p.tel}><a className="link-u" href={`tel:${p.tel}`}>{p.display}</a></li>
            ))}
            <li><a className="link-u" href={`mailto:${company.email}`}>{company.email}</a></li>
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="font-mono text-[11px] uppercase tracking-[.16em] text-signal">Products</h2>
          <ul className="mt-4 space-y-2 text-[14px] text-paper/80">
            {products.slice(0, 11).map((p) => (
              <li key={p.slug}><Link className="link-u" href={`/products/${p.slug}`}>{p.name}</Link></li>
            ))}
            <li><Link className="link-u text-paper" href="/products">All products →</Link></li>
          </ul>
        </div>
        <div className="md:col-span-2">
          <h2 className="font-mono text-[11px] uppercase tracking-[.16em] text-signal">Industries</h2>
          <ul className="mt-4 space-y-2 text-[14px] text-paper/80">
            {industries.map((i) => (
              <li key={i.slug}><Link className="link-u" href={`/industries/${i.slug}`}>{i.name}</Link></li>
            ))}
          </ul>
        </div>
        <div className="md:col-span-3">
          <h2 className="font-mono text-[11px] uppercase tracking-[.16em] text-signal">We supply</h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-[14px] text-paper/80">
            {locations.map((l) => (
              <li key={l.slug}><Link className="link-u" href={`/locations/${l.slug}`}>{l.city}</Link></li>
            ))}
          </ul>
          <h2 className="mt-8 font-mono text-[11px] uppercase tracking-[.16em] text-signal">Resources</h2>
          <ul className="mt-4 space-y-2 text-[14px] text-paper/80">
            <li><Link className="link-u" href="/tools/perforated-sheet-calculator">Open area & weight calculator</Link></li>
            <li><Link className="link-u" href="/guides">Buyer guides</Link></li>
            <li><Link className="link-u" href="/faq">FAQ</Link></li>
            <li><Link className="link-u" href="/capabilities">Sizes & limits</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-paper/10">
        <div className="wrap flex flex-col gap-3 py-6 text-[12px] text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {company.name}. A {company.group} company. {company.certification} group.</p>
          <p className="flex flex-wrap gap-4">
            {company.sisterSites.map((s) => (
              <a key={s.url} href={s.url} className="link-u" rel="noopener">{s.name}</a>
            ))}
            <Link href="/privacy" className="link-u">Privacy</Link>
            <Link href="/sitemap.xml" className="link-u">Sitemap</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
