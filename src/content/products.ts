/**
 * Product catalogue. Facts come from shreeperforators.com product pages and the
 * group sites (see docs/05-content-sources.md). Engineering background text is general
 * industry knowledge and makes no company claim. Never add prices, clients or numbers
 * that the client has not confirmed.
 */
export type Faq = { q: string; a: string };
export type Spec = { label: string; value: string };
export type Art = "round" | "square" | "slot" | "hex" | "diamond" | "mesh" | "knit" | "laser" | "tray" | "crimp" | "decor";

export type Product = {
  slug: string;
  name: string;
  short: string;
  category: "Perforated sheet" | "Processing" | "Wire mesh" | "Fabricated";
  metaTitle: string;
  metaDescription: string;
  h1: string;
  primaryKeyword: string;
  keywords: string[];
  intro: string;
  materials: string[];
  specs: Spec[];
  patterns?: string[];
  finishes?: string[];
  applications: string[];
  features?: string[];
  sections: { heading: string; body: string[] }[];
  faqs: Faq[];
  related: string[];
  art: Art;
  table?: { caption: string; head: string[]; rows: string[][] };
};

const ALL_METALS = [
  "Carbon steel / mild steel (MS)",
  "Stainless steel (SS)",
  "Aluminium",
  "Galvanised steel (GI)",
  "Copper",
  "Brass",
  "Titanium",
  "PVC and PP sheet",
];

const PERF_SPECS: Spec[] = [
  { label: "Max punching thickness", value: "12 mm plate" },
  { label: "Max sheet size", value: "2200 mm (W) × 4000 mm (L)" },
  { label: "Minimum hole", value: "Equal to sheet thickness" },
  { label: "Feed", value: "Coil to coil or coil to pieces" },
  { label: "Processes", value: "CNC perforation, CNC turret punching, multi-perforation" },
  { label: "Secondary", value: "Shearing, bending, levelling (bow control)" },
];

