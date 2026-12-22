import Link from "next/link";
import { Logo } from "./Logo";
import { WaIcon } from "./ActionBar";
import { BackToTop } from "./BackToTop";
import { company, primaryPhone, waLink, limits } from "@/lib/site";
import { products } from "@/content/products";
import { industries } from "@/content/industries";
import { locations } from "@/content/locations";

const Icon = {
  phone: <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />,
  mail: <path d="M4 6h16v12H4zM4 7l8 6 8-6" />,
  pin: <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Zm0-9a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />,
};

function Svg({ d }: { d: React.ReactNode }) {
  return <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden>{d}</svg>;
}

const social = [
  { name: "LinkedIn", url: company.social.linkedin, d: "M6.5 8.5v10M6.5 5.5v.01M10.5 18.5v-6a3 3 0 0 1 6 0v6M10.5 12.5v6" },
  { name: "Facebook", url: company.social.facebook, d: "M14 8h2V4.5h-2.5A3.5 3.5 0 0 0 10 8v2.5H8V14h2v6h3.5v-6H16l.5-3.5h-3V8.5A.5.5 0 0 1 14 8Z" },
  { name: "Instagram", url: company.social.instagram, d: "M7.5 3.5h9a4 4 0 0 1 4 4v9a4 4 0 0 1-4 4h-9a4 4 0 0 1-4-4v-9a4 4 0 0 1 4-4ZM12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7ZM17 7v.01" },
];

