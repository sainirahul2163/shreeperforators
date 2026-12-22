# System architecture

## Stack

| Layer | Choice | Why |
|---|---|---|
| Framework | Next.js 15 (App Router), React 19, TypeScript | Static generation for SEO, one route handler for leads, same family as jaishreeind.com |
| Styling | Tailwind CSS v4 with a custom theme (`src/app/globals.css`) | Small CSS, design tokens in one place |
| Fonts | Archivo (variable, width axis) and JetBrains Mono, self-hosted via `@fontsource-variable` | No third-party font requests, no layout shift |
| Images | Generated SVG (`PerfArt`, `HeroDrawing`) + dynamic OG image (`next/og`) | Fast, sharp, no stock photos; swap in real photos later |
| Hosting | Vercel (recommended) or any Node 20+ server | Static pages on CDN, `/api/enquiry` as a serverless function |
| Analytics | Google Tag Manager (optional, `NEXT_PUBLIC_GTM_ID`) | GA4 / Ads conversion tags managed without code changes |

## Folder map

```
src/
  app/
    page.tsx                       Home
    products/ [slug]/              Catalogue + 16 product pages (SSG)
    industries/ [slug]/            8 industry pages (SSG)
    locations/ [slug]/             7 city pages (SSG)
    guides/ [slug]/                7 buyer guides (SSG)
    tools/perforated-sheet-calculator/
    get-a-quote/                   Quote builder
    about/ capabilities/ contact/ faq/ privacy/
    api/enquiry/route.ts           Lead endpoint (server)
    sitemap.ts robots.ts manifest.ts opengraph-image.tsx icon.svg not-found.tsx
  components/                      Header, Footer, ActionBar, Calculator, QuoteBuilder, PerfArt, HeroDrawing, Faq, Breadcrumbs, CtaBand, JsonLd, Analytics
  content/                         products.ts industries.ts locations.ts guides.ts  (all page copy)
  lib/
    site.ts                        Company facts: the single source of truth
    seo.ts                         Metadata + JSON-LD builders
    perf.ts                        Open area / weight maths
next.config.ts                     Legacy redirects + security headers
docs/                              PRD, SEO plan, architecture, pages plan, sources, launch checklist
```

Adding a product, industry, city or guide = add an object to the matching file in `src/content/`. The page, sitemap entry, navigation, footer link and schema are generated automatically.

## Lead flow

```
Visitor ─┬─ Call button ─────────────► tel:  (dataLayer: lead_click call-*)
         ├─ WhatsApp button ─────────► wa.me/<number>?text=<prefilled> (lead_click whatsapp-*)
         ├─ Calculator ─ "Quote this spec" ─► /get-a-quote?spec=...
         └─ Quote builder ─ POST /api/enquiry ─┬─ LEAD_WEBHOOK_URL (JSON)  → Google Sheet / CRM / Zapier
                                               ├─ RESEND_API_KEY + LEAD_TO_EMAIL → email to sales
                                               └─ neither set → 503 → UI offers WhatsApp + phone
```

Spam protection: hidden honeypot field and a minimum fill time. Add Cloudflare Turnstile if spam appears.

### Environment variables

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical domain, e.g. `https://www.shreeperforators.com` |
| `NEXT_PUBLIC_NOINDEX` | `1` on previews / staging (adds noindex and disallows crawling) |
| `NEXT_PUBLIC_GTM_ID` | Google Tag Manager container |
| `NEXT_PUBLIC_GSC_VERIFICATION` | Search Console HTML tag token |
| `LEAD_WEBHOOK_URL` | Where leads are POSTed as JSON |
| `RESEND_API_KEY`, `LEAD_TO_EMAIL`, `LEAD_FROM_EMAIL` | Email delivery of leads |

## SEO architecture

- Every page exports metadata built by `buildMetadata()` (title, description, canonical, OG, Twitter).
- Root layout emits Organization+LocalBusiness and WebSite JSON-LD; pages add BreadcrumbList, Product, FAQPage, Article, WebApplication or ItemList.
- `sitemap.ts` is generated from the content files, so new pages are included automatically.
- Old `.html` URLs return permanent redirects (308, which Google treats like 301).

## Deploying

1. Import the GitHub repo in Vercel (framework: Next.js, no build settings needed).
2. Set env vars. For a preview, set `NEXT_PUBLIC_NOINDEX=1`.
3. When the domain is decided, add it in Vercel, set `NEXT_PUBLIC_SITE_URL`, remove `NEXT_PUBLIC_NOINDEX`, then follow `06-launch-checklist.md`.

Local: `npm install && npm run dev` (http://localhost:3000), `npm run build && npm start` for production mode.
