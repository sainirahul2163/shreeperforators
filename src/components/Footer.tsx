import Link from "next/link";
import { Logo } from "./Logo";
import { company, primaryPhone } from "@/lib/site";
import { products } from "@/content/products";
import { industries } from "@/content/industries";
import { locations } from "@/content/locations";

export function Footer() {
  return (
    <footer className="on-dark relative mt-28 overflow-hidden bg-ink text-white">
      <div className="holes-light absolute inset-0 opacity-60" aria-hidden />
      <div className="wrap relative">
        <div className="grid gap-10 border-b border-white/10 py-16 md:grid-cols-[1.4fr_1fr] md:items-end">
          <p className="display-md max-w-2xl">Have a drawing, a sample or just a problem? <span className="serif text-white/60">We will make it flat, cut and on time.</span></p>
          <div className="flex flex-wrap gap-3 md:justify-end">
            <Link href="/get-a-quote" className="btn btn-primary" data-lead="footer-quote">Get a quote <span className="arr">→</span></Link>
            <a href={`tel:${primaryPhone.tel}`} className="btn btn-glass" data-lead="footer-call">{primaryPhone.display}</a>
          </div>
        </div>

        <div className="grid gap-12 py-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <Logo tone="light" />
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed text-white/60">
              Manufacturer of metal perforated sheets, expanded metal, laser cut parts and wire mesh in Talawade, Pune. A {company.group} company: wire mesh since 1970, perforation since 1980.
            </p>
            <address className="mt-6 not-italic text-[14px] leading-relaxed text-white/75">{company.address.full}</address>
            <ul className="mt-4 space-y-1 font-mono text-[13px] text-white/85">
              {company.phones.map((p) => <li key={p.tel}><a className="link-u" href={`tel:${p.tel}`}>{p.display}</a></li>)}
              <li><a className="link-u" href={`mailto:${company.email}`}>{company.email}</a></li>
            </ul>
          </div>
          <FooterCol title="Products" className="md:col-span-3">
            {products.slice(0, 11).map((p) => <li key={p.slug}><Link className="link-u" href={`/products/${p.slug}`}>{p.name}</Link></li>)}
            <li><Link className="link-u text-white" href="/products">All products →</Link></li>
          </FooterCol>
          <FooterCol title="Industries" className="md:col-span-2">
            {industries.map((i) => <li key={i.slug}><Link className="link-u" href={`/industries/${i.slug}`}>{i.name}</Link></li>)}
          </FooterCol>
          <div className="md:col-span-3">
            <FooterCol title="We supply">
              {locations.map((l) => <li key={l.slug}><Link className="link-u" href={`/locations/${l.slug}`}>{l.city}</Link></li>)}
            </FooterCol>
            <FooterCol title="Resources" className="mt-8">
              <li><Link className="link-u" href="/tools/perforated-sheet-calculator">Open area & weight calculator</Link></li>
              <li><Link className="link-u" href="/guides">Buyer guides</Link></li>
              <li><Link className="link-u" href="/gallery">Photo gallery</Link></li>
              <li><Link className="link-u" href="/faq">FAQ</Link></li>
              <li><Link className="link-u" href="/capabilities">Sizes & limits</Link></li>
            </FooterCol>
          </div>
        </div>
      </div>

      <div className="relative select-none overflow-hidden" aria-hidden>
        <p className="whitespace-nowrap text-center text-[17.5vw] font-extrabold leading-[.78] tracking-[-0.06em] text-white/[.06]" style={{ fontStretch: "125%" }}>PERFORATORS</p>
      </div>

      <div className="relative border-t border-white/10">
        <div className="wrap flex flex-col gap-3 py-6 pb-24 text-[12px] text-white/45 md:flex-row md:items-center md:justify-between md:pb-6">
          <p>© {new Date().getFullYear()} {company.name}. A {company.group} company. {company.certification} group.</p>
          <p className="flex flex-wrap gap-4">
            {company.sisterSites.map((s) => <a key={s.url} href={s.url} className="link-u" rel="noopener">{s.name}</a>)}
            <Link href="/privacy" className="link-u">Privacy</Link>
            <Link href="/sitemap.xml" className="link-u">Sitemap</Link>
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="font-mono text-[11px] uppercase tracking-[.12em] text-white/40">{title}</h2>
      <ul className="mt-4 grid gap-2 text-[14px] text-white/75">{children}</ul>
    </div>
  );
}
