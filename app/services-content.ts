// Service page content, taken from the matching pages on angelb-beautystudio.com.
// Slugs match her current site so existing links keep working.

export type ServiceContent = {
  slug: string;
  name: string;
  headline: string;
  lead: string;
  personalTitle: string;
  paragraphs: string[];
  idealFor: string[];
  steps: [string, string][];
  /** Clips from her media, first one is the hero */
  clips: { id: string; label: string; position: string; zoom?: number }[];
  /** A photo for the hero instead of a clip (braiding uses the braid menu photos) */
  heroImage?: string;
  /** Where to aim the crop of the hero photo */
  heroPosition?: string;
  /** Credit line for a licensed hero photo */
  heroCredit?: { text: string; href: string };
  /** Separate treatments on one page, each with its own description, price and booking */
  sections?: { name: string; description: string; price?: string; points: string[]; whatsappText: string }[];
  /** Areas or options offered, listed when there are no prices yet */
  areas?: string[];
  /** Prices shown on the page; braiding shows the full braid menu from ./braids instead */
  prices?: [string, string][];
  bookLabel: string;
  whatsappText: string;
};

export const servicesContent: ServiceContent[] = [
  {
    // Braiding content and prices come only from ./braids (see that file)
    slug: "braiding",
    name: "Braiding",
    headline: "22 braiding styles, each with its price, time and deposit",
    lead: "Knotless, miracle knotless, boho, stitch, box, Bora, highland twist and more.",
    personalTitle: "",
    paragraphs: [],
    idealFor: [],
    steps: [],
    clips: [{ id: "braids-tiktok", label: "Knotless braids by Angel", position: "center 40%" }],
    bookLabel: "Book your braids",
    whatsappText: "Hi Angel, I'd like to book braids.",
  },
  {
    // New service: no page on her old site, so this text needs Angel's review; prices to come
    slug: "mens-braiding",
    name: "Men's Braiding",
    headline: "Clean, sharp braids for men",
    lead: "Cornrows, stitch braids, box braids and freestyle designs, neat and built to last.",
    personalTitle: "A more personal way to wear your braids",
    paragraphs: [
      "We start by talking through the style you want, your hair length, and how long you want it to last. I map out clean parts and patterns that suit your head shape, whether you want simple straight-backs or a detailed freestyle design.",
      "Every braid is done with care for your scalp and edges, so your style stays neat and comfortable. You leave with simple tips to keep it fresh between appointments.",
    ],
    idealFor: [
      "Men wanting neat, low-maintenance protective styles",
      "Clean straight-back cornrows or stitch braids",
      "Custom freestyle patterns and designs",
      "Fresh braids for events, photos or everyday wear",
    ],
    steps: [
      ["Consultation", "We go over the style, parts and pattern you want."],
      ["Braiding session", "Clean parting and neat braids, done with care."],
      ["Aftercare", "Simple tips to keep your braids fresh."],
    ],
    clips: [{ id: "mens-braids-tiktok", label: "Men's braids by Angel", position: "center", zoom: 1.6 }],
    bookLabel: "Book your braids",
    whatsappText: "Hi Angel, I'd like to book men's braids.",
  },
  {
    slug: "makeup-artistry",
    name: "Makeup Artistry",
    headline: "Enhance your natural beauty with professional makeup",
    lead: "Subtle elegance or a bold statement, for brides, events, photoshoots and everyday confidence.",
    personalTitle: "A more personal way to celebrate your features",
    paragraphs: [
      "Makeup is an art that enhances the best version of you. I apply techniques that complement your skin, features, and personality, ensuring a refined and natural finish. My approach is attentive and tailored to your occasion and comfort.",
      "This service suits those who want subtle elegance or a bold statement for events, photoshoots, or everyday confidence. Every face deserves a look that feels authentic and empowering.",
    ],
    idealFor: [
      "Brides and bridal parties",
      "Special event attendees",
      "Clients seeking day-to-day polished looks",
      "Anyone exploring new makeup styles",
    ],
    steps: [
      ["Your vision", "We discuss your vision and preferences."],
      ["Application", "Customized makeup application with professional products."],
      ["Lasting look", "Tips for maintaining your look throughout the day."],
    ],
    clips: [{ id: "makeup-tiktok", label: "Makeup by Angel", position: "center 30%" }],
    bookLabel: "Book your makeup",
    whatsappText: "Hi Angel, I'd like to book makeup.",
  },
  {
    slug: "3d-lash-design",
    name: "3D Lash Design",
    headline: "Define your eyes with expert 3D lash design",
    lead: "Depth and volume that feel light and still look like your lashes.",
    personalTitle: "A more personal way to frame your gaze",
    paragraphs: [
      "3D lash design is a delicate craft that adds depth and volume without sacrificing natural beauty. I focus on enhancing your eyes with carefully selected lashes that feel light and look seamless.",
      "This service is perfect for anyone wanting fuller, textured lashes for daily wear or special moments. It’s about subtle amplification that respects your natural features.",
    ],
    idealFor: [
      "Clients seeking volume and dimension",
      "Those wanting long-lasting lash enhancements",
      "People preparing for events or photos",
      "Anyone wanting to simplify daily makeup routines",
    ],
    steps: [
      ["Consultation", "A personal consultation to assess your natural lashes."],
      ["Application", "3D lashes applied with precision."],
      ["Lash care", "Guidance on lash care and maintenance."],
    ],
    clips: [{ id: "05V51YBFSAB22HWW5P2CGN8VNS", label: "3D lashes by Angel", position: "center" }],
    bookLabel: "Book your lashes",
    whatsappText: "Hi Angel, I'd like to book 3D lashes.",
  },
  {
    slug: "beauty-transformations",
    name: "Beauty Transformations",
    headline: "Reveal your best self with a customized transformation",
    lead: "Subtle shifts or bold changes, planned with you and finished with care.",
    personalTitle: "A more personal way to redefine your look",
    paragraphs: [
      "Each transformation is a thoughtful blend of creativity and technique, designed to elevate your confidence. I work closely with you to understand your vision and craft a look that feels both fresh and authentic.",
      "This service is ideal for those ready to explore new styles, whether subtle shifts or bold changes. It’s about enhancing your natural beauty with intention and care.",
    ],
    idealFor: [
      "Clients seeking a fresh start",
      "Those exploring new personal styles",
      "Individuals preparing for milestones or changes",
      "Anyone wanting expert guidance in beauty evolution",
    ],
    steps: [
      ["Consultation", "An in-depth consultation to explore your goals."],
      ["Styling", "Customized styling and application."],
      ["Support", "Tips for maintaining your new look."],
    ],
    clips: [{ id: "3VJEVEXFEY8TKE896E7A3AHZ17", label: "A transformation by Angel", position: "center 25%" }],
    bookLabel: "Book your transformation",
    whatsappText: "Hi Angel, I'd like to book a beauty transformation.",
  },
  {
    // Was "Hair Relaxer" at /services/hair-relaxer-arlington (redirected in next.config.ts).
    // Relaxer text and price are hers; the perm and color sections are new and need Angel's review.
    slug: "hair-treatments",
    name: "Hair Treatments",
    headline: "Relaxers, perms and color, tailored to your hair",
    lead: "Each treatment starts with a consultation on your hair history and the finish you want.",
    personalTitle: "A more personal way to care for your hair",
    paragraphs: [
      "I begin with a consultation to understand your hair history, texture, and the result you want. Your hair and scalp are considered before I select an approach, and every treatment is performed with careful sectioning and attention to timing for an even, refined result.",
      "Afterwards I cleanse, condition, and style your hair, and share practical guidance for keeping it soft, manageable, and healthy-looking between visits.",
    ],
    idealFor: [
      "Clients seeking smoother, more manageable hair",
      "Anyone wanting added curl, wave or body",
      "Clients ready for a new color or a refreshed shade",
      "Guests maintaining an established treatment routine",
    ],
    steps: [
      ["Consultation", "We discuss your hair history, goals, and preferred finish."],
      ["Treatment", "Your relaxer, perm or color, applied and processed with care for your hair and scalp."],
      ["Finish and care", "I cleanse, condition, style, and explain simple maintenance."],
    ],
    clips: [{ id: "hair-tiktok", label: "A hair relaxer at AngelB Beauty Studio", position: "center 40%" }],
    sections: [
      {
        name: "Hair relaxer",
        price: "$70",
        description:
          "A personalized relaxer for smoother, more manageable hair: customized texture control, healthy-looking shine, and a finish styled to suit your everyday routine.",
        points: [
          "Consultation on your hair history, goals, and preferred finish",
          "Careful application and processing, with attention to your hair and scalp",
          "Cleanse, condition, style, and simple maintenance tips",
        ],
        whatsappText: "Hi Angel, I'd like to book a hair relaxer.",
      },
      {
        name: "Hair perm",
        description:
          "Lasting curl, wave or body, set to the size and shape you want and suited to your hair's texture and condition.",
        points: [
          "Consultation on the curl or wave you want",
          "Perm solution applied and timed for your hair",
          "Neutralized, conditioned, and styled, with care tips",
        ],
        whatsappText: "Hi Angel, I'd like to book a hair perm.",
      },
      {
        name: "Hair color",
        description:
          "From a fresh all-over shade to a root touch-up or a bold new look, with color chosen together to suit you.",
        points: [
          "Consultation on your shade and goals",
          "Color applied and processed with care for your hair and scalp",
          "Rinsed, conditioned, and styled, with tips to keep your color fresh",
        ],
        whatsappText: "Hi Angel, I'd like to book hair color.",
      },
    ],
    bookLabel: "Book a hair treatment",
    whatsappText: "Hi Angel, I'd like to book a hair treatment.",
  },
  {
    slug: "arlington-facial-treatment",
    name: "Facial",
    headline: "A personalized facial for your skin and your goals",
    lead: "A calming facial tailored to your skin’s needs, goals, and everyday routine.",
    personalTitle: "A more personal way to care for your skin",
    paragraphs: [
      "I begin by considering your skin’s current condition, concerns, and comfort level before shaping the treatment. Cleansing, exfoliation, masque work, and finishing care are selected with intention rather than following a one-size-fits-all routine.",
      "This treatment gives you dedicated time to pause while your skin receives professional care. You will leave with a fresh feeling and simple insight to help support your routine between appointments.",
    ],
    idealFor: [
      "Dull or tired-looking skin",
      "Dry, dehydrated, or uneven-feeling skin",
      "Anyone wanting regular skin maintenance",
      "First-time facial clients",
    ],
    steps: [
      ["Skin consultation", "We discuss your concerns, goals, and current routine."],
      ["Customized treatment", "I perform the facial steps selected for your skin."],
      ["Finishing care", "Suitable finishing products and aftercare guidance."],
    ],
    clips: [
      { id: "facial-tiktok", label: "A facial at AngelB Beauty Studio", position: "center 40%" },
    ],
    prices: [
      ["Facials", "$60"],
      ["Skincare treatments", "$75"],
      ["Hydration", "$65"],
      ["Glow treatments", "$85"],
    ],
    bookLabel: "Book your facial",
    whatsappText: "Hi Angel, I'd like to book a facial.",
  },
];

