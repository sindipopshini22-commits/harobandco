// Photos hotlink Harob's own image CDN (crm-cdn.ams3.cdn.digitaloceanspaces.com). For production, download them into /public and point `img` there.
// All content below comes from https://harobandco.com/ (fetched 6 Dec 2026),
// except the blocks marked EDITORIAL (written to match the film) and SLOT (fill in yourself).

export const company = {
  name: "Harob & Co.",
  tagline: "Find Your Place in Something Greater",
  intro:
    "Harob & Co. is a leading real estate company in Albania that helps international investors discover high quality property opportunities in Tirana, Saranda, Vlorë, Durrës and the Albanian Riviera.",
  focus:
    "We specialise in property investment in Albania, off-plan developments, luxury apartments, and exclusive off-market deals that deliver strong long-term returns.",
  address: "Garden Building, Rruga e Kavajës, Tirana, Albania", // per live site footer
  phone: "+355 69 860 5873",
  phoneRaw: "355698605873",
  email: "", // SLOT: the live site obfuscates it (Cloudflare). Paste it here.
  bookingUrl: "https://cal.com/harob-co.-support-wm9ctc/video-call-meeting",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Garden+Building,+Rruga+e+Kavajës,+Tirana,+Albania",
  socials: [
    { label: "Instagram", href: "https://www.instagram.com/harobandco/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/company/harobandco/" },
    { label: "TikTok", href: "https://www.tiktok.com/@harobandco" },
    { label: "Facebook", href: "https://www.facebook.com/share/1FfBkAmCVH/" },
  ],
  nav: [
    { label: "Residences", href: "#residences" },
    { label: "Market", href: "#market" },
    { label: "Team", href: "#team" },
    { label: "Viewing", href: "#viewing" },
  ],
};

// Latest listings, straight from the live homepage. `img` is a slot for a real photo URL.
export const properties = [
  {
    id: 550, tag: "For sale", title: "1+1 Apartment at Kaimi Residence", place: "Ali Demi, Tirana",
    price: "€120,000", area: "61 m²", layout: "1+1", agent: "Klint Ndreu",
    href: "https://harobandco.com/property/550/apartment-1-1-for-sale-at-kaimi-residence-prohc40.html", img: "https://crm-cdn.ams3.cdn.digitaloceanspaces.com/harob/storage/harob/2026/September/week3/1024x768/451_WhatsApp_Image_2026-09-11_at_14.27.32_1.jpg",
  },
  {
    id: 549, tag: "For sale", title: "2+1 Apartment with storage, ASL 2 Complex", place: "Xhamlliku, Tirana",
    price: "€218,900", area: "109 m²", layout: "2+1+2 + storage", agent: "Klint Ndreu",
    href: "https://harobandco.com/property/549/apartment-2-1-2-storage-for-sale-at-asl-2-complex-prohc39.html", img: "https://crm-cdn.ams3.cdn.digitaloceanspaces.com/harob/storage/harob/2026/September/week3/1024x768/444_WhatsApp_Image_2026-09-15_at_16.16.59.jpg",
  },
  {
    id: 544, tag: "For sale", title: "Four villas in Gjiri i Lalzit", place: "Gjiri i Lalzit, Durrës",
    price: "€200,000", area: "", layout: "Villas", agent: "Klint Ndreu",
    href: "https://harobandco.com/property/544/four-villas-for-sale-in-gjiri-i-lalzit-prohc35.html", img: "https://crm-cdn.ams3.cdn.digitaloceanspaces.com/harob/storage/harob/2026/September/week2/1024x768/402_WhatsApp_Image_2026-09-11_at_14.39.36.jpg",
  },
  {
    id: 534, tag: "Investment", title: "Modern 10-villa tourist complex near Lake Ohrid", place: "Pogradec",
    price: "€1,200,000", area: "1,000 m²", layout: "10 villas", agent: "Jack Harob",
    href: "https://harobandco.com/property/534/modern-10-villa-tourist-complex-for-sale-near-lake-ohrid-pogradec-prohc26.html", img: "https://crm-cdn.ams3.cdn.digitaloceanspaces.com/harob/storage/harob/2026/August/week4/1024x768/287_WhatsApp_Image_2026-08-26_at_16.27.46_1.jpg",
  },
  {
    id: 525, tag: "Coastal", title: "Modern 1+1 at Tale Coastal Residence", place: "Tale, Lezhë",
    price: "from €114,000", area: "73–77 m²", layout: "1+1", agent: "Julia Beqiraj",
    href: "https://harobandco.com/property/525/modern-1-1-apartment-in-tale-coastal-residence-prohc23.html", img: "https://crm-cdn.ams3.cdn.digitaloceanspaces.com/harob/storage/harob/2026/July/week5/1024x768/260_WhatsApp_Image_2026-07-31_at_15.46.03_1.jpg",
  },
];

