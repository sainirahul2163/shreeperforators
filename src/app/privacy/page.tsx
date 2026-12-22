import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { buildMetadata } from "@/lib/seo";
import { company } from "@/lib/site";

export const metadata: Metadata = buildMetadata({ title: "Privacy Policy | Shree Perforators", description: "How Shree Perforators uses the details you send through this website.", path: "/privacy" });

export default function Privacy() {
  return (
    <div className="wrap max-w-3xl py-12 md:py-16">
      <Breadcrumbs items={[{ name: "Privacy", path: "/privacy" }]} />
      <h1 className="mt-6 text-4xl font-extrabold">Privacy policy</h1>
      {/* TODO(client): have this reviewed before launch. */}
      <div className="prose-spec mt-8">
        <p>When you send an enquiry through this website, by form, WhatsApp, phone or email, we receive the details you give us: your name, phone number, email, company, city and your requirement. We use them only to reply to your enquiry, prepare a quote and supply your order.</p>
        <p>We do not sell your details. Enquiries may be stored in our email or a spreadsheet used by our sales team. The site may use analytics to understand which pages are useful; this does not identify you personally.</p>
        <p>To ask what we hold about you or to have it deleted, write to {company.email}.</p>
      </div>
    </div>
  );
}
