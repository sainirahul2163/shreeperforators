import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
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
      <PageHero crumbs={[{ name: "FAQ", path: "/faq" }]} label="FAQ" title={<>Frequently asked questions</>} />
      <div className="wrap max-w-4xl"><Faq faqs={all} title="Everything buyers ask us" schema={false} /></div>
      <CtaBand />
    </>
  );
}