export const products: Product[] = [
  {
    slug: "perforated-sheets",
    name: "Metal Perforated Sheets",
    short: "CNC perforated sheets in any metal, up to 12 mm plate and 2200 × 4000 mm.",
    category: "Perforated sheet",
    metaTitle: "Metal Perforated Sheet Manufacturer in Pune | Shree Perforators",
    metaDescription:
      "Metal perforated sheets in MS, SS, aluminium, GI, copper and brass. CNC perforation up to 12 mm, sheets up to 2200 × 4000 mm. ISO 9001:2015 certified. Get a quote from Talawade, Pune.",
    h1: "Metal perforated sheets, punched to your hole, pitch and size",
    primaryKeyword: "metal perforated sheet manufacturer in Pune",
    keywords: ["metal perforated sheets", "perforated sheet manufacturer", "metal sheet perforators", "perforated metal sheet Pune", "perforated plates", "perforated screens"],
    intro:
      "We perforate carbon steel, stainless steel, aluminium, galvanised steel, copper, brass, titanium and even PVC and PP sheet at our Talawade plant in Pune. Holes are punched on CNC perforating and turret machines, then the sheet is levelled so it lies flat when it reaches your fabrication floor.",
    materials: ALL_METALS,
    specs: PERF_SPECS,
    patterns: ["Round", "Square", "Oblong / slotted", "Rectangular", "Hexagonal", "Decorative and custom dies"],
    finishes: ["Mill finish", "Painted", "Polished", "Electroplated"],
    applications: [
      "Architectural and interior decoration",
      "Chemical and pharmaceutical equipment",
      "Food and beverage machines",
      "Harvesters and agricultural machinery",
      "Stone crushers and screening",
      "Automobile filters and silencers",
      "Refrigeration and central air conditioning",
      "Speaker and radio grills",
      "Paper making and sugar industry equipment",
      "Conveyor systems and dry cleaning machines",
    ],
    features: [
      "Uniform sound abatement for acoustic panels",
      "Light weight for the strength it gives",
      "Long wear life and abrasion resistance",
      "Accurate sizes that form easily",
      "Bow and warpage control after punching",
    ],
    sections: [
      {
        heading: "What a perforated sheet is, and why the details matter",
        body: [
          "A perforated sheet is flat metal with a repeating pattern of holes punched through it. Three numbers define it: the hole size, the pitch (centre to centre distance between holes) and the sheet thickness. Together they set the open area, which decides how much air, light, liquid or sound passes through and how strong the sheet stays.",
          "Getting those numbers right is most of the job. A filter screen needs a hole small enough to hold back the product, a speaker grill needs enough open area to pass sound, and a machine guard needs a ligament wide enough to stay rigid. Tell us what the sheet has to do and we will suggest a pattern that does it.",
        ],
      },
      {
        heading: "How we make it",
        body: [
          "Holes are punched on CNC perforating presses and CNC turret punch presses. Multi-perforation tooling punches whole rows at once for long runs, and the turret handles custom layouts, blank areas and mixed hole shapes. Coil can be processed coil to coil, or cut to pieces on the line.",
          "Punching stretches a sheet unevenly, so a fresh perforated sheet tends to bow. We specialise in bow and warpage control: every sheet can be levelled before it leaves the plant. Shearing, bending and finishing are done in-house, which keeps the whole job under one roof.",
        ],
      },
      {
        heading: "The one rule that catches most drawings",
        body: [
          "When a hole is punched, the hole cannot be smaller than the thickness of the sheet. A 6 mm plate takes a 6 mm hole, not a 4 mm one. If your design needs smaller holes in thick plate, we can laser cut them instead, up to 14 mm plate.",
        ],
      },
    ],
    faqs: [
      { q: "What is the maximum thickness you can perforate?", a: "We punch plate up to 12 mm thick. For thicker plate or holes smaller than the thickness, we use CNC laser cutting, up to 14 mm." },
      { q: "What is the largest sheet size you can make?", a: "Our maximum width handling capacity is 2200 mm wide by 4000 mm long. Sheets can also be processed from coil, coil to coil or coil to pieces." },
      { q: "Which metals do you perforate?", a: "Carbon steel, stainless steel, aluminium, galvanised steel, copper, brass and titanium, and also PVC and PP sheet." },
      { q: "What should I send for a quote?", a: "The material, thickness, hole shape and size, pitch, sheet size and quantity. A drawing or a photo of a sample works too. Use the quote form or WhatsApp." },
      { q: "Can perforated sheets be painted or plated?", a: "Yes. Sheets can be painted, polished or electroplated." },
    ],
    related: ["stainless-steel-perforated-sheet", "ms-perforated-sheet", "aluminium-perforated-sheet", "cnc-turret-punching", "sheet-leveling"],
    art: "round",
  },
  {
    slug: "stainless-steel-perforated-sheet",
    name: "Stainless Steel Perforated Sheet",
    short: "SS perforated sheet for food, pharma, chemical and filtration work.",
    category: "Perforated sheet",
    metaTitle: "Stainless Steel Perforated Sheet Manufacturer, Pune | SS 304, SS 316",
    metaDescription:
      "SS perforated sheets punched to drawing in the grade you specify, such as SS 304 or SS 316. Round, square and slotted holes, up to 2200 × 4000 mm. Pune manufacturer, quotes on WhatsApp.",
    h1: "Stainless steel perforated sheet for clean, wet and hot service",
    primaryKeyword: "stainless steel perforated sheet",
    keywords: ["SS perforated sheet", "SS 304 perforated sheet", "SS 316 perforated sheet", "stainless steel perforated plate", "SS perforated sheet Pune"],
    intro:
      "Stainless steel is the default choice where a perforated sheet meets food, medicine, chemicals, water or heat. We punch stainless sheet and plate to your hole size and pitch, level it flat and can finish it by polishing.",
    materials: ["Stainless steel, in the grade you specify (for example SS 304 or SS 316)"],
    specs: PERF_SPECS,
    patterns: ["Round", "Square", "Oblong / slotted", "Hexagonal", "Custom"],
    finishes: ["Mill finish", "Polished"],
    applications: [
      "Pharmaceutical equipment and sieving",
      "Food and beverage processing machines",
      "Chemical machinery and strainers",
      "Filters and screens",
      "Architectural cladding and interiors",
      "Dryers and heat exchangers",
    ],
    sections: [
      {
        heading: "Choosing the grade",
        body: [
          "SS 304 is the general purpose austenitic grade and suits most food, interior and equipment work. SS 316 adds molybdenum, which improves resistance to chlorides, so it is the usual pick near salt water, brine, many chemicals and in pharmaceutical plants. Specify the grade on your enquiry and ask for the mill test certificate if your project needs traceability.",
        ],
      },
      {
        heading: "Why stainless needs care when it is punched",
        body: [
          "Stainless work hardens quickly and is tougher on tooling than mild steel, so hole size to thickness ratios matter even more. Keep the hole at least equal to the sheet thickness for punching. For smaller holes in thicker stainless, we combine punching with CNC laser cutting.",
        ],
      },
    ],
    faqs: [
      { q: "Do you make SS 304 and SS 316 perforated sheets?", a: "Yes, we perforate stainless steel in the grade you specify. Mention the grade, thickness, hole size, pitch and sheet size in your enquiry." },
      { q: "Can you polish stainless perforated sheets?", a: "Yes, polishing is one of the finishes we offer in-house." },
      { q: "How thick can a stainless perforated sheet be?", a: "We punch plate up to 12 mm. Holes cannot be smaller than the thickness when punched; for smaller holes we laser cut, up to 14 mm." },
    ],
    related: ["perforated-sheets", "laser-cutting", "special-screens", "knitted-wire-mesh-demister-pad"],
    art: "round",
  },
  {
    slug: "ms-perforated-sheet",
    name: "MS Perforated Sheet",
    short: "Mild steel perforated sheet and plate for guards, screens and machinery.",
    category: "Perforated sheet",
    metaTitle: "MS Perforated Sheet Manufacturer in Pune | Mild Steel Perforated Plate",
    metaDescription:
      "MS (mild steel) perforated sheets and plates up to 12 mm thick for machine guards, screens, crushers and agricultural machinery. Painted or plated. Made in Talawade, Pune.",
    h1: "MS perforated sheet and plate for heavy-duty work",
    primaryKeyword: "MS perforated sheet",
    keywords: ["mild steel perforated sheet", "MS perforated plate", "carbon steel perforated sheet", "MS perforated sheet Pune", "heavy perforated plate"],
    intro:
      "Mild steel is the workhorse of perforated metal. It is strong, easy to form and weld, and the most economical choice where the sheet will be painted or plated. We punch MS sheet and plate up to 12 mm thick.",
    materials: ["Carbon steel / mild steel (MS)"],
    specs: PERF_SPECS,
    patterns: ["Round", "Square", "Oblong / slotted", "Rectangular", "Custom"],
    finishes: ["Mill finish", "Painted", "Electroplated"],
    applications: [
      "Machine guards and safety screens",
      "Stone crushers and quarry screens",
      "Harvesters and agricultural machinery",
      "Automobile silencers and heat shields",
      "Conveyor systems",
      "Industrial flooring and walkways",
    ],
    sections: [
      {
        heading: "Thick plate, carefully punched",
        body: [
          "Heavy MS plate is where punching capacity counts. We punch MS up to 12 mm, keeping the hole size at least equal to the thickness. Where a drawing needs holes that are smaller than the plate is thick, we cut them on our fibre laser instead.",
          "MS rusts if it is left bare, so most MS perforated sheets are painted or electroplated after punching. If the sheet will see weather or moisture without a coating, consider GI or stainless instead.",
        ],
      },
    ],
    faqs: [
      { q: "What is the maximum thickness for MS perforated plate?", a: "We punch MS plate up to 12 mm thick." },
      { q: "Will MS perforated sheets rust?", a: "Bare mild steel rusts. We can paint or electroplate the sheets, or you can choose galvanised or stainless steel for wet or outdoor use." },
    ],
    related: ["perforated-sheets", "gi-perforated-sheet", "laser-cutting", "sheet-leveling"],
    art: "square",
  },
  {
    slug: "aluminium-perforated-sheet",
    name: "Aluminium Perforated Sheet",
    short: "Light, corrosion-resistant aluminium perforated sheet for facades, ceilings and acoustics.",
    category: "Perforated sheet",
    metaTitle: "Aluminium Perforated Sheet Manufacturer in Pune | Shree Perforators",
    metaDescription:
      "Aluminium perforated sheets for facades, false ceilings, acoustic panels and grills. Round, square, slotted and decorative patterns, finished to order. Pune manufacturer.",
    h1: "Aluminium perforated sheet, light enough for any facade",
    primaryKeyword: "aluminium perforated sheet",
    keywords: ["aluminum perforated sheet", "aluminium perforated sheet Pune", "perforated aluminium panel", "aluminium perforated ceiling sheet", "aluminium jali sheet"],
    intro:
      "Aluminium weighs about a third of steel and does not rust, which makes it the natural choice for facades, false ceilings, acoustic panels and grills. We perforate aluminium sheet to standard and decorative patterns and can anodise, powder coat or polish it.",
    materials: ["Aluminium"],
    specs: PERF_SPECS,
    patterns: ["Round", "Square", "Oblong / slotted", "Hexagonal", "Decorative"],
    finishes: ["Mill finish", "Powder coated", "Anodised", "Polished"],
    applications: [
      "Building facades and sun screens",
      "False ceilings and wall cladding",
      "Acoustic panels",
      "Speaker grills",
      "Ventilation grilles and diffusers",
      "Furniture and retail displays",
    ],
    sections: [
      {
        heading: "Where aluminium beats steel",
        body: [
          "Facade and ceiling panels hang from a structure, so every kilogram saved reduces the frame you need. Aluminium is light, takes an anodised or powder coated finish well and holds up outdoors without rust.",
          "Aluminium is soft, so very small holes in thick sheet can tear. Keep the hole at least the size of the thickness, and tell us the finish early, because anodising and powder coating change how the edges look.",
        ],
      },
    ],
    faqs: [
      { q: "Can you powder coat or anodise aluminium perforated sheets?", a: "Yes. Powder coating, anodising and polishing are available, depending on the job." },
      { q: "Is aluminium perforated sheet good for false ceilings?", a: "Yes. It is light, does not rust and works with acoustic backing. See our decorative perforated sheet range for ceiling patterns." },
    ],
    related: ["decorative-perforated-sheet", "perforated-sheets", "laser-cutting"],
    art: "hex",
  },
  {
    slug: "gi-perforated-sheet",
    name: "GI Perforated Sheet",
    short: "Galvanised perforated sheet for cable trays, ducts, enclosures and outdoor screens.",
    category: "Perforated sheet",
    metaTitle: "GI Perforated Sheet Manufacturer in Pune | Galvanised Perforated Sheet",
    metaDescription:
      "GI (galvanised iron) perforated sheets for cable trays, ducting, enclosures, panels and outdoor screens. Punched to drawing up to 2200 × 4000 mm in Talawade, Pune.",
    h1: "GI perforated sheet that stands up to weather",
    primaryKeyword: "GI perforated sheet",
    keywords: ["galvanised perforated sheet", "galvanized perforated sheet", "GI perforated sheet Pune", "GI perforated plate", "zinc coated perforated sheet"],
    intro:
      "Galvanised steel carries a zinc coating that protects it from rust, so it suits cable trays, ducts, electrical panels and outdoor screens where stainless would be more than the job needs. We punch GI sheet to your pattern and size.",
    materials: ["Galvanised steel (GI)", "Hot dip galvanised steel on request"],
    specs: PERF_SPECS,
    patterns: ["Round", "Square", "Oblong / slotted", "Custom"],
    applications: [
      "Perforated cable trays",
      "Electrical panels and enclosures",
      "Ducting and ventilation",
      "Outdoor screens and fencing panels",
      "Washing machine and appliance parts",
    ],
    sections: [
      {
        heading: "Pre-galvanised or hot dip after punching",
        body: [
          "Pre-galvanised (GI) sheet is punched after coating, so the cut edges of each hole are bare steel. For most indoor and sheltered work that is fine. For harsh outdoor use, hot dip galvanising after punching coats the hole edges as well. Tell us where the sheet will be used and we will advise.",
        ],
      },
    ],
    faqs: [
      { q: "Do you supply hot dip galvanised perforated sheets?", a: "Hot dip galvanising is offered for products such as perforated cable trays. Ask us for your item and we will confirm." },
    ],
    related: ["perforated-cable-tray", "ms-perforated-sheet", "perforated-sheets"],
    art: "slot",
  },
  {
    slug: "decorative-perforated-sheet",
    name: "Decorative & Interior Perforated Sheets",
    short: "Architectural perforated panels for ceilings, cladding, partitions and furniture.",
    category: "Perforated sheet",
    metaTitle: "Decorative Perforated Sheets for Interiors, Ceilings & Facades | Pune",
    metaDescription:
      "Decorative and interior perforated sheets in MS, SS, aluminium and copper for false ceilings, wall cladding, partitions, acoustic panels, railings and furniture. Custom patterns from Pune.",
    h1: "Decorative perforated sheets for interiors and facades",
    primaryKeyword: "decorative perforated sheet",
    keywords: ["interior perforated sheet", "architectural perforated panels", "perforated ceiling panels", "perforated jali sheet", "decorative metal sheet Pune", "perforated facade panels"],
    intro:
      "Perforated metal turns a plain wall, ceiling or railing into something light and textured, while still doing a job: diffusing air, damping sound or screening a view. We make interior and decorative perforated sheets in mild steel, stainless steel, aluminium and copper, with burr-free edges ready for fitting.",
    materials: ["Mild steel (MS)", "Stainless steel (SS)", "Aluminium", "Copper"],
    specs: [
      { label: "Patterns", value: "Round, square, oblong, decorative" },
      { label: "Sizes", value: "Custom sheet size, hole size and thickness" },
      { label: "Edges", value: "Burr-free, smooth for fitting" },
      { label: "Production", value: "CNC turret punching, laser cutting, precision levelling" },
    ],
    patterns: ["Round", "Square", "Oblong", "Decorative / custom artwork"],
    finishes: ["Powder coated", "Anodised", "Polished"],
    applications: [
      "False ceilings and ceiling panels",
      "Wall cladding and partitions",
      "Acoustic panels and soundproof enclosures",
      "Ventilation grilles and air diffusers",
      "Office and commercial fit-outs",
      "Furniture facades and cabinet doors",
      "Retail display units and showrooms",
      "Staircase railings and balcony infill panels",
    ],
    features: ["Burr-free, smooth edges", "Light but rigid", "Corrosion-resistant material options"],
    sections: [
      {
        heading: "From pattern to panel",
        body: [
          "Standard round and square patterns punch quickly and cost less. Decorative patterns, logos and gradients are made by combining turret punching with laser cutting. Send an image or a DXF and we will tell you how it can be made and what it will cost.",
          "For acoustic work, the open area and the backing material decide how much sound is absorbed. Describe the room and we will suggest a pattern and open area to suit.",
        ],
      },
    ],
    faqs: [
      { q: "Can perforated sheets be used for acoustic panels?", a: "Yes. Perforated sheets are widely used in acoustic panels. Tell us your requirement so we can suggest a pattern and open area." },
      { q: "Which finishes are available for interior sheets?", a: "Powder coating, anodising and polishing, depending on the metal." },
      { q: "Can you make a custom decorative pattern?", a: "Yes. We combine CNC turret punching with laser cutting to make custom and decorative designs from your artwork or drawing." },
    ],
    related: ["aluminium-perforated-sheet", "laser-cutting", "expanded-metal", "stainless-steel-perforated-sheet"],
    art: "decor",
  },
  {
    slug: "expanded-metal",
    name: "Expanded Metal Sheets",
    short: "Slit-and-stretched expanded metal in diamond, square and hexagonal patterns, up to 6 mm.",
    category: "Perforated sheet",
    metaTitle: "Expanded Metal Sheet Manufacturer in Pune | Expanded Mesh & Jali",
    metaDescription:
      "Expanded metal sheets and mesh in SS, MS, GI, aluminium, copper and brass. Diamond, square, hexagonal, grating and half-round patterns up to 6 mm thick, widths 900 to 1500 mm. Pune.",
    h1: "Expanded metal: strong, light and made without scrap",
    primaryKeyword: "expanded metal sheet manufacturer",
    keywords: ["expanded metal mesh", "expanded metal sheet Pune", "expanded metal jali", "expanded mesh", "expanded metal grating"],
    intro:
      "Expanded metal is made from a single sheet that is slit and stretched into a pattern of openings. Nothing is punched out, so there is very little waste, and the result is stronger for its weight than a punched sheet. We make expanded metal up to 6 mm thick.",
    materials: ["Stainless steel", "Low carbon steel", "Galvanised steel", "Aluminium", "Copper", "Brass", "Titanium", "Nickel sheet"],
    specs: [
      { label: "Max thickness", value: "6 mm" },
      { label: "Standard widths", value: "900 mm, 1250 mm, 1500 mm" },
      { label: "Length", value: "Custom, or in coil form" },
      { label: "Patterns", value: "Diamond, square, hexagonal, grating, half round" },
    ],
    patterns: ["Diamond", "Square", "Hexagonal", "Grating", "Half round"],
    finishes: ["Powder coated", "Anodised", "Hot dip coated"],
    applications: [
      "Architectural decoration and ceilings",
      "Filters, baskets and air filtration units",
      "Machine guards and fan guards",
      "Crane walkways, stair treads and ramps",
      "Safety doors and room dividers",
      "Highway fencing and civil works",
      "Animal cages",
      "Plaster trims in buildings",
    ],
    features: [
      "Low waste: slit and stretched, not punched",
      "Good strength to weight ratio",
      "Knuckled surface gives anti-skid grip",
      "Can be welded, deep drawn and folded",
    ],
    sections: [
      {
        heading: "Reading an expanded metal size",
        body: [
          "Expanded metal is described by the size of its diamond. SWD is the short way of the diamond and LWD is the long way. The strand width (also called the dent) is the metal used to form one strand, and the strand thickness is the gauge. The bond is where two strands meet. LWM and SWM give the overall sheet dimensions along each direction.",
          "Give us the SWD, LWD, strand width, thickness and sheet size, or simply tell us the use and we will suggest a mesh.",
        ],
      },
    ],
    faqs: [
      { q: "What is expanded metal?", a: "A single sheet of metal that is slit and stretched into a pattern of openings. Very little material is wasted." },
      { q: "What patterns are available?", a: "Diamond, square, hexagonal, grating and half round." },
      { q: "What thickness and widths can you make?", a: "Up to 6 mm thick, in standard widths of 900 mm, 1250 mm and 1500 mm, with custom lengths or in coil form." },
      { q: "Can expanded metal be welded or formed?", a: "Yes. Because it is one piece, it can be welded, deep drawn and folded." },
    ],
    related: ["decorative-perforated-sheet", "welded-wire-mesh", "perforated-sheets"],
    art: "diamond",
  },
  {
    slug: "laser-cutting",
    name: "CNC Laser Cutting",
    short: "Fibre laser cutting to your drawing, up to 14 mm plate, in all common metals.",
    category: "Processing",
    metaTitle: "CNC Laser Cutting Services in Pune up to 14 mm | Shree Perforators",
    metaDescription:
      "CNC fibre laser cutting job work in Pune for MS, SS, aluminium, GI, copper, brass and titanium up to 14 mm. Cut to your DXF or drawing, combined with turret punching to save cost.",
    h1: "CNC laser cutting to your drawing, up to 14 mm",
    primaryKeyword: "laser cutting services in Pune",
    keywords: ["CNC laser cutting Pune", "fiber laser cutting job work", "sheet metal laser cutting", "SS laser cutting", "MS laser cutting Pune", "laser cutting Talawade"],
    intro:
      "Send us a drawing and we will cut it. Our CNC fibre laser cuts carbon steel, stainless steel, aluminium, galvanised steel, copper, brass and titanium up to 14 mm thick, with clean edges and accurate dimensions. Because we also run turret punching in the same plant, we combine the two to bring the cost down.",
    materials: ["Carbon steel / MS", "Stainless steel", "Aluminium", "Galvanised steel", "Copper", "Brass", "Titanium"],
    specs: [
      { label: "Max thickness", value: "14 mm plate" },
      { label: "Input", value: "Any drawing or design, in any metal" },
      { label: "Process", value: "CNC fibre laser, combined with turret punching" },
      { label: "Flatness", value: "Warpage (bow) control after cutting" },
    ],
    applications: [
      "General sheet metal fabrication",
      "Automotive parts and brackets",
      "Electronics and enclosures",
      "Medical and semiconductor equipment parts",
      "Perforated designs with very small holes in thick plate",
      "Decorative screens and signage",
    ],
    sections: [
      {
        heading: "Laser or punch? We decide per feature",
        body: [
          "Punching is fast and cheap for repeated holes. The laser has no minimum hole size and can cut any outline. On many parts we punch the repeat holes and laser cut the outline and the odd features, which gives a better price than cutting everything on the laser.",
          "To quote, we need the material, thickness, quantity and a drawing. DXF and DWG are ideal; a dimensioned PDF or sketch also works.",
        ],
      },
    ],
    faqs: [
      { q: "What thickness can you laser cut?", a: "Plate up to 14 mm thick." },
      { q: "Which metals can you laser cut?", a: "Carbon steel, stainless steel, aluminium, galvanised steel, copper, brass and titanium." },
      { q: "Can you cut to my custom drawing?", a: "Yes, we cut any drawing or design in any of these metals. Send the drawing with material, thickness and quantity." },
      { q: "Will laser cut parts stay flat?", a: "We specialise in warpage control and can level parts so they stay flat after cutting." },
    ],
    related: ["cnc-turret-punching", "sheet-leveling", "perforated-sheets", "decorative-perforated-sheet"],
    art: "laser",
  },
  {
    slug: "cnc-turret-punching",
    name: "CNC Turret Punching",
    short: "Any hole shape, any layout, combined with laser cutting to save cost.",
    category: "Processing",
    metaTitle: "CNC Turret Punching Job Work in Pune | Shree Perforators",
    metaDescription:
      "CNC turret punching in Pune for MS, SS, GI and aluminium sheet. Round, square, oblong and custom holes, blank areas and mixed patterns, combined with laser cutting.",
    h1: "CNC turret punching for custom hole layouts",
    primaryKeyword: "CNC turret punching Pune",
    keywords: ["turret punching job work", "CNC punching Pune", "sheet metal punching", "turret punch perforation"],
    intro:
      "A CNC turret punch press carries a range of tools and places each hole exactly where the program says. That makes it ideal for perforated panels with plain margins, mixed hole shapes, logos and parts that need both holes and cut-outs.",
    materials: ["Stainless steel", "Mild steel", "Galvanised steel", "Aluminium"],
    specs: [
      { label: "Hole shapes", value: "Round, square, oblong, rectangular and special dies" },
      { label: "Layouts", value: "Blank margins, zones, mixed patterns" },
      { label: "Combined with", value: "Fibre laser cutting, shearing, bending, levelling" },
    ],
    applications: ["Perforated panels with plain borders", "Electrical enclosures", "Speaker and radio grills", "Cable trays", "Appliance parts", "Architectural panels"],
    sections: [
      {
        heading: "Tooling that already exists saves you money",
        body: [
          "Round, square, oblong and rectangular dies are standard. Special dies can be developed in-house for repeat jobs. If a feature can be punched with an existing tool, it usually costs less than cutting it on the laser.",
        ],
      },
    ],
    faqs: [
      { q: "Can you leave plain margins around a perforated area?", a: "Yes. Turret punching places every hole by program, so blank borders and zones are simple." },
      { q: "Do you make special dies?", a: "Yes. The group develops custom dies, tools and special machinery for special jobs." },
    ],
    related: ["laser-cutting", "perforated-sheets", "sheet-leveling"],
    art: "square",
  },
  {
    slug: "sheet-leveling",
    name: "Precision Sheet Levelling",
    short: "Bow and warpage control so perforated and laser cut sheets lie flat.",
    category: "Processing",
    metaTitle: "Precision Sheet Levelling for Perforated & Laser Cut Sheets | Pune",
    metaDescription:
      "Precision sheet levelling and bow control for perforated and laser cut sheets in all metals. Flat sheets for fabrication, cladding and machinery. Shree Perforators, Pune.",
    h1: "Precision sheet levelling: flat sheets, every time",
    primaryKeyword: "sheet levelling Pune",
    keywords: ["sheet leveling", "perforated sheet flattening", "bow control perforated sheet", "warpage control sheet metal"],
    intro:
      "Punching and cutting stretch a sheet unevenly, so it bows. A bowed sheet is hard to weld, looks poor on a facade and can jam in a machine. We specialise in bow and warpage control and level sheets in all metals before dispatch.",
    materials: ["All metals we perforate or cut"],
    specs: [
      { label: "Purpose", value: "Remove bow and warpage after perforation or cutting" },
      { label: "Materials", value: "All metals" },
    ],
    applications: ["Facade and ceiling panels", "Machine parts that must sit flat", "Screens that run on vibrating decks", "Panels for welding and fabrication"],
    sections: [
      {
        heading: "Why flatness is part of the quote",
        body: [
          "Ask any fabricator about perforated sheet and flatness comes up quickly. We treat levelling as part of the job, not an extra. If your drawing has a flatness tolerance, put it on the enquiry so we plan for it from the start.",
        ],
      },
    ],
    faqs: [{ q: "Do you level sheets you did not perforate?", a: "Ask us. Send the material, thickness, size and quantity and we will confirm." }],
    related: ["perforated-sheets", "laser-cutting", "cnc-turret-punching"],
    art: "round",
  },
  {
    slug: "welded-wire-mesh",
    name: "Welded Wire Mesh",
    short: "Welded mesh rolls and panels in SS, MS and galvanised wire, 1/2\" to 4\" openings.",
    category: "Wire mesh",
    metaTitle: "Welded Wire Mesh Manufacturer in Pune | SS, GI & MS Welded Mesh",
    metaDescription:
      "Welded wire mesh in stainless steel, low carbon steel, hot dip and electro galvanised wire. Openings 1/2\" × 1/2\" to 4\" × 4\", 50 ft rolls in 2 to 5 ft widths, custom sizes. Pune.",
    h1: "Welded wire mesh in rolls and custom sizes",
    primaryKeyword: "welded wire mesh manufacturer",
    keywords: ["welded mesh Pune", "GI welded wire mesh", "SS welded mesh", "welded mesh rolls", "construction wire mesh"],
    intro:
      "Welded wire mesh is a grid of wires welded at every crossing, so it holds its shape when cut. We supply it in stainless steel, low carbon steel, and hot dip or electro galvanised wire, in standard rolls or custom sizes.",
    materials: ["Stainless steel", "Low carbon steel", "Hot dip galvanised wire", "Electro galvanised wire"],
    specs: [
      { label: "Standard roll length", value: "50 ft" },
      { label: "Standard widths", value: "2 ft, 3 ft, 4 ft, 5 ft" },
      { label: "Openings", value: "1/2\" × 1/2\" up to 4\" × 4\"" },
      { label: "Custom", value: "Sizes on request" },
    ],
    applications: ["Building and construction", "Window and safety guards", "Fencing, caging and enclosures", "Farm, garden and agriculture", "Exhibitions and decorative work"],
    sections: [
      {
        heading: "How to order",
        body: ["Tell us the opening size, the wire gauge (SWG), the roll or panel size and the quantity. The table below lists the standard openings and the wire range for each."],
      },
    ],
    table: {
      caption: "Standard welded mesh openings and wire diameters",
      head: ["Opening (inch)", "Opening (mm)", "Wire (SWG)"],
      rows: [
        ['1/2" × 1/2"', "12.7 × 12.7", "19 to 18"],
        ['5/8" × 5/8"', "16 × 16", "19 to 16"],
        ['1" × 1"', "25.4 × 25.4", "15 to 10"],
        ['1" × 2"', "25.4 × 50.8", "15 to 10"],
        ['1 1/4" × 1 1/4"', "32 × 32", "15 to 10"],
        ['1 1/4" × 3"', "32 × 75", "14 to 10"],
        ['1 1/2" × 1 1/2"', "40 × 40", "14 to 8"],
        ['2" × 2"', "50.8 × 50.8", "14 to 6"],
        ['3" × 3"', "76 × 76", "14 to 6"],
        ['4" × 4"', "101 × 101", "14 to 6"],
      ],
    },
    faqs: [
      { q: "What sizes do welded mesh rolls come in?", a: "Standard rolls are 50 ft long in 2, 3, 4 or 5 ft widths. Custom sizes are available on request." },
      { q: "Which materials are available?", a: "Stainless steel, low carbon steel, hot dip galvanised and electro galvanised wire." },
      { q: "What do I need to send for a quote?", a: "Opening size, wire gauge, roll size and quantity." },
    ],
    related: ["crimped-wire-mesh", "expanded-metal", "knitted-wire-mesh-demister-pad"],
    art: "mesh",
  },
  {
    slug: "knitted-wire-mesh-demister-pad",
    name: "Knitted Wire Mesh & Demister Pads",
    short: "Knitted mesh and demister pads in SS, copper, aluminium and GI, 25 to 600 mm wide.",
    category: "Wire mesh",
    metaTitle: "Demister Pad & Knitted Wire Mesh Manufacturer in Pune",
    metaDescription:
      "Knitted wire mesh and demister pads in stainless steel, copper, aluminium and GI. Plain or corrugated weave, widths 25 to 600 mm, custom sizes. For refineries, petrochemical and pharma.",
    h1: "Knitted wire mesh and demister pads",
    primaryKeyword: "demister pad manufacturer",
    keywords: ["knitted wire mesh", "demister pad Pune", "mist eliminator pad", "SS knitted mesh", "wire mesh demister"],
    intro:
      "A demister pad is made of knitted wire mesh. It catches mist and fine liquid droplets carried in a gas stream, so the gas leaves the vessel dry. We supply knitted mesh in plain and corrugated weaves for demisters, filters and separators.",
    materials: ["Stainless steel", "Copper", "Aluminium", "Galvanised steel (GI)"],
    specs: [
      { label: "Weave", value: "Plain or corrugated" },
      { label: "Standard widths", value: "25 mm to 600 mm" },
      { label: "Custom", value: "Sizes on request" },
    ],
    applications: ["Filtration and separation", "Refineries and oil fields", "Petrochemical plants", "Pharmaceutical plants", "Automobile industry"],
    sections: [
      {
        heading: "What to specify",
        body: ["Send the material, wire diameter, width, density and quantity. If you are replacing an existing pad, the vessel diameter and the old pad's thickness help us match it."],
      },
    ],
    faqs: [
      { q: "What is a demister pad?", a: "A pad of knitted wire mesh that removes mist and liquid droplets from a gas stream in process equipment." },
      { q: "Which widths do you make?", a: "Standard widths from 25 mm to 600 mm, and custom sizes on request." },
    ],
    related: ["welded-wire-mesh", "stainless-steel-perforated-sheet", "crimped-wire-mesh"],
    art: "knit",
  },
  {
    slug: "perforated-cable-tray",
    name: "Perforated Cable Trays",
    short: "Made-to-size perforated cable trays in MS, SS, aluminium, GI and hot dip galvanised.",
    category: "Fabricated",
    metaTitle: "Perforated Cable Tray Manufacturer in Pune | GI, HDG, SS Cable Trays",
    metaDescription:
      "Perforated cable trays made to your size in carbon steel, stainless steel, aluminium, GI and hot dip galvanised steel. Painted, polished or electroplated. Pune manufacturer.",
    h1: "Perforated cable trays, made to your run",
    primaryKeyword: "perforated cable tray manufacturer",
    keywords: ["perforated cable tray Pune", "GI cable tray", "HDG cable tray", "SS cable tray", "cable tray manufacturer Maharashtra"],
    intro:
      "Perforated cable trays carry and ventilate cables in buildings, plants and panels. We punch and form them in-house to your width, height, thickness and hole pattern, then finish them to suit the site.",
    materials: ["Carbon steel", "Stainless steel", "Aluminium", "Galvanised steel", "Hot dip galvanised steel"],
    specs: [
      { label: "Sizes", value: "Made to order to your width, height and length" },
      { label: "Thickness", value: "Wide range; tell us your requirement" },
      { label: "Hole patterns", value: "Many patterns, customisable" },
    ],
    finishes: ["Painted", "Polished", "Electroplated", "Hot dip galvanised"],
    applications: ["Cable handling in buildings", "Power distribution", "Control units", "Communication units", "Commercial and industrial construction"],
    features: ["Accurate sizes", "Abrasion resistant", "Easy to install", "Long wear life"],
    sections: [
      {
        heading: "To quote a tray",
        body: ["Send the tray width and height, thickness, material, finish and quantity, plus any bends, tees or covers you need."],
      },
    ],
    faqs: [
      { q: "Can cable trays be made to a custom size?", a: "Yes. Size, thickness and hole pattern can all be customised." },
      { q: "Which finishes are available?", a: "Painting, polishing and electroplating are done in-house, and hot dip galvanising is offered." },
    ],
    related: ["gi-perforated-sheet", "perforated-sheets", "cnc-turret-punching"],
    art: "tray",
  },
  {
    slug: "crimped-wire-mesh",
    name: "Crimped Wire Mesh",
    short: "Pre-crimped woven mesh for screening, guards and vibrating screens.",
    category: "Wire mesh",
    metaTitle: "Crimped Wire Mesh Manufacturer in Pune | Shree Perforators",
    metaDescription:
      "Crimped wire mesh for quarry and mining screens, vibrating screens, guards and partitions. Made at the Jai Shree Group's dedicated crimped mesh plant in Talawade, Pune.",
    h1: "Crimped wire mesh for screening and guarding",
    primaryKeyword: "crimped wire mesh",
    keywords: ["crimped wire mesh Pune", "quarry screen mesh", "vibrating screen mesh", "woven wire mesh"],
    intro:
      "Crimped wire mesh is woven from wires that are crimped (bent) before weaving, so the crossings lock together and the openings stay square under load. It is the standard mesh for vibrating screens, quarry and mining screens, guards and partitions. The Jai Shree Group has run a dedicated crimped mesh and vibrating screen plant in Talawade since 2009.",
    materials: ["Tell us your requirement"],
    specs: [{ label: "Sizes", value: "To order: send wire diameter, aperture, panel size and quantity" }],
    applications: ["Vibrating screens", "Mining and quarrying", "Stone crushers", "Machine guards", "Partitions"],
    sections: [
      {
        heading: "What to specify",
        body: ["Send the aperture (opening), wire diameter, material, panel or roll size, edge finish (hooks, plain) and quantity. If you are replacing a screen, the old screen's dimensions help."],
      },
    ],
    faqs: [{ q: "Do you make crimped mesh for vibrating screens?", a: "Yes. The group set up a dedicated crimped mesh and vibrating screen plant at Talawade in 2009." }],
    related: ["vibrating-screens", "welded-wire-mesh", "ms-perforated-sheet"],
    art: "crimp",
  },
  {
    slug: "vibrating-screens",
    name: "Vibrating Screens & Screen Plates",
    short: "Perforated screen plates and crimped mesh decks for vibrating screens.",
    category: "Fabricated",
    metaTitle: "Vibrating Screen Plates & Mesh Manufacturer in Pune | Shree Perforators",
    metaDescription:
      "Perforated screen plates and crimped mesh for vibrating screens in mining, quarrying, sugar and food processing. Made in Talawade, Pune by the Jai Shree Group.",
    h1: "Vibrating screen plates and mesh",
    primaryKeyword: "vibrating screen plates",
    keywords: ["vibrating screen mesh", "perforated screen plate", "screen plates for crusher", "sugar screen plates"],
    intro:
      "A vibrating screen sorts material by size, and the deck does the sorting. We make both kinds of deck: heavy perforated screen plates punched up to 12 mm thick, and crimped wire mesh panels from the group's dedicated plant in Talawade.",
    materials: ["Mild steel", "Stainless steel", "Other metals on request"],
    specs: [
      { label: "Perforated plates", value: "Punched up to 12 mm thickness" },
      { label: "Mesh decks", value: "Crimped wire mesh to order" },
    ],
    applications: ["Mining and quarrying", "Stone crushers", "Sugar industry", "Food processing and grain cleaning", "Pulverizers"],
    sections: [
      {
        heading: "Plate or mesh?",
        body: ["Perforated plate lasts longer under heavy impact and gives very consistent openings. Crimped mesh has more open area, so it passes material faster and costs less per square metre. Many screens use plate on the top deck and mesh below."],
      },
    ],
    faqs: [{ q: "Can you match an existing screen plate?", a: "Yes. Send the dimensions, hole size, pitch, thickness and material of the plate you are replacing, or a photo and sample." }],
    related: ["crimped-wire-mesh", "ms-perforated-sheet", "special-screens"],
    art: "slot",
  },
  {
    slug: "special-screens",
    name: "Special Screens & Custom Components",
    short: "Embossed plates, dimple de-stoners, huller, herringbone and pulverizer screens, test sieves and grills.",
    category: "Fabricated",
    metaTitle: "Special Perforated Screens & Custom Components | Huller, Dimple, Embossed",
    metaDescription:
      "Custom perforated components: embossed plates and trays, dimple de-stoner screens, huller screens, herringbone screens, perforated test sieves, pulverizer screens and speaker grills. Pune.",
    h1: "Special screens and components, made to drawing",
    primaryKeyword: "huller screen manufacturer",
    keywords: ["dimple perforated sheet", "de-stoner screen", "huller screen", "herringbone screen", "pulverizer screen", "perforated test sieve", "embossed perforated plate", "speaker grill sheet"],
    intro:
      "Some jobs need more than a flat sheet. The Jai Shree Group develops its own dies, tools and special machinery for these, and supplies special screens to food processing, agriculture and engineering plants.",
    materials: ["Stainless steel", "Mild steel", "Galvanised steel", "Aluminium"],
    specs: [{ label: "Made to", value: "Your drawing or sample" }],
    applications: [
      "Embossed plates and trays",
      "Dimple / de-stoner screens",
      "Huller screens",
      "Herringbone screens",
      "Perforated test sieves",
      "Pulverizing screens",
      "Speaker and radio grills",
      "Washing machine drums and parts",
    ],
    sections: [
      {
        heading: "Bring us the hard ones",
        body: ["If you have a part that other suppliers turned down, send a drawing or a sample. Because the group develops dies and tools in-house and keeps raw material in stock, one-off and special jobs are part of the normal work."],
      },
    ],
    faqs: [{ q: "Can you copy a screen from a sample?", a: "Yes. Send the sample or clear photos with dimensions and we will tell you how it can be made." }],
    related: ["vibrating-screens", "stainless-steel-perforated-sheet", "laser-cutting"],
    art: "decor",
  },
];

export const productBySlug = (slug: string) => products.find((p) => p.slug === slug);
export const productCategories = ["Perforated sheet", "Processing", "Wire mesh", "Fabricated"] as const;
