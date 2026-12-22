import Link from "next/link";
import { JsonLd } from "./JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

export function Breadcrumbs({ items, tone = "dark" }: { items: { name: string; path: string }[]; tone?: "dark" | "light" }) {
  const all = [{ name: "Home", path: "/" }, ...items];
  const base = tone === "light" ? "text-white/50" : "text-ink-3";
  const cur = tone === "light" ? "text-white/85" : "text-ink-2";
  return (
    <>
      <nav aria-label="Breadcrumb" className={`font-mono text-[11px] uppercase tracking-[.1em] ${base}`}>
        <ol className="flex flex-wrap items-center gap-2">
          {all.map((it, i) => (
            <li key={it.path} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden className="opacity-60">/</span>}
              {i === all.length - 1 ? <span aria-current="page" className={cur}>{it.name}</span> : <Link href={it.path} className="hover:text-cobalt">{it.name}</Link>}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd data={breadcrumbSchema(all)} />
    </>
  );
}
