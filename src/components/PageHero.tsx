import Image from "next/image";
import { Breadcrumbs } from "./Breadcrumbs";
import { photos, type PhotoKey } from "@/content/media";

/** Dark, photo-backed header for inner pages. Keeps one H1 per page. */
export function PageHero({ crumbs, label, title, intro, photo, children, aside }: {
  crumbs: { name: string; path: string }[];
  label?: string;
  title: React.ReactNode;
  intro?: React.ReactNode;
  photo?: PhotoKey;
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  const p = photo ? photos[photo] : null;
  return (
    <section className="on-dark relative -mt-[var(--hh)] overflow-hidden bg-graphite pt-[var(--hh)] text-white">
      {p && (
        <div className="absolute inset-0">
          <Image src={p.src} alt="" fill priority sizes="100vw" className="ken object-cover opacity-45" />
          <div className="absolute inset-0 bg-gradient-to-r from-graphite via-graphite/85 to-graphite/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-graphite via-transparent to-transparent" />
        </div>
      )}
      {!p && <div className="holes-light absolute inset-0" aria-hidden />}
      <div className="grain" aria-hidden />
      <div className={`wrap relative grid gap-10 pb-16 pt-10 md:pb-24 md:pt-14 ${aside ? "lg:grid-cols-[1.25fr_1fr] lg:items-end" : ""}`}>
        <div>
          <Breadcrumbs items={crumbs} tone="light" />
          {label && <p className="label rise mt-10"><span>{label}</span></p>}
          <h1 className="display-lg rise d1 mt-5 max-w-4xl">{title}</h1>
          {intro && <div className="rise d2 mt-6 max-w-2xl text-[17px] leading-relaxed text-white/75">{intro}</div>}
          {children && <div className="rise d3 mt-8 flex flex-wrap gap-3">{children}</div>}
        </div>
        {aside && <div className="rise d3">{aside}</div>}
      </div>
    </section>
  );
}
