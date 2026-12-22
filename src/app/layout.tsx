import type { Metadata, Viewport } from "next";
import "./globals.css";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { ActionBar } from "@/components/ActionBar";
import { JsonLd } from "@/components/JsonLd";
import { Analytics } from "@/components/Analytics";
import { RevealObserver } from "@/components/Reveal";
import { SITE_URL, company } from "@/lib/site";
import { organizationSchema, websiteSchema } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: "Metal Sheet Perforators & Perforated Sheet Manufacturer in Pune | Shree Perforators", template: "%s" },
  description: company.description,
  applicationName: company.name,
  authors: [{ name: company.name }],
  formatDetection: { telephone: true },
  robots: process.env.NEXT_PUBLIC_NOINDEX === "1" ? { index: false, follow: false } : { index: true, follow: true, "max-image-preview": "large" },
  verification: { google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || undefined },
  other: { "geo.region": "IN-MH", "geo.placename": "Pune", "geo.position": `${company.geo.lat};${company.geo.lng}`, ICBM: `${company.geo.lat}, ${company.geo.lng}` },
};

export const viewport: Viewport = { themeColor: "#0b0f15", width: "device-width", initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN">
      <body className="min-h-screen pb-16 antialiased md:pb-0">
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-ink focus:px-4 focus:py-2 focus:text-paper">Skip to content</a>
        <Header />
        <main id="main" className="pt-[var(--hh)]">{children}</main>
        <Footer />
        <ActionBar />
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Analytics />
        <RevealObserver />
        <noscript><style>{"[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}"}</style></noscript>
      </body>
    </html>
  );
}