// Waxing has no page on her current site: this text is new and needs Angel's review, and prices are to come.
servicesContent.push({
  slug: "waxing",
  name: "Waxing",
  headline: "Smooth, clean waxing from brows to full body",
  lead: "Full body, legs, arms, underarms, back and face, done with care for your comfort.",
  personalTitle: "A more personal way to feel smooth",
  paragraphs: [
    "I start by talking through the areas you want waxed and any sensitivity, so the appointment suits your skin and your comfort. Each area is cleansed and prepped first, and I work in small sections for a clean, even result.",
    "Afterwards I soothe the skin and share simple aftercare tips to help keep it calm and smooth between visits.",
  ],
  idealFor: [
    "Anyone wanting smooth skin that lasts longer than shaving",
    "Clients preparing for events, vacations or photos",
    "Regular clients keeping up a waxing routine",
    "First-time waxing clients",
  ],
  steps: [
    ["Consultation", "We go over the areas you want waxed and any skin sensitivity."],
    ["Waxing", "Each area is prepped and waxed in small sections for a clean finish."],
    ["Aftercare", "Soothing care for your skin and tips to keep it smooth."],
  ],
  clips: [],
  heroImage: "/media/waxing.jpg",
  heroPosition: "40% center",
  // Licensed CC BY 2.0: the photographer must be credited wherever it is shown
  heroCredit: {
    text: "Photo: Shixart1985, CC BY 2.0",
    href: "https://commons.wikimedia.org/w/index.php?curid=194784492",
  },
  areas: [
    "Full body",
    "Full legs",
    "Half legs",
    "Full arms",
    "Half arms",
    "Underarms",
    "Back",
    "Eyebrows",
    "Upper lip",
    "Chin",
  ],
  bookLabel: "Book your waxing",
  whatsappText: "Hi Angel, I'd like to book waxing.",
});

export const getService = (slug: string) => servicesContent.find((s) => s.slug === slug);
