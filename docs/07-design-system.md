# Design system (v3, Dec 2026)

v3 answers the round-3 review: use the original logo and tagline, a stronger hero, an industry-standard font that does not look generated, a better footer, and features buyers actually use.

## Identity
- **Logo:** the Jai Shree flame (vector paths reused from the group site) + "SHREE PERFORATORS" + "An ISO 9001:2015 Certified Company", as on the current shreeperforators.com header. Component: `src/components/Logo.tsx` (`FlameMark`, `Logo`). Favicon: `src/app/icon.svg`. **Before launch:** swap in the client's original artwork files if they have them, so the mark matches their print material exactly.
- **Tagline:** "Precision • Quality • Innovation" (current site). Used in the header top bar, hero eyebrow, footer and OG image.
- **Palette:** graphite `#111418` / `#15191f` for dramatic sections, warm paper `#f2f0eb` for reading, brand orange `#e84512` (from the flame) as the single accent. Token names (`cobalt`, `signal`) are kept from v2 so components did not change; only the values did.
- **Type:** Inter Variable only (self-hosted via `@fontsource-variable/inter`, optical sizes on). Display 700, tight tracking; body 400; numbers use tabular figures. No serif or mono display faces. A muted second half of a heading is the same weight in a lighter colour, not a different font.
- **Labels:** small orange uppercase eyebrow with a short bar. No "(01)" numbering.

## Signature details
- **Hero:** a 16-second loop of the group's factory film (CNC perforation and laser) plays muted behind the headline on desktop and fast connections, starting after the page has loaded. Poster photo first, video fades in; a Pause control sits top-right; nothing plays for reduced motion, data-saver or slow networks, and phones get the still photo. **Before launch:** export a 3–4 MB `hero-loop.mp4` into `public/` and point `FACTORY_VIDEO` at it, so the hero does not stream the 44 MB group file.
- **Quick quote card** in the hero (product, metal, thickness, quantity, name, phone) posting to `/api/enquiry`, with a WhatsApp fallback.
- **"Can you make it?" check** (`Feasibility.tsx`): metal, thickness, smallest hole and sheet size give an instant punch / laser / out-of-range answer against the plant's real limits, then "Quote this spec" carries it into the quote form. On the home and capabilities pages.
- **Drawing upload** on the quote form (PDF, DXF, DWG, images, 4 MB), sent as an email attachment.
- **Printable spec sheets:** every product page has "Print spec sheet"; the print stylesheet hides navigation and turns dark panels white.
- **Sticky quote bar** on product pages (desktop).
- Pattern library drawn to scale with calculated open area; product index; capabilities bento; industry photo tiles; photo strip; factory film on demand; timeline.
- Header: thin top bar (tagline, location, email, phone, WhatsApp) that folds away on scroll; transparent over dark heroes, solid paper once scrolled.
- Footer: four contact tiles (call, WhatsApp, email, directions), logo, tagline, address, social and Google review link, link columns, capability badges, sister sites, back to top.
- Scroll reveals via one IntersectionObserver, with a `<noscript>` fallback; all motion off under `prefers-reduced-motion`.

## Photography
- `src/content/media.ts` is the single map of photos to products, industries and the gallery.
- Local files: `public/images/*.webp` (from the Jai Shree Group site repo). Remote files: the group gallery in its Supabase storage (allowed in `next.config.ts`). Captions only describe what is shown.
- **Before launch:** replace with Shree Perforators' own plant and product photos, or copy the remote files into `public/images`.
