/**
 * Real photography.
 * Local files in /public/images come from the Jai Shree Group site repo (sainirahul2163/jai-shree-group).
 * Remote files are the Jai Shree Group gallery in its Supabase storage, the same images
 * jaishreegroup.com shows with the caption "manufactured at Jai Shree Group, Pune".
 * Captions only say what the picture shows. Swap in Shree Perforators' own plant photos
 * when the client sends them (see docs/05-content-sources.md).
 */
export type Photo = { src: string; alt: string; w: number; h: number; caption?: string };

const SB = "https://myhqzpnxwyytqtgoxldy.supabase.co/storage/v1/object/public/gallery";
export const FACTORY_VIDEO =
  "https://myhqzpnxwyytqtgoxldy.supabase.co/storage/v1/object/public/video/Jai-shree-video-compressed.mp4";

const local = (name: string, alt: string, w: number, h: number, caption?: string): Photo => ({ src: `/images/${name}.webp`, alt, w, h, caption });
const remote = (name: string, alt: string, wide = false, caption?: string): Photo => ({
  src: `${SB}/${name}.webp`,
  alt,
  w: wide ? 1600 : 1200,
  h: wide ? 900 : 1200,
  caption,
});

/**
 * Industry scene photos from Unsplash, free to use under the Unsplash License
 * (https://unsplash.com/license). They show where perforated sheet and mesh are used,
 * not Shree Perforators' own jobs, so captions never claim them as our work.
 * Source page for each: https://unsplash.com/photos/<id>. See docs/05-content-sources.md.
 */
const UN = (photo: string, alt: string, caption: string): Photo => ({
  src: `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=1800&h=1200&q=80`,
  alt,
  w: 1800,
  h: 1200,
  caption,
});

