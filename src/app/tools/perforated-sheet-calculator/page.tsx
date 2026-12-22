import Link from "next/link";
import type { Metadata } from "next";
import { Calculator } from "@/components/Calculator";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { Faq } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { buildMetadata, orgId } from "@/lib/seo";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Perforated Sheet Open Area & Weight Calculator (Free)",
  description: "Free calculator: perforated sheet open area %, weight in kg/m² and per sheet, ligament and hole count for round, square, slot and hex holes.",
  path: "/tools/perforated-sheet-calculator",
  keywords: ["perforated sheet calculator", "open area calculator", "perforated sheet weight calculator", "perforated metal open area"],
});

const faqs = [
  { q: "How is open area calculated?", a: "For round holes on a 60° staggered pitch, open area (%) = 90.69 × (hole diameter ÷ pitch)². For straight rows it is 78.54 × (D ÷ P)². Our guide lists formulas for square, slotted and hex holes." },
  { q: "How is the weight worked out?", a: "Weight (kg/m²) = thickness (mm) × density (g/cm³) × (1 − open area). Multiply by the sheet area for the sheet weight." },
  { q: "Why does it say laser cutting?", a: "A punched hole cannot be smaller than the sheet thickness, and we punch up to 12 mm. Outside those limits we laser cut, up to 14 mm." },
];

export default function CalcPage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 md:py-14">
          <Breadcrumbs items={[{ name: "Tools", path: "/tools/perforated-sheet-calculator" }, { name: "Open area & weight calculator", path: "/tools/perforated-sheet-calculator" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold md:text-6xl">Perforated sheet open area and weight calculator</h1>
          <p className="mt-5 max-w-2xl text-[17px] text-ink-2">Set the hole, pitch, thickness, metal and sheet size. You get open area, weight, ligament and hole count, checked against our punching and laser limits. Then send the spec for a price.</p>
        </div>
      </section>
      <div className="wrap mt-10">
        <Calculator />
        <p className="mt-6 text-[15px] text-ink-2">Want the maths? Read <Link href="/guides/perforated-sheet-open-area-formula" className="font-semibold text-cobalt link-u">open area formulas</Link> and <Link href="/guides/perforated-sheet-weight-calculation" className="font-semibold text-cobalt link-u">weight calculation</Link>.</p>
        <Faq faqs={faqs} title="About the calculator" />
      </div>
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: "Perforated sheet open area & weight calculator", url: `${SITE_URL}/tools/perforated-sheet-calculator`, applicationCategory: "EngineeringApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "INR" }, publisher: { "@id": orgId } }} />
    </>
  );
}
