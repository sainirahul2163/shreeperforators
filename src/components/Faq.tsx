import { JsonLd } from "./JsonLd";
import { faqSchema } from "@/lib/seo";

export function Faq({ faqs, title = "Questions buyers ask", schema = true, stacked = false }: { faqs: { q: string; a: string }[]; title?: string; schema?: boolean; stacked?: boolean }) {
  if (!faqs.length) return null;
  return (
    <section aria-labelledby="faq-h" className={`mt-24 grid gap-10 ${stacked ? "" : "lg:grid-cols-[0.8fr_1.4fr]"}`}>
      <div>
        <p className="label"><span className="n">FAQ</span></p>
        <h2 id="faq-h" className="display-md mt-4 max-w-md">{title}</h2>
      </div>
      <div className="border-t border-ink/80">
        {faqs.map((f) => (
          <details key={f.q} className="group border-b border-line py-6">
            <summary className="flex items-start justify-between gap-6 text-[18px] font-semibold leading-snug">
              <span>{f.q}</span>
              <span className="faq-plus grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line-2 text-lg leading-none text-cobalt transition-transform duration-300 group-hover:border-cobalt">+</span>
            </summary>
            <p className="mt-3 max-w-2xl pr-10 leading-relaxed text-ink-2">{f.a}</p>
          </details>
        ))}
      </div>
      {schema && <JsonLd data={faqSchema(faqs)} />}
    </section>
  );
}
