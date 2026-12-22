/**
 * Buyer guides. Educational content built on standard engineering formulas and practice.
 * Company-specific numbers (12 mm, 14 mm, 2200 × 4000 mm) come from src/lib/site.ts.
 */
export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "formula"; label: string; expr: string }
  | { t: "table"; head: string[]; rows: string[][]; caption?: string }
  | { t: "note"; text: string }
  | { t: "cta"; text: string; href: string; label: string };

export type Guide = {
  slug: string;
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  summary: string;
  readMins: number;
  published: string;
  updated: string;
  blocks: Block[];
  related: string[];
};

const D = "2026-12-22";

export const guides: Guide[] = [
  {
    slug: "perforated-sheet-open-area-formula",
    title: "Perforated sheet open area: formulas for round, square, slot and hex holes",
    metaTitle: "Perforated Sheet Open Area Formula (Round, Square, Slot, Hex) + Calculator",
    metaDescription:
      "How to calculate the open area of a perforated sheet for round 60° staggered, straight, square, slotted and hexagonal holes, with worked examples and a free calculator.",
    keywords: ["perforated sheet open area formula", "open area calculation perforated sheet", "open area percentage formula", "60 degree staggered open area"],
    summary: "The open area formulas buyers and designers actually use, with worked examples.",
    readMins: 6,
    published: D,
    updated: D,
    blocks: [
      { t: "p", text: "Open area is the share of a perforated sheet that is holes rather than metal, given as a percentage. It decides how much air, light, liquid or sound passes through, and how much strength and weight the sheet keeps. It depends only on the hole shape, hole size, pitch and pattern, not on the sheet size." },
      { t: "h2", text: "The terms" },
      { t: "ul", items: ["D: hole diameter (round holes).", "S: side of the hole (square holes).", "P: pitch, the distance between the centres of neighbouring holes.", "Ligament (bar): the metal left between two holes, equal to P minus D.", "60° staggered: each row is shifted by half a pitch, so three holes form an equilateral triangle. This is the most common pattern because it is strongest for a given open area."] },
      { t: "h2", text: "Round holes, 60° staggered" },
      { t: "formula", label: "Open area (%)", expr: "OA = 90.69 × (D ÷ P)²" },
      { t: "p", text: "Example: 5 mm holes on an 8 mm pitch. OA = 90.69 × (5 ÷ 8)² = 90.69 × 0.3906 = 35.4%. The ligament is 8 − 5 = 3 mm." },
      { t: "h2", text: "Round holes, straight (90°) rows" },
      { t: "formula", label: "Open area (%)", expr: "OA = 78.54 × (D ÷ P)²" },
      { t: "p", text: "Example: 5 mm holes on an 8 mm square pitch give 78.54 × 0.3906 = 30.7%, less than the staggered pattern with the same numbers." },
      { t: "h2", text: "Round holes, 45° staggered" },
      { t: "formula", label: "Open area (%)", expr: "OA = 157.08 × (D ÷ P)²" },
      { t: "h2", text: "Square holes, straight rows" },
      { t: "formula", label: "Open area (%)", expr: "OA = 100 × (S ÷ P)²" },
      { t: "h2", text: "Slotted (oblong) holes with round ends, straight rows" },
      { t: "formula", label: "Open area (%)", expr: "OA = 100 × [W × (L − W) + 0.7854 × W²] ÷ (Pw × Pl)" },
      { t: "p", text: "W is the slot width, L its overall length, Pw the pitch across the slots and Pl the pitch along them." },
      { t: "h2", text: "Hexagonal holes, 60° staggered" },
      { t: "formula", label: "Open area (%)", expr: "OA = 100 × (C ÷ P)²" },
      { t: "p", text: "C is the hexagon's size across flats and P the pitch." },
      { t: "h2", text: "Quick reference: round 60° staggered" },
      { t: "table", caption: "Open area for common round hole and pitch combinations (60° staggered)", head: ["Hole D (mm)", "Pitch P (mm)", "Open area"], rows: [["1", "2", "22.7%"], ["2", "3.5", "29.6%"], ["3", "5", "32.6%"], ["4", "6", "40.3%"], ["5", "8", "35.4%"], ["6", "9", "40.3%"], ["8", "12", "40.3%"], ["10", "14", "46.3%"], ["12", "16", "51.0%"]] },
      { t: "note", text: "These are theoretical values. Plain margins and blank areas reduce the open area of the finished sheet." },
      { t: "cta", text: "Skip the maths: enter your hole, pitch and thickness and get open area and weight instantly.", href: "/tools/perforated-sheet-calculator", label: "Open the calculator" },
    ],
    related: ["perforated-sheet-weight-calculation", "hole-size-vs-sheet-thickness", "perforated-sheet-hole-patterns"],
  },
  {
    slug: "perforated-sheet-weight-calculation",
    title: "How to calculate the weight of a perforated sheet",
    metaTitle: "Perforated Sheet Weight Calculation: Formula, Densities & Examples",
    metaDescription:
      "Calculate perforated sheet weight in kg per m² and per sheet for MS, SS, aluminium, copper and brass, using thickness, density and open area. Worked examples included.",
    keywords: ["perforated sheet weight calculation", "perforated sheet weight formula", "SS perforated sheet weight per sq ft", "MS perforated sheet weight"],
    summary: "Weight per square metre and per sheet, using thickness, density and open area.",
    readMins: 5,
    published: D,
    updated: D,
    blocks: [
      { t: "p", text: "A perforated sheet weighs what the plain sheet weighs, minus the metal punched out. Since open area is exactly the share that was removed, the calculation is short." },
      { t: "formula", label: "Weight (kg/m²)", expr: "W = t (mm) × ρ (g/cm³) × (1 − OA ÷ 100)" },
      { t: "p", text: "t is the thickness in millimetres, ρ the density of the metal and OA the open area in percent. Multiply by the sheet area in m² to get the weight of a sheet." },
      { t: "h2", text: "Densities to use" },
      { t: "table", head: ["Metal", "Density (g/cm³)"], rows: [["Mild steel / carbon steel", "7.85"], ["Stainless steel 304", "7.93"], ["Stainless steel 316", "7.98"], ["Galvanised steel", "7.85"], ["Aluminium", "2.70"], ["Copper", "8.96"], ["Brass", "8.50"], ["Titanium", "4.51"]] },
      { t: "h2", text: "Worked example" },
      { t: "p", text: "SS 304, 2 mm thick, 5 mm holes on an 8 mm pitch, 60° staggered. Open area is 35.4% (see the open area guide). Weight = 2 × 7.93 × (1 − 0.354) = 10.24 kg/m². A 1250 × 2500 mm sheet is 3.125 m², so it weighs about 32 kg." },
      { t: "h2", text: "Per square foot" },
      { t: "p", text: "One square metre is 10.764 square feet, so divide kg/m² by 10.764 to get kg per square foot. The example above works out to about 0.95 kg/sq ft." },
      { t: "note", text: "Actual weights vary with mill thickness tolerance and with plain margins, which add weight." },
      { t: "cta", text: "Our calculator does this for any metal, hole and pitch.", href: "/tools/perforated-sheet-calculator", label: "Calculate weight" },
    ],
    related: ["perforated-sheet-open-area-formula", "how-to-specify-a-perforated-sheet"],
  },
  {
    slug: "how-to-specify-a-perforated-sheet",
    title: "How to specify a perforated sheet: the 9-point RFQ checklist",
    metaTitle: "How to Specify a Perforated Sheet: 9-Point RFQ Checklist | Shree Perforators",
    metaDescription:
      "Everything a perforated sheet manufacturer needs to quote you accurately: material, grade, thickness, hole shape and size, pitch, pattern, margins, sheet size, finish, flatness and quantity.",
    keywords: ["how to order perforated sheet", "perforated sheet specification", "perforated sheet RFQ", "perforated sheet drawing"],
    summary: "Send these nine details and you will get an accurate quote the first time.",
    readMins: 5,
    published: D,
    updated: D,
    blocks: [
      { t: "p", text: "Most delays in quoting perforated sheet come from a missing detail. Use this checklist and your enquiry will be complete." },
      { t: "ol", items: [
        "Material and grade: MS, SS 304, SS 316, aluminium, GI, copper, brass and so on.",
        "Thickness: in mm or gauge. Remember that punched holes cannot be smaller than the thickness.",
        "Hole shape: round, square, slotted, hexagonal or decorative.",
        "Hole size: diameter, side, or slot width × length.",
        "Pitch: centre to centre distance between holes. Or tell us the open area you need.",
        "Pattern: 60° staggered, straight rows, 45° staggered, and the direction of the rows relative to the sheet length.",
        "Margins: plain borders on each side, and any blank zones for bends or fixings.",
        "Sheet size and quantity: width × length × number of sheets, or coil.",
        "Finish and flatness: mill, painted, powder coated, anodised, polished or plated; any flatness tolerance; whether you need a mill test certificate.",
      ] },
      { t: "h2", text: "If you are not sure" },
      { t: "p", text: "Describe what the sheet has to do: what it filters, how much air or sound must pass, what load it carries, where it will be installed. We will suggest a hole, pitch and thickness. A photo of an old sheet with a ruler beside it is often enough." },
      { t: "cta", text: "Our quote builder walks you through all nine points in under a minute.", href: "/get-a-quote", label: "Build your quote" },
    ],
    related: ["hole-size-vs-sheet-thickness", "perforated-sheet-hole-patterns", "perforated-sheet-open-area-formula"],
  },
  {
    slug: "hole-size-vs-sheet-thickness",
    title: "Hole size vs sheet thickness: the rule that decides punch or laser",
    metaTitle: "Minimum Hole Size vs Thickness in Perforated Sheets | Punch or Laser?",
    metaDescription:
      "Why a punched hole cannot be smaller than the sheet thickness, how ligament width affects strength and flatness, and when to switch to laser cutting.",
    keywords: ["minimum hole size perforated sheet", "hole diameter thickness ratio punching", "perforated plate thickness"],
    summary: "Why the hole must be at least as big as the sheet is thick, and what to do when it can't be.",
    readMins: 4,
    published: D,
    updated: D,
    blocks: [
      { t: "p", text: "A punch has to push a slug of metal out of the sheet. If the punch is thinner than the sheet is thick, it is more likely to buckle or break than to cut. That is why the practical rule for punching is: the hole diameter should be at least equal to the sheet thickness. A 6 mm plate takes a 6 mm hole; a 3 mm hole in that plate is not punchable." },
      { t: "h2", text: "Ligament width" },
      { t: "p", text: "The ligament is the metal between two holes. A very narrow ligament makes the sheet weak and more likely to distort. A common rule of thumb is to keep the ligament at least equal to the thickness as well, and wider for stainless steel and hard materials." },
      { t: "h2", text: "When to laser cut instead" },
      { t: "p", text: "A fibre laser has no minimum hole rule of this kind. If your design needs small holes in thick plate, we laser cut them, up to 14 mm plate. On mixed jobs we punch what can be punched and laser cut the rest, which keeps cost down." },
      { t: "h2", text: "Flatness" },
      { t: "p", text: "Heavy perforation in thin sheet stretches it and causes bow. We level sheets after punching to control it. If you need a flatness tolerance, say so in the enquiry." },
    ],
    related: ["how-to-specify-a-perforated-sheet", "perforated-sheet-open-area-formula"],
  },
  {
    slug: "ss-304-vs-ss-316-perforated-sheet",
    title: "SS 304 vs SS 316 perforated sheet: which grade do you need?",
    metaTitle: "SS 304 vs SS 316 Perforated Sheet: Differences & Which to Choose",
    metaDescription:
      "Compare SS 304 and SS 316 perforated sheet: composition, corrosion resistance, typical uses in food, pharma, chemical and coastal work, and how to specify.",
    keywords: ["SS 304 vs 316 perforated sheet", "SS 316 perforated sheet", "SS 304 perforated sheet", "stainless steel grade for perforated sheet"],
    summary: "The practical difference between the two most common stainless grades.",
    readMins: 4,
    published: D,
    updated: D,
    blocks: [
      { t: "p", text: "Both are austenitic stainless steels and both punch and finish well. The difference is molybdenum." },
      { t: "table", head: ["", "SS 304", "SS 316"], rows: [["Typical chromium / nickel", "18% / 8%", "16 to 18% / 10 to 14%"], ["Molybdenum", "None", "About 2 to 3%"], ["Resistance to chlorides (salt, brine, some chemicals)", "Good", "Better"], ["Typical uses", "Food machines, interiors, general equipment", "Pharma, chemical, coastal, marine, brine"], ["Relative cost", "Lower", "Higher"]] },
      { t: "h2", text: "How to choose" },
      { t: "ul", items: ["Indoor, dry, food or general equipment: SS 304 is usually enough.", "Near the sea, in contact with salts, brine or chlorinated water, or in many chemical and pharma processes: SS 316.", "If a customer or code specifies a grade, use that grade and ask for the mill test certificate."] },
      { t: "note", text: "This guide is general. Your process engineer or the equipment specification has the final word on grade selection." },
    ],
    related: ["how-to-specify-a-perforated-sheet", "perforated-sheet-weight-calculation"],
  },
  {
    slug: "perforated-sheet-vs-expanded-metal",
    title: "Perforated sheet vs expanded metal: how to choose",
    metaTitle: "Perforated Sheet vs Expanded Metal: Strength, Cost, Open Area Compared",
    metaDescription:
      "Perforated sheet or expanded metal? Compare how each is made, open area, strength to weight, flatness, appearance and the jobs each one suits best.",
    keywords: ["perforated sheet vs expanded metal", "expanded metal vs perforated metal", "difference between perforated and expanded metal"],
    summary: "Two ways to put openings in metal, and the jobs each one suits.",
    readMins: 4,
    published: D,
    updated: D,
    blocks: [
      { t: "p", text: "Perforated sheet has holes punched out of it. Expanded metal is slit and stretched, so no metal is removed. That one difference drives everything else." },
      { t: "table", head: ["", "Perforated sheet", "Expanded metal"], rows: [["How it's made", "Holes punched out", "Slit and stretched"], ["Waste", "Punched slugs", "Very little"], ["Opening shapes", "Round, square, slot, hex, decorative", "Diamond, square, hex, grating, half round"], ["Surface", "Flat", "Raised (or flattened on request)"], ["Grip", "Smooth", "Knuckled, anti-skid"], ["Precise hole size", "Yes", "Less precise"], ["Best for", "Filters, sieves, acoustics, facades, precise screens", "Walkways, guards, fencing, ceilings, plaster trims"]] },
      { t: "h2", text: "A simple rule" },
      { t: "p", text: "If the size of the opening matters (filtering, grading, acoustics), choose perforated. If strength for weight, grip or cost per square metre matters more, look at expanded metal." },
    ],
    related: ["perforated-sheet-hole-patterns", "how-to-specify-a-perforated-sheet"],
  },
  {
    slug: "perforated-sheet-hole-patterns",
    title: "Perforated sheet hole patterns explained: round, square, slot, hex and decorative",
    metaTitle: "Perforated Sheet Hole Patterns: Round, Square, Slotted, Hex & Decorative",
    metaDescription:
      "A visual guide to perforated sheet hole shapes and layouts: round 60° staggered, straight, square, slotted, hexagonal and decorative patterns, with typical uses.",
    keywords: ["perforated sheet hole patterns", "round hole perforated sheet", "slotted perforated sheet", "square hole perforated sheet", "hexagonal perforated sheet"],
    summary: "A visual guide to the hole shapes and layouts we punch.",
    readMins: 5,
    published: D,
    updated: D,
    blocks: [
      { t: "p", text: "Round, square, oblong and rectangular dies are standard on our presses, and special dies can be made for repeat work. Here is what each pattern is good at." },
      { t: "h2", text: "Round holes, 60° staggered" },
      { t: "p", text: "The most common pattern. Strong, easy to punch and gives the highest open area for round holes. Used for filters, screens, acoustic panels, guards and most general work." },
      { t: "h2", text: "Round holes, straight rows" },
      { t: "p", text: "Holes in a square grid. A neat, technical look, with a little less open area than staggered for the same hole and pitch." },
      { t: "h2", text: "Square holes" },
      { t: "p", text: "Highest open area for a given ligament, with a crisp, modern look. Popular for architectural panels, grilles and guards." },
      { t: "h2", text: "Slotted (oblong) holes" },
      { t: "p", text: "Long, narrow openings that pass material in one direction. Used in grading and grain screens, dryers, sugar equipment and ventilation." },
      { t: "h2", text: "Hexagonal holes" },
      { t: "p", text: "Very high open area with a uniform ligament. Used in speaker grills, decorative panels and some filters." },
      { t: "h2", text: "Decorative and custom" },
      { t: "p", text: "Patterns, gradients and artwork made by combining turret punching with laser cutting, for facades, ceilings and furniture." },
      { t: "cta", text: "Not sure which pattern fits your job? Tell us what the sheet has to do.", href: "/get-a-quote", label: "Ask an expert" },
    ],
    related: ["perforated-sheet-open-area-formula", "perforated-sheet-vs-expanded-metal"],
  },
];

export const guideBySlug = (slug: string) => guides.find((g) => g.slug === slug);
