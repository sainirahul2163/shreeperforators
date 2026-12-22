import type { Faq, Art } from "./products";

export type Industry = {
  slug: string;
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  keywords: string[];
  intro: string;
  uses: { title: string; text: string }[];
  advice: string[];
  products: string[];
  faqs: Faq[];
  art: Art;
};

export const industries: Industry[] = [
  {
    slug: "automotive",
    name: "Automotive",
    metaTitle: "Perforated Sheets for the Automotive Industry | Pune Supplier",
    metaDescription:
      "Perforated sheets, laser cut parts and mesh for automotive filters, silencers, heat shields, grills and guards. Supplied from Talawade, close to Pune's auto belt.",
    h1: "Perforated metal for automotive parts",
    keywords: ["perforated sheet for automobile", "silencer perforated sheet", "automotive perforated parts Pune"],
    intro:
      "Pune is one of India's busiest automotive regions, and our Talawade plant sits right beside it. We supply perforated sheets, laser cut blanks and mesh to automobile companies and their component makers.",
    uses: [
      { title: "Filters", text: "Perforated tubes and sheets that support filter media in air, oil and fuel filters." },
      { title: "Silencers and heat shields", text: "Perforated sheets inside mufflers and shields, where open area controls sound and heat." },
      { title: "Grills and guards", text: "Radiator grills, fan guards and protective screens." },
      { title: "Laser cut blanks", text: "Brackets and flat parts cut to drawing, punched and cut in one setup." },
    ],
    advice: ["For production parts, send the annual volume and the drawing revision so we can plan tooling and coil processing."],
    products: ["perforated-sheets", "ms-perforated-sheet", "stainless-steel-perforated-sheet", "laser-cutting", "cnc-turret-punching"],
    faqs: [{ q: "Do you supply automobile companies?", a: "Yes, we undertake supply work for automobile companies and industries." }],
    art: "round",
  },
  {
    slug: "acoustics",
    name: "Acoustics & Sound Control",
    metaTitle: "Acoustic Perforated Panels & Sheets | Sound Control | Pune",
    metaDescription:
      "Perforated sheets for acoustic panels, soundproof enclosures, speaker grills and silencers. We suggest the pattern and open area for your room or machine. Pune manufacturer.",
    h1: "Perforated sheets for acoustics and sound control",
    keywords: ["acoustic perforated panel", "perforated sheet for sound absorption", "speaker grill perforated sheet"],
    intro:
      "A perforated face lets sound pass through to the absorbing material behind it while protecting that material. The open area and hole size decide how well it works, so it pays to choose them deliberately.",
    uses: [
      { title: "Acoustic wall and ceiling panels", text: "Perforated aluminium or steel faces over mineral wool or foam." },
      { title: "Soundproof enclosures", text: "Machine and generator enclosures with perforated inner skins." },
      { title: "Speaker and radio grills", text: "Fine patterns that pass sound and protect the driver." },
      { title: "Silencers", text: "Perforated tubes inside exhaust and duct silencers." },
    ],
    advice: ["Tell us the space or machine and your target, and we will suggest a pattern and open area."],
    products: ["decorative-perforated-sheet", "aluminium-perforated-sheet", "perforated-sheets", "special-screens"],
    faqs: [{ q: "Can perforated sheets be used for acoustic panels?", a: "Yes. Describe your requirement and we will suggest a pattern and open area." }],
    art: "round",
  },
  {
    slug: "architecture-construction",
    name: "Construction & Architecture",
    metaTitle: "Architectural Perforated Panels for Facades, Ceilings & Railings | Pune",
    metaDescription:
      "Perforated and expanded metal for facades, sun screens, false ceilings, partitions, railings and fencing. Aluminium, SS, MS and GI, finished to order. Pune manufacturer.",
    h1: "Perforated and expanded metal for buildings",
    keywords: ["architectural perforated metal", "perforated facade panel India", "perforated railing sheet", "metal jali for buildings"],
    intro:
      "Architects use perforated and expanded metal to filter light, screen views, move air and add texture without adding much weight. Contractors use it for railings, fencing and plaster trims.",
    uses: [
      { title: "Facades and sun screens", text: "Aluminium or steel panels that shade and ventilate while keeping the view." },
      { title: "Ceilings and cladding", text: "Interior perforated sheets for false ceilings and walls." },
      { title: "Railings and balconies", text: "Infill panels for staircases and balconies." },
      { title: "Site and civil work", text: "Expanded metal for fencing, plaster trims and walkways; welded mesh for reinforcement and guards." },
    ],
    advice: ["Bring a sketch or reference image. For facades, share the panel size and fixing so we can plan the margins."],
    products: ["decorative-perforated-sheet", "aluminium-perforated-sheet", "expanded-metal", "welded-wire-mesh"],
    faqs: [{ q: "Can you make perforated panels with plain borders for fixing?", a: "Yes. CNC turret punching leaves plain margins wherever the drawing needs them." }],
    art: "decor",
  },
  {
    slug: "furniture",
    name: "Furniture & Accessories",
    metaTitle: "Perforated Metal Sheets for Furniture & Display Units | Pune",
    metaDescription:
      "Perforated and laser cut metal for furniture facades, cabinet doors, shelving, retail displays and accessories. Burr-free edges, powder coated or polished.",
    h1: "Perforated metal for furniture and accessories",
    keywords: ["perforated sheet for furniture", "perforated cabinet door sheet", "metal display panel"],
    intro:
      "Perforated metal shows up in chairs, lockers, cabinet doors, shelves and retail displays because it is strong, light and lets air through. Clean, burr-free edges matter here, since people touch it.",
    uses: [
      { title: "Cabinet doors and lockers", text: "Ventilated fronts in steel or aluminium." },
      { title: "Seating and tables", text: "Perforated seats, tops and panels." },
      { title: "Retail displays", text: "Pegboard-style and decorative display panels." },
    ],
    advice: ["Ask for powder coated samples if colour matching matters."],
    products: ["decorative-perforated-sheet", "aluminium-perforated-sheet", "laser-cutting"],
    faqs: [{ q: "Are the edges safe to touch?", a: "Interior sheets are made with burr-free, smooth edges for fitting." }],
    art: "decor",
  },
  {
    slug: "fabrication-engineering",
    name: "Fabrication & Engineering",
    metaTitle: "Perforated Sheets & Laser Cutting for Fabricators | Talawade, Pune",
    metaDescription:
      "Perforated sheets, laser cut parts, turret punching and levelling for fabricators and engineering firms in Pune, Chakan and Bhosari. Cut to drawing, levelled flat.",
    h1: "A perforation and cutting partner for fabricators",
    keywords: ["perforated sheet for fabrication", "sheet metal job work Pune", "laser cutting for fabricators"],
    intro:
      "Fabricators need sheets that arrive flat, on size and on time. We perforate, laser cut, shear, bend and level under one roof, so your shop can go straight to welding and assembly.",
    uses: [
      { title: "Machine guards", text: "Perforated or expanded guards that let operators see in." },
      { title: "Enclosures and panels", text: "Ventilated electrical and machine panels." },
      { title: "Platforms and walkways", text: "Expanded metal with anti-skid grip." },
    ],
    advice: ["Send DXF or DWG files with material and quantity for the fastest quote."],
    products: ["laser-cutting", "cnc-turret-punching", "sheet-leveling", "expanded-metal", "perforated-sheets"],
    faqs: [{ q: "Do you bend and shear as well?", a: "Yes. Shearing, bending and levelling are done in-house." }],
    art: "laser",
  },
  {
    slug: "filtration",
    name: "Filters & Screens",
    metaTitle: "Perforated Sheets for Filters, Strainers & Screens | Pune Manufacturer",
    metaDescription:
      "Perforated sheets, knitted mesh and demister pads for filters, strainers, baskets, separators and screens. SS, MS, GI and more. Talawade, Pune.",
    h1: "Perforated sheets and mesh for filtration",
    keywords: ["filter perforated sheet", "strainer perforated sheet", "perforated sheet for filter", "demister pad Pune"],
    intro:
      "Filtration is where hole size really matters. A perforated sheet can be the filter itself, or the rigid support that holds finer media in place. Knitted mesh and demister pads separate liquid from gas.",
    uses: [
      { title: "Strainers and baskets", text: "Rolled perforated sheet for strainer baskets." },
      { title: "Filter supports", text: "Perforated tubes and cages behind cartridges and bags." },
      { title: "Separators", text: "Knitted mesh demister pads in vessels and columns." },
      { title: "Air filtration", text: "Expanded metal and perforated faces in air filter units." },
    ],
    advice: ["Give us the particle size to retain and the flow you need; we will suggest hole size and open area."],
    products: ["stainless-steel-perforated-sheet", "knitted-wire-mesh-demister-pad", "expanded-metal", "perforated-sheets"],
    faqs: [{ q: "What is the smallest hole you can punch?", a: "When punching, the hole can be as small as the sheet thickness. For smaller holes we laser cut." }],
    art: "knit",
  },
  {
    slug: "food-pharma",
    name: "Food Processing & Pharma",
    metaTitle: "Perforated Sheets for Food Processing & Pharma Equipment | Pune",
    metaDescription:
      "Stainless steel perforated sheets, sieves, dimple de-stoner and huller screens for food, grain, sugar and pharmaceutical equipment. Made in Talawade, Pune.",
    h1: "Perforated stainless steel for food and pharma",
    keywords: ["SS perforated sheet for food industry", "pharma sieve perforated sheet", "de-stoner screen", "huller screen", "sugar screen"],
    intro:
      "Food and pharmaceutical equipment needs metal that is clean, strong and accurately perforated. Stainless steel is the usual choice, punched to exact hole sizes for sieving, drying, washing and grading.",
    uses: [
      { title: "Sieving and grading", text: "Perforated sieves and test sieves for powders and granules." },
      { title: "Grain and pulse cleaning", text: "Dimple de-stoner screens, huller screens and herringbone screens." },
      { title: "Sugar industry", text: "Perforated plates and screens for sugar equipment." },
      { title: "Food machines", text: "Perforated drums, trays and conveyor parts." },
    ],
    advice: ["For contact parts, specify the stainless grade and finish on your enquiry."],
    products: ["stainless-steel-perforated-sheet", "special-screens", "vibrating-screens", "perforated-sheets"],
    faqs: [{ q: "Which stainless grade should I use for food equipment?", a: "SS 304 suits most food contact work; SS 316 is preferred where salts or harsher chemicals are present. Tell us the grade you need." }],
    art: "round",
  },
  {
    slug: "appliances",
    name: "Washing Machines & Appliances",
    metaTitle: "Perforated Sheets for Washing Machines & Appliances | Pune",
    metaDescription:
      "Perforated sheets and parts for washing machine drums, dryers, refrigeration and HVAC equipment. Coil-to-coil perforation for volume runs. Pune manufacturer.",
    h1: "Perforated parts for washing machines and appliances",
    keywords: ["washing machine perforated sheet", "dryer drum perforated sheet", "HVAC perforated sheet"],
    intro:
      "Washing machine drums, dryers, refrigeration units and air conditioning equipment all use perforated sheet. Volume runs benefit from coil-to-coil perforation, which we run in-house.",
    uses: [
      { title: "Drums and baskets", text: "Perforated stainless and coated sheets for washing and drying drums." },
      { title: "Refrigeration and HVAC", text: "Grilles, diffusers and panels for central air conditioning and refrigeration equipment." },
      { title: "Dry cleaning machines", text: "Perforated parts for commercial laundry equipment." },
    ],
    advice: ["Send the expected monthly volume so we can plan coil processing."],
    products: ["perforated-sheets", "stainless-steel-perforated-sheet", "gi-perforated-sheet", "cnc-turret-punching"],
    faqs: [{ q: "Can you perforate from coil?", a: "Yes, coil to coil or coil to pieces." }],
    art: "round",
  },
];

export const industryBySlug = (slug: string) => industries.find((i) => i.slug === slug);
