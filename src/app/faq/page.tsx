import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { CtaBand } from "@/components/CtaBand";
import { buildMetadata } from "@/lib/seo";
import { products } from "@/content/products";

export const metadata: Metadata = buildMetadata({
  title: "Perforated Sheet FAQ | Sizes, Thickness, Materials, Ordering",
  description: "Answers to common questions about perforated sheets, expanded metal, laser cutting, wire mesh and ordering from Shree Perforators, Pune.",
  path: "/faq",
});

export default function FaqPage() {
  const seen = new Set<string>();
  const all = products.flatMap((p) => p.faqs).filter((f) => (seen.has(f.q) ? false : (seen.add(f.q), true)));
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 md:py-16">
          <Breadcrumbs items={[{ name: "FAQ", path: "/faq" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold md:text-6xl">Frequently asked questions</h1>
        </div>
      </section>
      <div className="wrap max-w-4xl"><Faq faqs={all} title="Everything buyers ask us" schema={false} /></div>
      <CtaBand />
    </>
  );
}
