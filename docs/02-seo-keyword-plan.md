# SEO and keyword plan

> No paid keyword tool was available while this was written, so search volumes are not given. Before launch, pull India volumes and difficulty from Google Keyword Planner or Ahrefs for the clusters below and adjust priorities. The structure does not need to change.

## 1. What the search results look like today (Dec 2026 check)

Searches such as "perforated sheet manufacturer Pune" and "metal sheet perforators India" are dominated by **directories** (IndiaMART, TradeIndia, ExportersIndia, Dial4Trade) and small manufacturers' directory-built sites (for example Hemant Engineering Works, Om Wire Products, Shree Ganesh Perforated Industries, SLN Perforators, Shree Shyam Perforators, Mamta Perforators, Steel Perforators). The current shreeperforators.com is itself a directory-built template site.

Opportunity: very few competitors have fast, well-structured sites with real specs, schema, tools and guides. A focused site can outrank thin directory pages on long-tail and local queries first, then on head terms.

## 2. Keyword clusters and target pages

| Cluster | Example queries | Intent | Target page |
|---|---|---|---|
| Brand / head | metal sheet perforators, perforators Pune, perforated sheet manufacturer in Pune | Commercial, local | `/` and `/locations/pune` |
| Perforated sheet (generic) | metal perforated sheets, perforated plates, perforated screens, perforated metal sheet | Commercial | `/products/perforated-sheets` |
| By metal | SS perforated sheet, SS 304 / 316 perforated sheet, MS perforated sheet, aluminium perforated sheet, GI perforated sheet | Commercial | `/products/stainless-steel-perforated-sheet`, `/ms-…`, `/aluminium-…`, `/gi-…` |
| Decorative / architecture | decorative perforated sheet, perforated ceiling panel, perforated facade panel, jali sheet | Commercial | `/products/decorative-perforated-sheet`, `/industries/architecture-construction` |
| Expanded metal | expanded metal sheet, expanded mesh, expanded metal jali | Commercial | `/products/expanded-metal` |
| Laser cutting | laser cutting services Pune, CNC laser cutting job work, SS laser cutting | Commercial, local | `/products/laser-cutting`, `/locations/pimpri-chinchwad` |
| Turret punching / levelling | CNC turret punching Pune, sheet levelling | Commercial | `/products/cnc-turret-punching`, `/products/sheet-leveling` |
| Wire mesh | welded wire mesh manufacturer, GI welded mesh, crimped wire mesh, demister pad manufacturer, knitted wire mesh | Commercial | mesh product pages |
| Cable tray | perforated cable tray manufacturer, GI / HDG cable tray | Commercial | `/products/perforated-cable-tray` |
| Screens | vibrating screen plates, huller screen, de-stoner screen, dimple perforated sheet | Commercial | `/products/vibrating-screens`, `/products/special-screens` |
| Local | perforated sheet + Pimpri-Chinchwad / Bhosari / Chakan / Mumbai / Thane / Navi Mumbai / Nashik | Commercial, local | `/locations/*` |
| Industry | perforated sheet for silencer / acoustic panel / food industry / filter | Commercial | `/industries/*` |
| Informational | perforated sheet open area formula, perforated sheet weight calculation, SS 304 vs 316, perforated vs expanded metal, hole size vs thickness | Informational → lead | `/guides/*` |
| Tool | perforated sheet calculator, open area calculator, perforated sheet weight calculator | Tool | `/tools/perforated-sheet-calculator` |

One primary keyword per page; no two pages target the same primary keyword. Each product page's `primaryKeyword` and `keywords` live in `src/content/products.ts`.

## 3. On-page rules used

- Title: primary keyword first, brand or location last, ≤ ~60 characters where possible.
- H1: natural phrase containing the primary keyword; one per page.
- Meta description: concrete specs (12 mm, 14 mm, 2200 × 4000 mm) + location + call to action.
- Intro paragraph answers "what, where, how big" in the first 2 sentences.
- Every product page: spec table, materials, applications, FAQ (FAQPage schema), related products, industries it is used in, quote CTA with product pre-filled.
- Internal links: home → products → related products / industries / guides / calculator; locations → popular products; guides → calculator and quote builder; footer links to every product, industry and location.

## 4. Technical SEO (built)

- Static rendering for every content page; fast LCP (no hero image).
- `sitemap.xml`, `robots.txt`, canonical tags, `en-IN`, geo meta.
- JSON-LD: Organization + LocalBusiness (address, geo, phones, ISO credential, parent organisation), WebSite, BreadcrumbList, Product (no fake prices or reviews), FAQPage, Article, WebApplication, ItemList.
- Permanent redirects for all 19 old URLs (`next.config.ts`).
- `NEXT_PUBLIC_NOINDEX=1` for preview / staging so it never competes with live sites.

## 5. Off-page and local SEO (client / agency actions)

1. **Google Business Profile** for "Shree Perforators", Gat No. 94, Talawade. Category: "Metal fabricator" / "Steel fabricator" / "Manufacturer". Add products, photos, link the new site. Ask every happy customer for a review using the existing review link.
2. **NAP consistency**: jaishreegroup.com currently shows Shree Perforators' address, phone and email as the group's main contact. Keep the group site's contact clearly labelled as the group, and make sure each unit's Google profile points to its own site.
3. Update the **IndiaMART / TradeIndia / JustDial** listings to link to the new site.
4. Link between sister sites sparingly and honestly ("A Jai Shree Group company"). Do not build link networks between the six sites.
5. Promote the **calculator and guides** to fabricators and architects (LinkedIn, WhatsApp groups); they are the most linkable assets.

## 6. A realistic note on "only our websites should show"

Several group sites can rank for the same query only when each is clearly a different business or plant with its own unique content. Google filters near-duplicate sites from the same owner. So each of the six sites should own a different focus (unit, city, product line) and never reuse text. This site owns: the Talawade unit, Pune and its industrial belt, the full product catalogue, and the buyer tools.

## 7. After launch

- Submit sitemap in Google Search Console; monitor coverage and the 301s.
- Track queries per page; expand a guide or location page when it starts getting impressions.
- Add one guide per month (ideas: perforated sheet for acoustic panels, choosing hole size for filters, powder coating perforated sheet, mill test certificates explained).
