# Content sources, facts used, and gaps to fill

Rule for this site: **no invented facts.** Every company claim comes from one of the sources below and is kept in `src/lib/site.ts` or `src/content/*.ts`. General engineering explanations (open area formulas, densities, SS 304 vs 316) are industry knowledge and make no claim about the company.

## Sources read (22 Dec 2026)

- shreeperforators.com: home, profile (`shree-perforators.html`), metal perforated sheets, laser cutting, interior perforated sheets, expanded metal, welded mesh, knitted wire mesh, perforated cable tray, contact, locations we serve.
- jaishreegroup.com: home (group units, contact for Shree Perforators, timeline, capacities).
- jaishreeind.com: home (Mumbai plant, history, limits).

## Facts used

| Fact | Value | Source |
|---|---|---|
| Name | Shree Perforators (also "Shree Metal Perforators") | shreeperforators.com, jaishreegroup.com |
| Address | Gat No. 94, Sonawane Vasti, Jyotiba Nagar, Talawade, Pune 411062 | both |
| Coordinates | 18.686095, 73.78897 | shreeperforators.com metadata |
| Phones | +91 93706 06017, +91 93202 04156, +91 93733 24492 | jaishreegroup.com (first), shreeperforators.com (all) |
| Email | shreeperforator@gmail.com | jaishreegroup.com |
| WhatsApp | +91 93706 06017 | jaishreegroup.com WhatsApp link |
| Certification | ISO 9001:2015. The current shreeperforators.com header reads "An ISO 9001 : 2015 Certified Company" | all three |
| Tagline | "Precision • Quality • Innovation" | shreeperforators.com |
| History | 1970 Delhi wire mesh (Tejaram Jangid); 1980 perforation & expanded metal; Bhayander plant (Inder & Shyam Jangid); 1997 Talawade (Raichand Jangid); 2006 bigger plant; 2009 crimped mesh & vibrating screen plant; 2013 CNC; 2015 welded mesh + fibre laser | profile page, jaishreegroup.com |
| Limits | Punching up to 12 mm; laser up to 14 mm; expanded metal up to 6 mm; max sheet 2200 × 4000 mm; hole ≥ thickness | product pages, jaishreeind.com |
| Materials | MS/carbon steel, SS, aluminium, GI, copper, brass, titanium, PVC, PP (+ nickel for expanded) | product pages |
| Processes | CNC perforation, turret punching, multi-perforation, coil-to-coil / coil-to-pieces, laser, shearing, bending, levelling, painting, polishing, electroplating | product pages |
| Welded mesh table | 10 openings with SWG ranges; 50 ft rolls, 2–5 ft widths | welded-mesh page |
| Demister | SS, Cu, Al, GI; plain / corrugated; 25–600 mm widths | knitted-wire-mesh page |
| Ownership | 100% privately owned, zero debt, raw material in stock | profile page |
| Vision / mission | as on profile page | profile page |
| Social | Jai Shree Group LinkedIn, Facebook, Instagram | jaishreegroup.com |
| Google review link | g.page/r/CVQqrC-qtzriEBM/review | shreeperforators.com |

## Deliberately NOT used (unverified or inconsistent)

- "15,000 sq ft facility", "20+ CNC machines", "3 shifts", "6 manufacturing units": shown on jaishreegroup.com but not on shreeperforators.com. Confirm before using here.
- "48 years of experience" / "50+ years": figures differ between pages; the site uses dates (1970, 1980) instead.
- "Talawade extension 1917" on shreeperforators.com is a typo; 1997 is used (matches the group site).
- Long country lists on "locations we serve": no proof of actual exports, so the site says "across India" and names only cities the old site named (Mumbai, Thane, Navi Mumbai, Nashik, Pune) plus Pune-belt areas.
- OHSMS / EMS certificates: mentioned on the profile page without detail. Not claimed until certificate copies are provided.
- IndiaMART prices: belong to the sister unit's listing; no prices on this site.
- No client names, testimonials or reviews (none provided).

## Gaps for the client to fill (in priority order)

1. **Domain**: keep www.shreeperforators.com (recommended: it has age and existing links; redirects are ready) or move to a new one.
2. **Lead destination**: email address(es) for enquiries, and / or a Google Sheet / CRM webhook.
3. **WhatsApp number** for leads (currently +91 93706 06017).
4. **Photos**: plant exterior, each machine (perforation press, turret, laser, leveller), 10–20 product close-ups, finished jobs on site, team. Real photos lift trust and image search traffic.
5. **Logo** files. The new site redraws the Jai Shree flame from the group site's vector and sets the name and "An ISO 9001:2015 Certified Company" as on the current site header; original artwork files would let us match it exactly.
5a. A short hero clip (or permission to cut one from the group film) hosted in this repo.
6. **Working hours** (for Google and schema).
7. **GST number and legal entity name** for the footer / schema.
8. Certificates: ISO 9001:2015 certificate copy (and OHSMS / EMS if valid).
9. Specs for crimped wire mesh and vibrating screens (wire diameters, apertures, materials), and any stock sizes for perforated sheets.
10. 3–5 customer names or testimonials, with permission.
11. Confirm the facility figures in the "not used" list if you want them on this site.

## Photography (added in v2)
- Photos come from the Jai Shree Group: local copies from the group site repo and the group gallery in Supabase storage (captions there read "manufactured at Jai Shree Group, Pune"). They are captioned on this site only by what they show, never as a specific customer job.
- The factory film is the group film used on jaishreegroup.com.
- Gap: no photos yet that are confirmed as the Talawade, Pune plant itself. Ask the client for plant, machine and product photos.

## Industry scene photos (Unsplash)

The eight industry tiles use free photos from Unsplash under the Unsplash License (free for commercial use, no attribution required). They show where perforated metal and mesh are used, not Shree Perforators' own jobs, and the home page says so under the grid. Source pages: unsplash.com/photos/ + id.

| Industry | Unsplash id | Shows |
|---|---|---|
| Construction & Architecture | stqZG5J0dOI | Perforated metal screen on a building |
| Automotive | uoMRXrDu4gQ | Exhaust tip with a mesh insert |
| Washing Machines & Appliances | ykivphUagM4 | Washing machine drum |
| Fabrication & Engineering | 6Ips_2SI-qE | Welding over a perforated part |
| Acoustics | DM5EfkVVIlA | Perforated grille surface |
| Filters & Screens | z6CcN8rlftY | Woven mesh screen |
| Food Processing & Pharma | FJGZFxtQWko | Grain harvest |
| Furniture | LEHO12-N5TU | Perforated metal chair |

Before launch: download these into `public/images/` (or swap in the client's own application photos) so the site does not depend on Unsplash's CDN.
