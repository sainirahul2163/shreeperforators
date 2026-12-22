# Design system: "Graphite & Cobalt" (v2, Dec 2026)

Why v2: v1 used only generated pattern drawings and a repeated label + heading + card grid rhythm, so it read as templated. v2 is photography-led and built around one idea: the punched hole.

## Identity
- **Palette:** graphite `#0b0f15` / `#12171f` for dramatic sections, warm chalk paper `#f2f0eb` for reading, one electric cobalt accent `#2a4bff`, a lime signal `#c9ff3d` used only for tiny highlights on dark. Deliberately unlike the black-and-orange sister sites.
- **Type:** Archivo Variable at wide widths (112–125%) for display, Instrument Serif italic for a few words of voice per heading, JetBrains Mono for specs, numbers and labels.
- **Logo mark:** a perforated round blank (SVG mask, real cut-outs) with a cobalt centre. Placeholder until the client supplies the real logo.
- **Section labels:** `(03) — Product index` numbering on the home page.

## Signature details
- Hero photo is revealed through a growing hole grid (`.punch-reveal`, CSS `@property` mask), then slow zoom.
- Product index: photo follows the cursor on desktop.
- Pattern library: swatches drawn to scale from hole size and pitch with open area calculated by `src/lib/perf.ts`.
- Capabilities bento, industry photo tiles, auto-scrolling photo strip, factory film that loads only on play (44 MB file, so never autoplayed).
- Scroll reveals via one IntersectionObserver (`RevealObserver`), with a `<noscript>` fallback. All motion is off under `prefers-reduced-motion`.

## Photography
- `src/content/media.ts` is the single map of photos to products, industries and the gallery.
- Local files: `public/images/*.webp` (converted from the Jai Shree Group site repo).
- Remote files: Jai Shree Group gallery in its Supabase storage (allowed in `next.config.ts` `images.remotePatterns`). Captions only describe what is shown.
- **Before launch:** replace with Shree Perforators' own plant and product photos, or copy the remote files into `public/images` so the site does not depend on another project's storage.
