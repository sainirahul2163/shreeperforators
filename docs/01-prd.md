# Shree Perforators website: Product Requirements Document

| | |
|---|---|
| Client | Shree Perforators (Jai Shree Group), Talawade, Pune |
| Agency | Viralbizz |
| Site | Third of six Jai Shree Group sites (after jaishreegroup.com and jaishreeind.com) |
| Domain | Not decided: www.shreeperforators.com or a new domain (set with `NEXT_PUBLIC_SITE_URL`) |
| Status | v1 built, waiting on client facts and domain decision |

## 1. Goal

Rank on page 1 of Google India for buyers searching for perforated sheets, metal sheet perforators and related products, especially with Pune / Maharashtra intent, and turn that traffic into enquiries (form, WhatsApp, call).

### Success metrics (first 6 months after launch)
- Organic sessions from India, month on month.
- Top-10 rankings for the primary keyword set in `02-seo-keyword-plan.md`.
- Leads: form submissions + WhatsApp clicks + call clicks (tracked as `generate_lead` / `lead_click` events in GTM / GA4).
- Lead-to-quote rate (tracked by the sales team).

## 2. Audience

1. **Purchase and procurement** at OEMs and component makers (automotive in Chakan / Bhosari, appliances, pharma, food machinery). Want: specs, limits, reliability, fast quote.
2. **Fabricators and engineers** who need perforated or laser cut parts to drawing. Want: thickness limits, hole rules, turnaround, job work.
3. **Architects, interior designers, contractors** for facades, ceilings, railings. Want: patterns, finishes, inspiration.
4. **Maintenance teams** replacing screens, sieves and demister pads. Want: "can you match this sample".

## 3. Positioning vs. sister sites

| Site | Positioning | Look |
|---|---|---|
| jaishreegroup.com | Group corporate site, all units | Dark, orange, hexagon mesh |
| jaishreeind.com | Mumbai (Bhayandar) plant, "built to drawing", pattern designer | Dark, orange, bold uppercase grotesk |
| **shreeperforators.com (this)** | **Pune (Talawade) plant: metal sheet perforators, full product catalogue, buyer tools** | **Graphite and warm paper, Jai Shree flame orange as the one accent, factory-film hero, buyer tools up front (see 07-design-system)** |

Content is written fresh for this site so it does not duplicate the sister sites.

## 4. Scope (v1, built)

- Home with keyword H1, engineering-drawing hero, product index, process, industries, story, guides, locations, FAQ.
- 16 product / process pages (perforated sheets by metal, decorative, expanded metal, laser cutting, turret punching, levelling, welded mesh, knitted mesh / demister pads, cable trays, crimped mesh, vibrating screens, special screens).
- 8 industry pages, 7 location pages, 7 buyer guides.
- **Open area & weight calculator** (free tool, linkable, captures spec → quote).
- **Quote builder** (4-step RFQ that summarises the spec and sends by form or WhatsApp).
- About, Capabilities (sizes and limits), Contact (map), FAQ, Privacy, 404.
- Technical SEO: metadata per page, canonical, Open Graph image, JSON-LD (Organization + LocalBusiness, WebSite, BreadcrumbList, Product, FAQPage, Article, WebApplication, ItemList), XML sitemap, robots, 301/308 redirects from every old `.html` URL, security headers.
- Lead capture: sticky mobile bar (Call / WhatsApp / Quote), floating WhatsApp on desktop, CTA on every page, `/api/enquiry` endpoint with webhook and email delivery.

## 5. Out of scope (v1) / later

- Real photography and factory video (site uses generated vector art until photos arrive; see `05-content-sources.md`).
- Hindi / Marathi versions.
- Blog CMS (guides are in code; move to a CMS if the client will publish often).
- Product price lists.

## 6. Functional requirements

| ID | Requirement |
|---|---|
| F1 | Every page has one H1 with its target keyword, unique title and meta description, canonical URL. |
| F2 | Every page shows at least one way to call, WhatsApp and request a quote without scrolling on mobile (sticky bar). |
| F3 | Quote builder works without JavaScript errors, pre-fills product from `?product=` and spec from `?spec=`, and always offers WhatsApp. |
| F4 | `/api/enquiry` delivers to webhook and / or email; if neither is configured it returns 503 and the UI falls back to WhatsApp. |
| F5 | Calculator computes open area, ligament, kg/m², sheet weight, hole count and flags when a spec exceeds published limits. |
| F6 | Old URLs from shreeperforators.com redirect permanently to their new equivalents. |
| F7 | No company fact appears that is not in `src/lib/site.ts` or sourced in `05-content-sources.md`. |

## 7. Non-functional requirements

- Core Web Vitals "good" on mobile: LCP < 2.5 s, CLS < 0.1, INP < 200 ms. Static pages, no hero image download, fonts self-hosted.
- ~103 kB shared JS; most pages are static HTML.
- WCAG 2.1 AA: skip link, focus styles, labelled inputs, sufficient contrast, reduced-motion respected.
- Works on Vercel (recommended) or any Node 20+ host.

## 8. Open questions for the client

See the end of `05-content-sources.md`.
