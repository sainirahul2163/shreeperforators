import type { Faq } from "./products";

/**
 * Service-area pages. Each page has unique, locally relevant text (industrial areas,
 * typical uses, how supply works) to avoid thin "doorway" pages. Only cities that the
 * existing site names as supplied (Pune, Mumbai, Thane, Navi Mumbai, Nashik) or that are
 * part of the Pune industrial belt are included. Add more only with unique content.
 */
export type Location = {
  slug: string;
  city: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  keywords: string[];
  intro: string;
  areas: string[];
  body: string[];
  popular: string[];
  faqs: Faq[];
};

export const locations: Location[] = [
  {
    slug: "pune",
    city: "Pune",
    metaTitle: "Perforated Sheet Manufacturer in Pune | Shree Perforators, Talawade",
    metaDescription:
      "Looking for perforated sheet manufacturers in Pune? Shree Perforators makes perforated sheets, expanded metal, laser cut parts and wire mesh at Talawade, Pune 411062. Call or WhatsApp.",
    h1: "Perforated sheet manufacturer in Pune",
    keywords: ["perforated sheet manufacturer in Pune", "perforated sheet Pune", "metal perforators Pune", "perforated sheet dealers Pune", "laser cutting Pune"],
    intro:
      "Shree Perforators makes perforated sheets in Pune, at our own plant in Talawade, Pimpri-Chinchwad. The Jai Shree Group has run its Pune unit here since 1997, so buyers across the city deal directly with the manufacturer, not a trader.",
    areas: ["Talawade", "Chikhli", "Bhosari MIDC", "Pimpri", "Chinchwad", "Chakan", "Hinjewadi", "Hadapsar", "Ranjangaon", "Shirwal"],
    body: [
      "Pune's engineering base runs from the automotive and component plants around Chakan and Bhosari to fabrication shops across Pimpri-Chinchwad and food, pharma and construction projects across the city. Each needs perforated metal for something different: filters and silencers, guards and enclosures, sieves and screens, ceilings and facades.",
      "Because we punch, laser cut, shear, bend and level in one plant, a Pune buyer can send one drawing and get finished, flat parts back. You are welcome to visit the plant to see samples or discuss a job.",
    ],
    popular: ["perforated-sheets", "laser-cutting", "stainless-steel-perforated-sheet", "ms-perforated-sheet", "expanded-metal"],
    faqs: [
      { q: "Where is your factory in Pune?", a: "Gat No. 94, Sonawane Vasti, Jyotiba Nagar, Talawade, Pune 411062." },
      { q: "Can I visit to see samples?", a: "Yes. Call or WhatsApp us first so the right person is available." },
    ],
  },
  {
    slug: "pimpri-chinchwad",
    city: "Pimpri-Chinchwad",
    metaTitle: "Perforated Sheets in Pimpri-Chinchwad, Bhosari & Chikhli | Shree Perforators",
    metaDescription:
      "Perforated sheet manufacturer in Pimpri-Chinchwad. Our Talawade plant supplies perforated sheets, laser cutting and expanded metal to Bhosari, Chikhli, Pimpri, Chinchwad and Nigdi.",
    h1: "Perforated sheets in Pimpri-Chinchwad",
    keywords: ["perforated sheet Pimpri Chinchwad", "perforated sheet Bhosari", "laser cutting Bhosari MIDC", "sheet metal job work Chikhli"],
    intro:
      "Our plant is in Talawade, inside Pimpri-Chinchwad, so for fabricators in Bhosari, Chikhli, Pimpri, Chinchwad, Nigdi and Akurdi we are a local supplier for perforation, laser cutting and levelling.",
    areas: ["Bhosari MIDC", "Chikhli", "Talawade", "Nigdi", "Akurdi", "Pimpri", "Chinchwad", "Moshi", "Bhosari", "Kudalwadi"],
    body: [
      "Pimpri-Chinchwad's small and mid-sized fabricators often need short runs at short notice: a set of guards, a batch of filter sheets, a few laser cut panels. Being close by makes it practical to drop off a sample, check a first piece, or collect an urgent order.",
      "Laser cutting and turret punching are both available as job work, so you can send your own drawings and get flat, finished parts back.",
    ],
    popular: ["laser-cutting", "cnc-turret-punching", "ms-perforated-sheet", "sheet-leveling"],
    faqs: [{ q: "Do you do laser cutting job work for local fabricators?", a: "Yes. Send the drawing, material, thickness and quantity." }],
  },
  {
    slug: "chakan",
    city: "Chakan",
    metaTitle: "Perforated Sheets & Laser Cutting for Chakan MIDC | Shree Perforators",
    metaDescription:
      "Perforated sheets, laser cut parts and wire mesh for automotive and engineering plants in Chakan MIDC and Talegaon. Manufactured in Talawade, Pune.",
    h1: "Perforated sheets for Chakan's auto and engineering plants",
    keywords: ["perforated sheet Chakan", "laser cutting Chakan MIDC", "automotive perforated sheet Chakan"],
    intro:
      "Chakan is one of Pune's main automotive and engineering clusters. We supply perforated sheets, laser cut blanks and mesh to plants and vendors there from our Talawade unit in Pimpri-Chinchwad.",
    areas: ["Chakan MIDC Phase 1 to 4", "Mahalunge", "Talegaon", "Khed", "Nighoje", "Sanaswadi"],
    body: [
      "Automotive work usually means repeat parts, drawing revisions and steady schedules. Tell us your monthly volume and drawing revision and we will plan tooling and coil processing to suit.",
      "Common parts for the cluster include filter and silencer sheets, heat shields, fan guards and laser cut brackets.",
    ],
    popular: ["perforated-sheets", "laser-cutting", "ms-perforated-sheet", "cnc-turret-punching"],
    faqs: [{ q: "Do you supply automotive component makers?", a: "Yes, we undertake supply work for automobile companies and industries." }],
  },
  {
    slug: "mumbai",
    city: "Mumbai",
    metaTitle: "Perforated Sheet Supplier for Mumbai | Shree Perforators, Jai Shree Group",
    metaDescription:
      "Perforated sheets, expanded metal, laser cutting and wire mesh for Mumbai projects. Manufactured by the Jai Shree Group in Pune, with a group plant in Bhayander.",
    h1: "Perforated sheets for Mumbai",
    keywords: ["perforated sheet supplier Mumbai", "perforated sheet manufacturer Mumbai", "expanded metal Mumbai"],
    intro:
      "We supply perforated sheets, expanded metal, laser cut parts and mesh to buyers across Mumbai. The Jai Shree Group's first plant after Delhi was in Bhayander, set up by Mr. Inder Jangid and Mr. Shyam Jangid, so the group has served Mumbai for decades.",
    areas: ["Andheri MIDC", "Bhayander", "Vasai", "Goregaon", "Kandivali", "Mulund", "Bhandup", "Kurla"],
    body: [
      "Mumbai demand leans towards architecture and interiors (facades, ceilings, railings), pharmaceutical and food equipment, and engineering work. For architectural jobs we can make decorative patterns and finish them by powder coating, anodising or polishing.",
      "For Mumbai orders, share the delivery address with your enquiry so we can include transport in the quote.",
    ],
    popular: ["decorative-perforated-sheet", "stainless-steel-perforated-sheet", "expanded-metal", "aluminium-perforated-sheet"],
    faqs: [{ q: "Do you deliver to Mumbai?", a: "Yes, we supply to Mumbai. Include the delivery address in your enquiry so transport is quoted." }],
  },
  {
    slug: "thane",
    city: "Thane",
    metaTitle: "Perforated Sheet Supplier in Thane & Bhiwandi | Shree Perforators",
    metaDescription:
      "Perforated sheets, cable trays, wire mesh and laser cutting for Thane, Wagle Estate, Bhiwandi and Ambernath industry. Jai Shree Group, Pune.",
    h1: "Perforated sheets for Thane and Bhiwandi",
    keywords: ["perforated sheet Thane", "perforated sheet Bhiwandi", "cable tray Thane"],
    intro:
      "Thane district mixes engineering estates, warehousing and a constant flow of building projects. We supply perforated sheets, perforated cable trays, mesh and laser cut parts there.",
    areas: ["Wagle Estate", "Bhiwandi", "Kalyan", "Dombivli MIDC", "Ambernath", "Badlapur"],
    body: [
      "Electrical contractors and panel builders in the area often need perforated cable trays and ventilated panel sheets made to size; warehouses and plants need guards, partitions and mesh.",
    ],
    popular: ["perforated-cable-tray", "gi-perforated-sheet", "welded-wire-mesh", "perforated-sheets"],
    faqs: [{ q: "Do you supply to Thane?", a: "Yes. Share the delivery location with your enquiry." }],
  },
  {
    slug: "navi-mumbai",
    city: "Navi Mumbai",
    metaTitle: "Perforated Sheets for Navi Mumbai, Taloja & TTC MIDC | Shree Perforators",
    metaDescription:
      "Perforated sheets, demister pads and SS screens for chemical, pharma and engineering units in Navi Mumbai, TTC MIDC and Taloja. Jai Shree Group, Pune.",
    h1: "Perforated sheets for Navi Mumbai's process industry",
    keywords: ["perforated sheet Navi Mumbai", "demister pad Navi Mumbai", "SS perforated sheet Taloja"],
    intro:
      "Navi Mumbai's TTC and Taloja industrial areas are home to many chemical, pharmaceutical and engineering units. These plants use stainless perforated sheets, strainers, demister pads and screens.",
    areas: ["TTC MIDC (Turbhe, Mahape, Rabale, Pawane)", "Taloja MIDC", "Vashi", "Airoli", "Kharghar", "Panvel"],
    body: [
      "Process plants usually need the stainless grade, the hole size and the finish to be exactly right, and often need replacement parts that match an existing item. Send the old part's dimensions or a sample and we will match it.",
    ],
    popular: ["stainless-steel-perforated-sheet", "knitted-wire-mesh-demister-pad", "special-screens", "perforated-sheets"],
    faqs: [{ q: "Can you match a replacement demister pad?", a: "Send the material, wire diameter, width, density and the vessel size, or the old pad's details, and we will quote." }],
  },
  {
    slug: "nashik",
    city: "Nashik",
    metaTitle: "Perforated Sheet Supplier in Nashik, Satpur & Ambad | Shree Perforators",
    metaDescription:
      "Perforated sheets, laser cutting, expanded metal and screens for Nashik's Satpur, Ambad and Sinnar industrial areas, plus food and agri processing. Jai Shree Group, Pune.",
    h1: "Perforated sheets for Nashik",
    keywords: ["perforated sheet Nashik", "perforated sheet Satpur", "laser cutting Nashik", "grain cleaning screen Nashik"],
    intro:
      "Nashik combines engineering and automotive estates at Satpur, Ambad and Sinnar with a large food, grape and agri processing belt. Both use perforated metal: one for guards, filters and laser cut parts, the other for sieves, graders and de-stoner screens.",
    areas: ["Satpur MIDC", "Ambad MIDC", "Sinnar MIDC", "Igatpuri", "Dindori"],
    body: [
      "For agri and food processing, we make dimple de-stoner screens, huller and herringbone screens and stainless sieves. For engineering units, perforated sheets, laser cutting and turret punching to drawing.",
    ],
    popular: ["special-screens", "stainless-steel-perforated-sheet", "laser-cutting", "vibrating-screens"],
    faqs: [{ q: "Do you supply to Nashik?", a: "Yes, we supply Nashik. Share the delivery location with your enquiry." }],
  },
];

export const locationBySlug = (slug: string) => locations.find((l) => l.slug === slug);
