import { JsonLd } from "./JsonLd";
import { faqSchema } from "@/lib/seo";

export function Faq({ faqs, title = "Questions buyers ask", schema = true }: { faqs: { q: string; a: string }[]; title?: string; schema?: boolean }) {
  if (!faqs.length) return null;
  return (
    <section aria-labelledby="faq-h" className="mt-20">
      <p className="eyebrow">FAQ</p>
      <h2 id="faq-h" className="mt-3 text-3xl font-bold">{title}</h2>
      <div className="mt-8 divide-y divide-line border-y border-line">
        {faqs.map((f) => (
          <details key={f.q} className="group py-5">
            <summary className="flex items-start justify-between gap-6 text-[17px] font-semibold">
              <span>{f.q}</span>
              <span className="faq-plus mt-0.5 font-mono text-xl leading-none text-cobalt transition-transform">+</span>
            </summary>
            <p className="mt-3 max-w-3xl leading-relaxed text-ink-2">{f.a}</p>
          </details>
        ))}
      </div>
      {schema && <JsonLd data={faqSchema(faqs)} />}
    </section>
  );
}