export function Footer() {
  return (
    <footer className="on-dark relative mt-28 bg-ink text-white">
      {/* Contact strip */}
      <div className="border-b border-white/10">
        <div className="wrap grid gap-px py-12 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          <a href={`tel:${primaryPhone.tel}`} className="group rounded-xl p-5 transition-colors hover:bg-white/[.04]" data-lead="footer-call">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-cobalt text-white"><Svg d={Icon.phone} /></span>
            <span className="mt-4 block text-[13px] font-semibold uppercase tracking-[.08em] text-white/50">Call sales</span>
            <span className="mt-1 block text-lg font-semibold group-hover:text-signal">{primaryPhone.display}</span>
            <span className="mt-1 block text-[13px] text-white/50">{company.phones.slice(1).map((p) => p.display).join(" · ")}</span>
          </a>
          <a href={waLink()} target="_blank" rel="noopener" className="group rounded-xl p-5 transition-colors hover:bg-white/[.04]" data-lead="footer-whatsapp">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-[#1f9d55] text-white"><WaIcon /></span>
            <span className="mt-4 block text-[13px] font-semibold uppercase tracking-[.08em] text-white/50">WhatsApp a drawing</span>
            <span className="mt-1 block text-lg font-semibold group-hover:text-signal">Chat with the plant</span>
            <span className="mt-1 block text-[13px] text-white/50">Photo, PDF or DXF, with metal and quantity</span>
          </a>
          <a href={`mailto:${company.email}`} className="group rounded-xl p-5 transition-colors hover:bg-white/[.04]" data-lead="footer-email">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-white/10 text-white"><Svg d={Icon.mail} /></span>
            <span className="mt-4 block text-[13px] font-semibold uppercase tracking-[.08em] text-white/50">Email</span>
            <span className="mt-1 block break-all text-lg font-semibold group-hover:text-signal">{company.email}</span>
            <span className="mt-1 block text-[13px] text-white/50">For drawings, RFQs and tenders</span>
          </a>
          <a href={company.mapsUrl} target="_blank" rel="noopener" className="group rounded-xl p-5 transition-colors hover:bg-white/[.04]" data-lead="footer-directions">
            <span className="grid h-11 w-11 place-items-center rounded-lg bg-white/10 text-white"><Svg d={Icon.pin} /></span>
            <span className="mt-4 block text-[13px] font-semibold uppercase tracking-[.08em] text-white/50">Visit the plant</span>
            <span className="mt-1 block text-lg font-semibold group-hover:text-signal">{company.address.locality}, {company.address.city}</span>
            <span className="mt-1 block text-[13px] text-white/50">Get directions on Google Maps ↗</span>
          </a>
        </div>
      </div>

      <div className="wrap grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-4">
          <Logo tone="light" size="lg" />
          <p className="mt-5 text-[13px] font-semibold uppercase tracking-[.16em] text-signal">{company.tagline.replace(/·/g, "•")}</p>
          <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-white/60">
            Manufacturer of metal perforated sheets, expanded metal, laser cut parts and wire mesh in Talawade, Pune. A {company.group} company: wire mesh since 1970, perforation since 1980.
          </p>
          <address className="mt-5 max-w-sm not-italic text-[14px] leading-relaxed text-white/70">{company.address.full}</address>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            {social.map((x) => (
              <a key={x.name} href={x.url} target="_blank" rel="noopener" aria-label={`${company.group} on ${x.name}`} className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white/75 transition-colors hover:border-white/40 hover:text-white">
                <svg viewBox="0 0 24 24" className="h-[18px] w-[18px]" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden><path d={x.d} /></svg>
              </a>
            ))}
            <a href={company.googleReviewUrl} target="_blank" rel="noopener" className="ml-1 inline-flex h-10 items-center gap-2 rounded-lg border border-white/15 px-3 text-[13.5px] font-semibold text-white/85 transition-colors hover:border-white/40">
              <span className="text-[#fbbc04]" aria-hidden>★</span> Review us on Google
            </a>
          </div>
        </div>

        <FooterCol title="Products" className="md:col-span-3">
          {products.slice(0, 10).map((p) => <li key={p.slug}><Link className="link-u" href={`/products/${p.slug}`}>{p.name}</Link></li>)}
          <li><Link className="link-u font-semibold text-white" href="/products">All {products.length} products →</Link></li>
        </FooterCol>
        <FooterCol title="Industries" className="md:col-span-2">
          {industries.map((i) => <li key={i.slug}><Link className="link-u" href={`/industries/${i.slug}`}>{i.name}</Link></li>)}
        </FooterCol>
        <div className="grid grid-cols-2 gap-8 md:col-span-3 md:grid-cols-1">
          <FooterCol title="Company">
            <li><Link className="link-u" href="/about">About us</Link></li>
            <li><Link className="link-u" href="/capabilities">Capabilities & limits</Link></li>
            <li><Link className="link-u" href="/gallery">Photo gallery</Link></li>
            <li><Link className="link-u" href="/tools/perforated-sheet-calculator">Open area calculator</Link></li>
            <li><Link className="link-u" href="/guides">Buyer guides</Link></li>
            <li><Link className="link-u" href="/faq">FAQ</Link></li>
            <li><Link className="link-u" href="/contact">Contact</Link></li>
          </FooterCol>
          <FooterCol title="We supply">
            {locations.map((l) => <li key={l.slug}><Link className="link-u" href={`/locations/${l.slug}`}>{l.city}</Link></li>)}
          </FooterCol>
        </div>
      </div>

      <div className="wrap">
        <div className="grid gap-4 rounded-2xl border border-white/10 bg-white/[.03] p-5 sm:grid-cols-2 lg:grid-cols-4">
          {[
            [company.certification, "Certified company"],
            [`Up to ${limits.maxPerforationThicknessMm} mm`, "CNC perforation"],
            [`Up to ${limits.maxLaserThicknessMm} mm`, "Fibre laser cutting"],
            [`${limits.maxSheetMm.w} × ${limits.maxSheetMm.l} mm`, "Largest sheet"],
          ].map(([v, l]) => (
            <div key={l} className="flex items-center gap-3">
              <span className="h-8 w-1 rounded-full bg-cobalt" aria-hidden />
              <span><span className="block font-semibold">{v}</span><span className="block text-[13px] text-white/50">{l}</span></span>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 border-t border-white/10">
        <div className="wrap flex flex-col gap-4 py-6 pb-24 text-[13px] text-white/45 md:flex-row md:items-center md:justify-between md:pb-6 lg:pr-20">
          <p>© {new Date().getFullYear()} {company.name}. A {company.group} company.</p>
          <p className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {company.sisterSites.map((s) => <a key={s.url} href={s.url} className="link-u" rel="noopener">{s.name}</a>)}
            <Link href="/privacy" className="link-u">Privacy</Link>
            <Link href="/sitemap.xml" className="link-u">Sitemap</Link>
            <BackToTop />
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, children, className = "" }: { title: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <h2 className="text-[13px] font-semibold uppercase tracking-[.1em] text-white">{title}</h2>
      <ul className="mt-4 grid gap-2.5 text-[14.5px] text-white/65">{children}</ul>
    </div>
  );
}
