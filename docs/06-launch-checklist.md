# Launch checklist

## Before launch
- [ ] Domain decided; `NEXT_PUBLIC_SITE_URL` set.
- [ ] Lead delivery configured (`LEAD_WEBHOOK_URL` and / or `RESEND_API_KEY` + `LEAD_TO_EMAIL` + verified `LEAD_FROM_EMAIL` domain). Send a test enquiry.
- [ ] WhatsApp number confirmed in `src/lib/site.ts`.
- [ ] Logo and photos added (replace `PerfArt` on key pages where real photos exist; use `next/image`, WebP, descriptive alt text).
- [ ] Client reviewed every product page for accuracy.
- [ ] Privacy page reviewed.
- [ ] GTM container created with GA4 + conversion events: `generate_lead` (form) and `lead_click` (call / WhatsApp).
- [ ] Lighthouse mobile ≥ 90 for performance, accessibility, SEO.
- [ ] Export a short hero-loop.mp4 (3–4 MB) into `public/` and point `FACTORY_VIDEO` in `src/content/media.ts` at it, so the home hero no longer streams the group film.
- [ ] Swap in the client's original logo artwork if available.
- [ ] Self-host the eight Unsplash industry photos (list in docs/05) or replace them with the client's own application photos.

## Launch day (if keeping shreeperforators.com)
- [ ] Point DNS to the host; HTTPS working on apex and www, one redirects to the other.
- [ ] Remove `NEXT_PUBLIC_NOINDEX`.
- [ ] Test every old URL in `next.config.ts` redirects to its new page.
- [ ] Search Console: verify, submit `/sitemap.xml`, request indexing of home and top product pages.
- [ ] Google Business Profile: update website link to the new home page.

## First 30 days
- [ ] Watch Search Console coverage and 404s; add redirects for any missed old URLs.
- [ ] Update IndiaMART / TradeIndia / JustDial links.
- [ ] Ask 5 recent customers for Google reviews.
- [ ] Publish one new guide.
