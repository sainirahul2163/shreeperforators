/**
 * Single source of truth for company facts.
 * Every fact here was taken from shreeperforators.com, jaishreegroup.com or jaishreeind.com
 * (see docs/05-content-sources.md). Anything marked TODO must be confirmed by the client
 * before launch.
 */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://www.shreeperforators.com").replace(/\/$/, "");

export const company = {
  name: "Shree Perforators",
  alternateNames: ["Shree Metal Perforators"],
  group: "Jai Shree Group",
  groupUrl: "https://www.jaishreegroup.com",
  tagline: "Precision · Quality · Innovation",
  groupMotto: "Accept Challenges – Develop – Achieve",
  description:
    "Shree Perforators is a Pune manufacturer of metal perforated sheets, expanded metal, CNC laser cutting, turret punching, welded and knitted wire mesh and perforated cable trays, part of the Jai Shree Group (wire mesh since 1970, perforation since 1980).",
  founded: { group: 1970, perforation: 1980, pune: 1997 },
  certification: "ISO 9001:2015",
  address: {
    street: "Gat No. 94, Sonawane Vasti, Jyotiba Nagar",
    locality: "Talawade",
    city: "Pune",
    region: "Maharashtra",
    regionCode: "MH",
    postalCode: "411062",
    country: "IN",
    full: "Gat No. 94, Sonawane Vasti, Jyotiba Nagar, Talawade, Pune 411062, Maharashtra, India",
  },
  geo: { lat: 18.686095, lng: 73.78897 },
  phones: [
    { label: "Sales", display: "+91 93706 06017", tel: "+919370606017" },
    { label: "Enquiries", display: "+91 93202 04156", tel: "+919320204156" },
    { label: "Office", display: "+91 93733 24492", tel: "+919373324492" },
  ],
  // TODO(client): confirm which number should receive WhatsApp leads.
  whatsapp: "919370606017",
  email: "shreeperforator@gmail.com",
  googleReviewUrl: "https://g.page/r/CVQqrC-qtzriEBM/review",
  mapsUrl: "https://www.google.com/maps/search/?api=1&query=18.686095,73.78897",
  // TODO(client): working hours are not published anywhere; confirm before enabling in schema.
  hours: null as null | string,
  social: {
    linkedin: "https://www.linkedin.com/company/jai-shree-group/",
    facebook: "https://www.facebook.com/jaishreegroup/",
    instagram: "https://www.instagram.com/jaishreegroup/",
  },
  sisterSites: [
    { name: "Jai Shree Group", url: "https://www.jaishreegroup.com" },
    { name: "Jai Shree Industries, Mumbai", url: "https://jaishreeind.com" },
    { name: "Jai Shree Metal Perforators", url: "https://www.metalperforatedsheets.com" },
  ],
};

/** Hard limits published on the existing sites. */
export const limits = {
  maxPerforationThicknessMm: 12,
  maxLaserThicknessMm: 14,
  maxExpandedThicknessMm: 6,
  maxSheetMm: { w: 2200, l: 4000 },
  minHoleRule: "Minimum hole diameter equals sheet thickness",
};

export const timeline = [
  { year: "1970", text: "Mr. Tejaram Jangid starts the wire mesh business in Delhi." },
  { year: "1980", text: "The family moves into perforated sheets and expanded metal." },
  { year: "Mumbai", text: "Mr. Inder Jangid and Mr. Shyam Jangid set up the Bhayander plant." },
  { year: "1997", text: "Mr. Raichand Jangid opens the Talawade, Pune unit." },
  { year: "2006", text: "A larger plant with new perforation, expanded metal and wire mesh lines." },
  { year: "2009", text: "A separate Talawade plant for crimped mesh and vibrating screens." },
  { year: "2013", text: "Move to CNC perforation, with multiple CNC machines." },
  { year: "2015", text: "Welded mesh plant and fibre laser cutting added." },
];

export const waLink = (text = "Hello Shree Perforators, I need a quote. My requirement: ") =>
  `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(text)}`;

export const primaryPhone = company.phones[0];
