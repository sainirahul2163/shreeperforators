"use client";
import Link from "next/link";
import Image from "next/image";
import { useRef, useState } from "react";
import { PerfArt } from "./PerfArt";
import type { Art } from "@/content/products";

export type IndexItem = { slug: string; name: string; short: string; category: string; art: Art; img?: string };

/** Editorial product list; a photo (or pattern) follows the cursor on desktop. */
export function ProductIndex({ items }: { items: IndexItem[] }) {
  const [active, setActive] = useState<number | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const preview = useRef<HTMLDivElement>(null);

  function move(e: React.MouseEvent) {
    const b = box.current?.getBoundingClientRect();
    if (!b || !preview.current) return;
    preview.current.style.transform = `translate3d(${e.clientX - b.left - 160}px, ${e.clientY - b.top - 110}px, 0)`;
  }

  return (
    <div ref={box} className="relative" onMouseMove={move} onMouseLeave={() => setActive(null)}>
      <ol className="border-t border-ink">
        {items.map((p, i) => (
          <li key={p.slug} onMouseEnter={() => setActive(i)}>
            <Link href={`/products/${p.slug}`} className="group relative grid grid-cols-[2.25rem_1fr_auto] items-center gap-4 border-b border-line py-6 md:grid-cols-[4rem_1.3fr_1fr_auto] md:gap-8 md:py-7">
              <span className="font-mono text-[13px] text-ink-3">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[1.45rem] font-bold leading-tight transition-[color,transform] duration-500 group-hover:translate-x-2 group-hover:text-cobalt md:text-[2.1rem]" style={{ fontStretch: "118%", letterSpacing: "-0.03em" }}>{p.name}</span>
              <span className="hidden text-[15px] leading-snug text-ink-2 md:block">{p.short}</span>
              <span className="grid h-11 w-11 place-items-center rounded-full border border-line-2 text-ink transition-all duration-500 group-hover:rotate-[-45deg] group-hover:border-cobalt group-hover:bg-cobalt group-hover:text-white" aria-hidden>→</span>
            </Link>
          </li>
        ))}
      </ol>
      <div ref={preview} aria-hidden className="pointer-events-none absolute left-0 top-0 z-10 hidden h-[220px] w-[320px] will-change-transform lg:block" style={{ transition: "transform .45s cubic-bezier(.16,1,.3,1)" }}>
        <div className={`relative h-full w-full overflow-hidden rounded-2xl shadow-2xl shadow-ink/30 transition-[opacity,scale] duration-300 ${active === null ? "scale-90 opacity-0" : "scale-100 opacity-100"}`}>
          {items.map((p, i) => (
            <div key={p.slug} className={`absolute inset-0 transition-opacity duration-300 ${active === i ? "opacity-100" : "opacity-0"}`}>
              {p.img ? <Image src={p.img} alt="" fill sizes="320px" className="object-cover" /> : <PerfArt art={p.art} className="h-full w-full" />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
