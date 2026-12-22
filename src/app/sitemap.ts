import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { products } from "@/content/products";
import { industries } from "@/content/industries";
import { locations } from "@/content/locations";
import { guides } from "@/content/guides";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({ url: `${SITE_URL}${path}`, lastModified: now, changeFrequency, priority });
  return [
    u("", 1, "weekly"),
    u("/products", 0.9, "weekly"),
    ...products.map((p) => u(`/products/${p.slug}`, p.category === "Perforated sheet" ? 0.9 : 0.8)),
    u("/get-a-quote", 0.8),
    u("/tools/perforated-sheet-calculator", 0.8),
    u("/industries", 0.7),
    ...industries.map((i) => u(`/industries/${i.slug}`, 0.7)),
    u("/locations", 0.7),
    ...locations.map((l) => u(`/locations/${l.slug}`, 0.7)),
    u("/guides", 0.6, "weekly"),
    ...guides.map((g) => ({ ...u(`/guides/${g.slug}`, 0.6), lastModified: new Date(g.updated) })),
    u("/capabilities", 0.6),
    u("/gallery", 0.5),
    u("/about", 0.5),
    u("/contact", 0.6),
    u("/faq", 0.5),
    u("/privacy", 0.1, "yearly"),
  ];
}
