// Content taken from angelb-beautystudio.com (captured 2026-12-01).

export const SITE = "https://angelb-beautystudio.com";
export const PHONE_DISPLAY = "(682) 256-5664";
export const PHONE_TEL = "tel:+16822565664";
export const WHATSAPP = "https://wa.me/16822565664";
export const EMAIL = "angelfolly5050@yahoo.com";
export const INSTAGRAM = "https://instagram.com/angelb_beautystudio";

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
  "Braids",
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
