// Content taken from angelb-beautystudio.com (captured 2026-12-01).
// Braiding content and pricing live in ./braids.ts.

import { braidPrice, braidServices, getBraid } from "./braids";

export const SITE = "https://angelb-beautystudio.com";
export const PHONE_DISPLAY = "(682) 256-5664";
export const PHONE_TEL = "tel:+16822565664";
export const WHATSAPP = "https://wa.me/16822565664";
export const WHATSAPP_BRAIDS = `${WHATSAPP}?text=${encodeURIComponent("Hi Angel, I'd like to book braids.")}`;
export const EMAIL = "angelfolly5050@yahoo.com";
// Web3Forms access key for the booking form. Public by design (safe in client code).
// Submissions go to the email that owns this key; for testing that is the team inbox.
export const WEB3FORMS_KEY = "12649586-088b-4e0a-a94b-07bec4495c70";
export const INSTAGRAM = "https://instagram.com/angelb_beautystudio";
export const TIKTOK = "https://www.tiktok.com/@angelb_beautystudio0";

// Angel's braid video (from her TikTok), used everywhere braids are shown:
// the homepage braid arch, the services carousel and the Braiding page hero
export const braidVideo = { id: "braids-tiktok", label: "Knotless braids by Angel", position: "center 40%" };

// The three braid clips that rotate in the homepage braids section
export const braidClips = [
  { id: "3HK2GZ72M6V56HD8FPQCNZTTJ9", label: "Stitch braids", position: "center 35%" },
  { id: "5EWKW492NJGF5CWYCWHQ7N4NM8", label: "Boho braids", position: "center 30%" },
  { id: "makeup-tiktok", label: "The finished look", position: "center 30%" },
];

export const services: {
  name: string;
  line: string;
  /** Angel's clip, or a photo when there is no clip */
  video?: string;
  image?: string;
  position: string;
  zoom?: number;
  href: string;
}[] = [
  {
    name: "Braiding",
    line: "Knotless, miracle knotless, boho, stitch, box, Bora and more: 22 styles in all.",
    video: "braids-tiktok",
    position: "center 30%",
    href: "/services/braiding",
  },
  {
    name: "Men's braiding",
    line: "Cornrows, stitch braids and freestyle designs for men.",
    video: "mens-braids-tiktok",
    position: "center",
    zoom: 1.15,
    href: "/services/mens-braiding",
  },
  {
    name: "Makeup",
    line: "Subtle or bold, for brides, events, photoshoots and everyday polish.",
    video: "makeup-tiktok",
    position: "center 30%",
    href: "/services/makeup-artistry",
  },
  {
    name: "3D lashes",
    line: "Volume and depth that feel light and still look like your lashes.",
    video: "05V51YBFSAB22HWW5P2CGN8VNS",
    position: "center",
    href: "/services/3d-lash-design",
  },
  {
    name: "Transformations",
    line: "Wig installs and a fresh look, subtle or bold, planned with you.",
    video: "3VJEVEXFEY8TKE896E7A3AHZ17",
    position: "center 25%",
    href: "/services/beauty-transformations",
  },
  {
    name: "Facials",
    line: "A custom facial to cleanse, hydrate, and refresh your skin.",
    video: "facial-tiktok",
    position: "center 40%",
    href: "/services/arlington-facial-treatment",
  },
  {
    name: "Hair treatments",
    line: "Relaxers, perms and color, tailored to your hair.",
    video: "hair-tiktok",
    position: "center 40%",
    href: "/services/hair-treatments",
  },
  {
    name: "Waxing",
    line: "Full body, legs, arms, underarms, back and face.",
    image: "/media/waxing.jpg",
    position: "40% center",
    href: "/services/waxing",
  },
];

export const prices: { group: string; items: [string, string][] }[] = [
  {
    group: "Braids",
    // A selection from the braid menu; the full list is on /pricing and /services/braiding
    items: [
      "large-knotless-braid",
      "medium-miracle-knotless",
      "medium-size-knotless-braid",
      "stich-braid",
      "box-braid",
      "medium-bohemian-knotless",
    ].map((slug) => {
      const b = getBraid(slug)!;
      return [b.name, braidPrice(b)] as [string, string];
    }),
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
    group: "Skincare",
    items: [
      ["Facial", "$60"],
      ["Hydration", "$65"],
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
  ...braidServices.map((b) => b.name),
  "Men's braids",
  "Makeup",
  "3D lashes",
  "Beauty transformation",
  "Hair relaxer",
  "Hair perm",
  "Hair color",
  "Silk press or press and curl",
  "Wig installation or extensions",
  "Facial or skincare",
  "Waxing",
  "Nails",
  "Not sure yet",
];

// One page per service (to be built). Paths match the slugs on her current site.
export const servicePages: { name: string; href: string }[] = [
  { name: "Braiding", href: "/services/braiding" },
  { name: "Men's Braiding", href: "/services/mens-braiding" },
  { name: "Makeup Artistry", href: "/services/makeup-artistry" },
  { name: "3D Lash Design", href: "/services/3d-lash-design" },
  { name: "Beauty Transformations", href: "/services/beauty-transformations" },
  { name: "Hair Treatments", href: "/services/hair-treatments" },
  { name: "Facial", href: "/services/arlington-facial-treatment" },
  { name: "Waxing", href: "/services/waxing" },
];

// Full menu for the pricing page, from her current pricing page.
// Relaxer comes from her relaxer service page; it is not on the old price list.
// Braids are not here: see braidServices in ./braids.ts.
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
