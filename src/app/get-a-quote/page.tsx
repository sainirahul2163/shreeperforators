import { Suspense } from "react";
import type { Metadata } from "next";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { company } from "@/lib/site";

export const metadata: Metadata = buildMetadata({
  title: "Get a Quote: Perforated Sheets, Laser Cutting & Mesh",
  description: "Request a perforated sheet, laser cutting or mesh quote in a minute. Pick product and metal, add sizes, and send by form or WhatsApp.",
  path: "/get-a-quote",
});

export default function QuotePage() {
  return (
    <>
      <section className="border-b border-line">
        <div className="wrap py-12 md:py-14">
          <Breadcrumbs items={[{ name: "Get a quote", path: "/get-a-quote" }]} />
          <h1 className="mt-6 max-w-3xl text-4xl font-extrabold md:text-6xl">Get a quote</h1>
          <p className="mt-5 max-w-2xl text-[17px] text-ink-2">Pick what you need and fill in what you know. Leave the rest blank or describe the job, and we will work it out with you. Prefer to talk? Call {company.phones[0].display}.</p>
        </div>
      </section>
      <div className="wrap mt-10">
        <Suspense fallback={<div className="h-96" />}><QuoteBuilder /></Suspense>
      </div>
    </>
  );
}