export const photos = {
  indArchitecture: UN("photo-1774527306628-a66bf7a6fdba", "Perforated metal screen on a building, in a green frame", "Perforated facade screen"),
  indAutomotive: UN("photo-1691706268935-79f076368283", "Car exhaust tip with a honeycomb mesh insert", "Exhaust with mesh insert"),
  indAppliances: UN("photo-1761079976271-3a78f547ca67", "Inside a stainless steel washing machine drum with perforated walls", "Washing machine drum"),
  indFabrication: UN("photo-1738162837408-5fbf53f0b97a", "Welding sparks over a perforated steel part in a workshop", "Welding a perforated part"),
  indAcoustics: UN("photo-1775135999585-038ef9c4e37d", "Dark perforated metal surface with deep circular holes, like a speaker grille", "Perforated grille"),
  indFiltration: UN("photo-1509609256540-0ebae191d92b", "Curved woven metal mesh screen seen from inside", "Metal mesh screen"),
  indFood: UN("photo-1565647952915-9644fcd446a4", "Combine harvester working a wheat field at golden hour", "Grain harvest"),
  indFurniture: UN("photo-1775830389135-2b4f91d12b1f", "Yellow perforated metal chair beside a perforated metal box", "Perforated metal chair"),
  hero: local("hero-perforated-sheet", "Close-up of a round-hole perforated metal sheet catching the light", 2000, 1628, "Perforated sheet close-up"),
  plant: local("plant-exterior", "Exterior of a Jai Shree Group manufacturing plant", 1800, 735, "A Jai Shree Group plant"),
  laser: local("fibre-laser-cutting", "Fibre laser cutting a steel sheet with sparks flying", 1600, 960, "Fibre laser cutting"),
  emStack: local("expanded-metal-stack", "Stacked expanded metal sheets", 900, 589, "Expanded metal sheets"),
  emClose: local("expanded-metal-closeup", "Close-up of expanded metal mesh", 900, 590, "Expanded metal mesh"),
  panels: local("perforated-panels", "Perforated panels in different hole patterns and colours", 1600, 962, "Perforated panels"),
  coils: local("coil-stock", "Steel coil stock in the store", 1200, 1200, "Coil stock"),
  fineBlank: local("perforated-fine-blank", "Round blank with fine perforation", 1200, 1200, "Finely perforated round blank"),
  roundBlank: local("perforated-round-blank", "Round perforated plate blank", 1200, 1200, "Perforated round blank"),
  emDiamond: local("expanded-diamond", "Diamond expanded metal", 400, 557),
  emOrange: local("expanded-orange", "Painted expanded metal", 400, 557),

  unit1: remote("manufacturing-unit-01", "Inside a Jai Shree Group manufacturing unit", false, "Inside a Jai Shree Group unit"),
  unit2: remote("manufacturing-unit-02", "Machines inside a Jai Shree Group manufacturing unit", false, "Inside a Jai Shree Group unit"),
  unit3: remote("manufacturing-unit-03", "Production floor of a Jai Shree Group unit", false, "Inside a Jai Shree Group unit"),
  unit4: remote("manufacturing-unit-04", "Production floor of a Jai Shree Group unit", false, "Inside a Jai Shree Group unit"),
  turretWide: remote("turret-punching-06-wide", "CNC turret punching machine", true, "CNC turret punching"),
  turret1: remote("turret-punching-01", "CNC turret punching a perforated sheet", false, "CNC turret punching"),
  turret2: remote("turret-punching-02", "Turret punched sheet", false, "CNC turret punching"),
  turret3: remote("turret-punching-03", "Turret punched sheet", false, "CNC turret punching"),
  laser1: remote("laser-cutting-01", "Laser and CNC perforated part", false, "Laser cutting and CNC perforation"),
  laser2: remote("laser-cutting-02", "Laser cut perforated part", false, "Laser cutting"),
  laserWide: remote("laser-cutting-03-wide", "Laser cut steel parts", true, "Laser cutting"),
  boiler: remote("laser-cutting-06-wide", "CNC perforated sheet for industrial boilers", true, "CNC perforated sheet for industrial boilers"),
  em1: remote("expanded-metal-01", "Expanded metal sheet", false, "Expanded metal"),
  em2: remote("expanded-metal-02", "Expanded metal sheet", false, "Expanded metal"),
  em3: remote("expanded-metal-03", "Expanded metal sheet", false, "Expanded metal"),
  emCeiling: remote("expanded-metal-09", "Expanded metal used as a roof ceiling", false, "Expanded metal roof ceiling"),
  leveling: remote("precision-sheet-leveling-02-wide", "Precision sheet levelling machine", true, "Precision sheet levelling"),
  trayWide: remote("custom-component-10-wide", "Perforated cable tray", true, "Perforated cable tray"),
  trayCnc: remote("custom-component-09-wide", "CNC perforated cable tray", true, "CNC perforated cable tray"),
  dimple: remote("custom-component-11-wide", "CNC dimple perforated sheet", true, "CNC dimple perforated sheet"),
  steps: remote("custom-component-07", "CNC dimple perforated foot steps", false, "Dimple perforated foot steps"),
  louver: remote("custom-component-14", "Louver CNC perforated sheet", false, "Louver perforated sheet"),
  tray: remote("custom-component-13", "Custom perforated tray", false, "Custom perforated tray"),
  ps1: remote("perforated-sheet-01", "Perforated metal sheet", false, "Perforated sheet"),
  ps2: remote("perforated-sheet-02", "Perforated metal sheet", false, "Perforated sheet"),
  ps3: remote("perforated-sheet-03", "Perforated metal sheet", false, "Perforated sheet"),
  ps4: remote("perforated-sheet-04", "Perforated metal sheet", false, "Perforated sheet"),
  ps5: remote("perforated-sheet-05", "Perforated metal sheet", false, "Perforated sheet"),
  ps6: remote("perforated-sheet-06", "Perforated metal sheet", false, "Perforated sheet"),
  ps7: remote("perforated-sheet-07", "Perforated metal sheet", false, "Perforated sheet"),
  ps8: remote("perforated-sheet-08", "Perforated metal sheet", false, "Perforated sheet"),
  ps9: remote("perforated-sheet-09", "Perforated metal sheet", false, "Perforated sheet"),
  ps10: remote("perforated-sheet-10", "Perforated metal sheet", false, "Perforated sheet"),
  ps11: remote("perforated-sheet-11", "Perforated metal sheet", false, "Perforated sheet"),
  ps12: remote("perforated-sheet-12", "Perforated metal sheet", false, "Perforated sheet"),
  ps13: remote("perforated-sheet-13", "Perforated metal sheet", false, "Perforated sheet"),
  ps14w: remote("perforated-sheet-14-wide", "Perforated metal sheets", true, "Perforated sheet"),
  ps19w: remote("perforated-sheet-19-wide", "Perforated metal sheets", true, "Perforated sheet"),
  ps21w: remote("perforated-sheet-21-wide", "Perforated metal sheets", true, "Perforated sheet"),
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;

/** Lead photo + gallery per product. Products with no real photo fall back to the pattern drawing. */
export const productMedia: Record<string, { hero?: PhotoKey; gallery: PhotoKey[] }> = {
  "perforated-sheets": { hero: "hero", gallery: ["ps1", "ps2", "turret1", "ps14w"] },
  "stainless-steel-perforated-sheet": { hero: "roundBlank", gallery: ["ps3", "ps4", "fineBlank"] },
  "ms-perforated-sheet": { hero: "ps5", gallery: ["ps6", "coils", "boiler"] },
  "aluminium-perforated-sheet": { hero: "ps7", gallery: ["ps8", "panels"] },
  "gi-perforated-sheet": { hero: "ps9", gallery: ["ps10", "trayWide"] },
  "decorative-perforated-sheet": { hero: "panels", gallery: ["ps19w", "louver", "ps21w"] },
  "expanded-metal": { hero: "emStack", gallery: ["em1", "em2", "emCeiling", "emClose"] },
  "laser-cutting": { hero: "laser", gallery: ["laser1", "laser2", "laserWide"] },
  "cnc-turret-punching": { hero: "turretWide", gallery: ["turret1", "turret2", "turret3"] },
  "sheet-leveling": { hero: "leveling", gallery: ["ps11", "ps12"] },
  "welded-wire-mesh": { gallery: [] },
  "knitted-wire-mesh-demister-pad": { gallery: [] },
  "perforated-cable-tray": { hero: "trayWide", gallery: ["trayCnc", "tray"] },
  "crimped-wire-mesh": { gallery: [] },
  "vibrating-screens": { hero: "fineBlank", gallery: ["roundBlank"] },
  "special-screens": { hero: "boiler", gallery: ["dimple", "steps", "fineBlank"] },
};

export const industryMedia: Record<string, PhotoKey> = {
  automotive: "indAutomotive",
  acoustics: "indAcoustics",
  "architecture-construction": "indArchitecture",
  furniture: "indFurniture",
  "fabrication-engineering": "indFabrication",
  filtration: "indFiltration",
  "food-pharma": "indFood",
  appliances: "indAppliances",
};

/** Order of the public gallery page. */
export const galleryOrder: PhotoKey[] = [
  "hero", "turretWide", "laser", "unit1", "ps1", "emStack", "boiler", "ps2", "dimple", "unit2",
  "leveling", "panels", "trayWide", "emCeiling", "ps3", "laser1", "roundBlank", "louver", "unit3",
  "ps14w", "turret1", "em1", "steps", "fineBlank", "trayCnc", "ps4", "unit4", "laserWide", "coils", "ps19w",
];
