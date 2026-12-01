// Content taken from angelb-beautystudio.com (captured 2026-12-01).

export const SITE = "https://angelb-beautystudio.com";
export const PHONE_DISPLAY = "(682) 256-5664";
export const PHONE_TEL = "tel:+16822565664";
export const WHATSAPP = "https://wa.me/16822565664";
export const WHATSAPP_BRAIDS = `${WHATSAPP}?text=${encodeURIComponent("Hi Angel, I'd like to book braids.")}`;
export const EMAIL = "angelfolly5050@yahoo.com";
export const INSTAGRAM = "https://instagram.com/angelb_beautystudio";
export const TIKTOK = "https://www.tiktok.com/@angelb_beautystudio0";

export const services = [
  {
    name: "Braiding",
    line: "Box, knotless, stitch, Senegalese, boho and Fulani. Protective styles built for comfort and to last.",
    video: "5EWKW492NJGF5CWYCWHQ7N4NM8",
    position: "center 30%",
    href: `${SITE}/services/braiding`,
  },
  {
    name: "Makeup",
    line: "Subtle or bold, for brides, events, photoshoots and everyday polish.",
    video: "2VHSSP6WEP09XFTKYNSEM75194",
    position: "center 20%",
    href: `${SITE}/services/makeup-artistry`,
  },
  {
    name: "3D lashes",
    line: "Volume and depth that feel light and still look like your lashes.",
    video: "05V51YBFSAB22HWW5P2CGN8VNS",
    position: "center",
    href: `${SITE}/services/3d-lash-design`,
  },
  {
    name: "Transformations",
    line: "Wig installs and a fresh look, subtle or bold, planned with you.",
    video: "3VJEVEXFEY8TKE896E7A3AHZ17",
    position: "center 25%",
    href: `${SITE}/services/beauty-transformations`,
  },
  {
    name: "Facials & relaxers",
    line: "A custom facial for your skin, and a smooth, conditioned relaxer finish.",
    video: "3VNQH3ZRSDAGTS405BFCQN39NT",
    position: "62% 30%",
    zoom: 1.2,
    href: `${SITE}/services/arlington-facial-treatment`,
  },
];

export const prices: { group: string; items: [string, string][] }[] = [
  {
    group: "Braids",
    items: [
      ["Stitch braids", "$100+"],
      ["Box braids", "$120+"],
      ["Fulani braids", "$120+"],
      ["Senegalese twist", "$120+"],
      ["Knotless braids", "$140+"],
      ["Boho braids", "$150+"],
    ],
  },
  {
    group: "Hair",
    items: [
      ["Hair treatments", "$60"],
      ["Silk press", "$70"],
      ["Relaxer", "$70"],
      ["Press and curl", "$85"],
      ["Extensions", "$120+"],
      ["Wig installation", "$150+"],
    ],
  },
  {
    group: "Skin and nails",
    items: [
      ["Manicure", "$35"],
      ["Gel nails", "$45"],
      ["Acrylics", "$50"],
      ["Facial", "$60"],
      ["Skincare treatment", "$75"],
      ["Glow treatment", "$85"],
    ],
  },
];

export const hours: [string, string][] = [
  ["Monday", "2:00 – 11:00 pm"],
  ["Tuesday", "1:00 – 11:00 pm"],
  ["Wednesday – Friday", "12:30 – 11:00 pm"],
  ["Saturday", "5:00 am – 11:30 pm"],
  ["Sunday", "5:00 am – 11:00 pm"],
];

export const bookable = [
  "Knotless braids",
  "Boho braids",
  "Stitch braids",
  "Fulani braids",
  "Senegalese twist",
  "Box braids",
  "Makeup",
  "3D lashes",
  "Beauty transformation",
  "Hair relaxer",
  "Silk press or press and curl",
  "Wig installation or extensions",
  "Facial or skincare",
  "Nails",
  "Not sure yet",
];

// One page per service (to be built). Paths match the slugs on her current site.
export const servicePages: { name: string; href: string }[] = [
  { name: "Braiding", href: "/services/braiding" },
  { name: "Makeup Artistry", href: "/services/makeup-artistry" },
  { name: "3D Lash Design", href: "/services/3d-lash-design" },
  { name: "Beauty Transformations", href: "/services/beauty-transformations" },
  { name: "Hair relaxer", href: "/services/hair-relaxer-arlington" },
  { name: "Facial", href: "/services/arlington-facial-treatment" },
];

// Braids lead the site: Angel does most of her business with them.
export const braidStyles: { name: string; from: string; tiers?: [string, string][] }[] = [
  { name: "Knotless braids", from: "$140" },
  {
    name: "Boho braids",
    from: "$150",
    tiers: [
      ["Bohemian style", "$150"],
      ["Loose & soft", "$170"],
      ["Trendy", "$190"],
    ],
  },
  {
    name: "Stitch braids",
    from: "$100",
    tiers: [
      ["Clean", "$100"],
      ["Neat", "$120"],
      ["Stylish", "$150"],
    ],
  },
  {
    name: "Fulani braids",
    from: "$120",
    tiers: [
      ["Traditional", "$120"],
      ["Modern", "$140"],
      ["Stylish", "$160"],
    ],
  },
  {
    name: "Senegalese twist",
    from: "$120",
    tiers: [
      ["Classic", "$120"],
      ["Trendy", "$140"],
      ["Protective", "$160"],
    ],
  },
  { name: "Box braids", from: "$120" },
];

export const braidSteps: [string, string][] = [
  ["Consultation", "We talk through your hair type, the style you want and how long you want it to last."],
  ["Braiding session", "Angel braids with care and attention, for a neat, comfortable, long-lasting style."],
  ["Aftercare", "You leave with simple guidance to keep your braids fresh between appointments."],
];

export const braidClips = [
  { id: "3HK2GZ72M6V56HD8FPQCNZTTJ9", label: "Stitch braids", position: "center 35%" },
  { id: "5EWKW492NJGF5CWYCWHQ7N4NM8", label: "Boho braids", position: "center 30%" },
  { id: "2VHSSP6WEP09XFTKYNSEM75194", label: "The finished look", position: "center 20%" },
];

// Full menu for the pricing page, from her current pricing page.
// Relaxer comes from her relaxer service page; it is not on the old price list.
export const braidBasics: [string, string][] = [
  ["Box braids", "$120+"],
  ["Knotless braids", "$140+"],
  ["Stitch braids", "$100+"],
];

export const menu: { id: string; group: string; items: [string, string][] }[] = [
  {
    id: "hair",
    group: "Hair",
    items: [
      ["Silk press", "$70"],
      ["Press & curl", "$85"],
      ["Hair treatments", "$60"],
      ["Relaxer", "$70"],
      ["Extensions", "$120+"],
      ["Wig installations", "$150+"],
    ],
  },
  {
    id: "skincare",
    group: "Skincare",
    items: [
      ["Facials", "$60"],
      ["Skincare treatments", "$75"],
      ["Hydration", "$65"],
      ["Glow treatments", "$85"],
    ],
  },
  {
    id: "nails",
    group: "Nails",
    items: [
      ["Acrylics", "$50"],
      ["Gel nails", "$45"],
      ["Manicures", "$35"],
      ["Pedicures", "$45"],
      ["Nail art", "$25+"],
    ],
  },
  {
    id: "body-care",
    group: "Body care",
    items: [
      ["Nourishing treatments", "$70"],
      ["Exfoliation", "$60"],
      ["Hydration", "$65"],
    ],
  },
];
