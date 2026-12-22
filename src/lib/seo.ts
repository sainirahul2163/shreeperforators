import type { Metadata } from "next";
import { SITE_URL, company } from "./site";

type MetaInput = { title: string; description: string; path: string; keywords?: string[]; type?: "website" | "article"; absoluteTitle?: boolean };

export function buildMetadata({ title, description, path, keywords, type = "website", absoluteTitle }: MetaInput): Metadata {
  const url = `${SITE_URL}${path === "/" ? "" : path}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    keywords,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: company.name, locale: "en_IN", type },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const orgId = `${SITE_URL}/#organization`;
export const websiteId = `${SITE_URL}/#website`;

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": ["Organization", "LocalBusiness"],
    "@id": orgId,
    name: company.name,
    alternateName: company.alternateNames,
    url: SITE_URL,
    logo: `${SITE_URL}/logo.svg`,
    image: `${SITE_URL}/opengraph-image`,
    description: company.description,
    email: company.email,
    telephone: company.phones[0].tel,
    foundingDate: String(company.founded.group),
    parentOrganization: { "@type": "Organization", name: company.group, url: company.groupUrl },
    address: {
      "@type": "PostalAddress",
      streetAddress: company.address.street,
      addressLocality: `${company.address.locality}, ${company.address.city}`,
      addressRegion: company.address.region,
      postalCode: company.address.postalCode,
      addressCountry: company.address.country,
    },
    geo: { "@type": "GeoCoordinates", latitude: company.geo.lat, longitude: company.geo.lng },
    hasMap: company.mapsUrl,
    areaServed: ["Pune", "Pimpri-Chinchwad", "Mumbai", "Thane", "Navi Mumbai", "Nashik", "Maharashtra", "India"],
    contactPoint: company.phones.map((p) => ({ "@type": "ContactPoint", telephone: p.tel, contactType: "sales", areaServed: "IN", availableLanguage: ["en", "hi", "mr"] })),
    hasCredential: { "@type": "EducationalOccupationalCredential", credentialCategory: "certification", name: company.certification },
    knowsAbout: ["Perforated sheets", "Expanded metal", "CNC laser cutting", "Turret punching", "Wire mesh", "Demister pads", "Cable trays"],
    sameAs: Object.values(company.social),
  };
}

export function websiteSchema() {
  return { "@context": "https://schema.org", "@type": "WebSite", "@id": websiteId, url: SITE_URL, name: company.name, publisher: { "@id": orgId }, inLanguage: "en-IN" };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: `${SITE_URL}${it.path === "/" ? "" : it.path}` })),
  };
}

export function faqSchema(faqs: { q: string; a: string }[]) {
  return { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
}