// Cities listed on the live site's search form and "most popular places".
export const places = [
  { city: "Tirana", role: "The capital", note: "Our home office, with apartments in Ali Demi, Xhamlliku and beyond.", q: "Tirana" },
  { city: "Durrës", role: "Port & bay", note: "Villas at Gjiri i Lalzit and apartments in Mali i Robit.", q: "Durres" },
  { city: "Vlorë", role: "Riviera gateway", note: "Where the Adriatic meets the Ionian.", q: "Vlore" },
  { city: "Saranda", role: "Riviera", note: "Sea-facing investment stock.", q: "Sarande" },
  { city: "Ksamil", role: "Riviera", note: "Island views, strong holiday demand.", q: "Ksamil" },
  { city: "Dhërmi", role: "Riviera", note: "Brand-new apartments in prime coastal positions.", q: "Dhermi" },
];

export const pillars = [
  { title: "Off-plan developments", body: "Early access to new projects, before they reach the open market." },
  { title: "Luxury apartments", body: "Carefully selected residences across Tirana and the coast." },
  { title: "Off-market deals", body: "Exclusive opportunities sourced directly from owners and developers." },
  { title: "Built for investors", body: "Guidance for international buyers seeking long-term returns." },
];

// SLOT: add real, sourced figures (e.g. €/m² in Tirana, annual growth). Section renders only if filled.
export const marketStats = [
  // { value: "€0,000", label: "Average €/m², central Tirana", source: "Source, year" },
];

export const team = [
  { name: "Jack Harob", role: "Broker", img: "https://crm-cdn.ams3.cdn.digitaloceanspaces.com/harob/storage/harob/2026/February/week1/489_0aea49c798396cddbc780e3b900942b2.webp", href: "https://harobandco.com/agent/5-jack-harob.html" },
  { name: "Ahmad Harob", role: "Agent", base: "Dubai, UAE", img: "https://crm-cdn.ams3.cdn.digitaloceanspaces.com/harob/storage/harob/2026/February/week2/494_c48846f0b97acef2de89cbb02f1fc1a6.webp", href: "https://harobandco.com/agent/7-ahmad-harob.html" },
  { name: "Julia Beqiraj", role: "Agent", img: "https://crm-cdn.ams3.cdn.digitaloceanspaces.com/harob/storage/harob/2026/June/week3/512_ae46c1c84fe805f0f55e0e33b3cc99fd.webp", href: "https://harobandco.com/agent/6-julia-beqiraj.html" },
  { name: "Klint Ndreu", role: "Assistant Agent", img: "https://crm-cdn.ams3.cdn.digitaloceanspaces.com/harob/storage/harob/2026/August/week4/533_0974ea79747cfe74a8c6e01d7395d321.webp", href: "https://harobandco.com/agent/9-klint-ndreu.html" },
  { name: "Dr. Ágnes Nagy-Samu", role: "International Business Associate", base: "Budapest, Hungary", img: "https://crm-cdn.ams3.cdn.digitaloceanspaces.com/harob/storage/harob/2026/October/week4/556_d1032346928de0e9714117266e781510.webp", href: "https://harobandco.com/agent/10-dr-agnes-nagy-samu.html" },
];

export const cityOptions = ["Tirana", "Durrës", "Vlorë", "Lezhë", "Pogradec", "Saranda", "Ksamil", "Dhërmi"];
