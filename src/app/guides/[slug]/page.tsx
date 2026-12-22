import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { guides, guideBySlug, type Block } from "@/content/guides";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CtaBand } from "@/components/CtaBand";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, orgId } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export function generateStaticParams() { return guides.map((g) => ({ slug: g.slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const g = guideBySlug((await params).slug);
  return g ? buildMetadata({ title: g.metaTitle, description: g.metaDescription, path: `/guides/${g.slug}`, keywords: g.keywords, type: "article" }) : {};
}

function Render({ b }: { b: Block }) {
  switch (b.t) {
    case "p": return <p>{b.text}</p>;
    case "h2": return <h2>{b.text}</h2>;
    case "ul": return <ul>{b.items.map((x) => <li key={x}>{x}</li>)}</ul>;
    case "ol": return <ol>{b.items.map((x) => <li key={x}>{x}</li>)}</ol>;
    case "formula": return (
      <div className="not-prose my-6 border border-ink bg-card">
        <div className="border-b border-line bg-paper-2 px-4 py-2 font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">{b.label}</div>
        <div className="overflow-x-auto px-4 py-5 font-mono text-lg text-cobalt-2 md:text-xl">{b.expr}</div>
      </div>
    );
    case "table": return (
      <div className="my-6 overflow-x-auto">
        <table className="spec-table plate">
          {b.caption && <caption className="mb-2 text-left text-sm text-ink-3">{b.caption}</caption>}
          <thead><tr>{b.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
          <tbody>{b.rows.map((r) => <tr key={r.join()}>{r.map((c, i) => <td key={i} className={i ? "font-mono text-[13px]" : ""}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    );
    case "note": return <p className="!text-[15px] border-l-4 border-signal bg-card p-4">{b.text}</p>;
    case "cta": return (
      <div className="my-8 grid items-center gap-4 border border-cobalt bg-cobalt-soft p-5 sm:grid-cols-[1fr_auto]">
        <p className="!m-0 !text-ink">{b.text}</p>
        <Link href={b.href} className="btn btn-primary">{b.label}</Link>
      </div>
    );
  }
}

export default async function GuidePage({ params }: { params: Promise<{ slug: string }> }) {
  const g = guideBySlug((await params).slug);
  if (!g) notFound();
  const related = g.related.map(guideBySlug).filter(Boolean) as typeof guides;
  return (
    <>
      <article>
        <header className="border-b border-line">
          <div className="wrap max-w-4xl py-12 md:py-16">
            <Breadcrumbs items={[{ name: "Guides", path: "/guides" }, { name: g.title.split(":")[0], path: `/guides/${g.slug}` }]} />
            <h1 className="mt-8 text-3xl font-extrabold leading-[1.06] md:text-5xl">{g.title}</h1>
            <p className="mt-5 text-[17px] text-ink-2">{g.summary}</p>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-[.12em] text-ink-3">Shree Perforators technical team · Updated {new Date(g.updated).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })} · {g.readMins} min read</p>
          </div>
        </header>
        <div className="wrap max-w-4xl">
          <div className="prose-spec mt-10">{g.blocks.map((b, i) => <Render key={i} b={b} />)}</div>
          {related.length > 0 && (
            <aside className="mt-16 border-t border-line pt-8">
              <h2 className="font-mono text-[11px] uppercase tracking-[.14em] text-ink-3">Read next</h2>
              <ul className="mt-4 space-y-3">{related.map((r) => <li key={r.slug}><Link href={`/guides/${r.slug}`} className="text-lg font-bold hover:text-cobalt">{r.title} →</Link></li>)}</ul>
            </aside>
          )}
        </div>
      </article>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Article", headline: g.title, description: g.metaDescription,
        datePublished: g.published, dateModified: g.updated, mainEntityOfPage: `${SITE_URL}/guides/${g.slug}`,
        author: { "@id": orgId }, publisher: { "@id": orgId }, inLanguage: "en-IN",
      }} />
      <CtaBand />
    </>
  );
}
