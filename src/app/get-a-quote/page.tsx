import { Suspense } from "react";
import type { Metadata } from "next";
import { QuoteBuilder } from "@/components/QuoteBuilder";
import { PageHero } from "@/components/PageHero";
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
      <PageHero crumbs={[{ name: "Get a quote", path: "/get-a-quote" }]} label="Request for quote" title={<>Get a quote</>} intro={<p>Pick what you need and fill in what you know. Leave the rest blank or describe the job, and we will work it out with you. Prefer to talk? Call {company.phones[0].display}.</p>} photo="laser" />
      <div className="wrap mt-10">
        <Suspense fallback={<div className="h-96" />}><QuoteBuilder /></Suspense>
      </div>
    </>
  );
}
