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
  /** Prices shown on the page; braids pull the full braid menu instead */
  prices?: [string, string][];
  bookLabel: string;
  whatsappText: string;
};

export const servicesContent: ServiceContent[] = [
  {
    slug: "braiding",
    name: "Braiding",
    headline: "Transform your look with expert braiding",
    lead: "Braiding is what Angel does most: knotless, boho, stitch, Fulani, Senegalese twist and box braids, built for comfort and to last.",
    personalTitle: "A more personal way to embrace your style",
    paragraphs: [
      "Every braid is a canvas where creativity meets precision. I focus on crafting styles that highlight your unique beauty while providing comfort and longevity. The art of braiding is not just about hair; it’s about expressing personality and confidence.",
      "This service is designed for those who appreciate both tradition and innovation in their hairstyles. Whether you want a classic design or a contemporary twist, I tailor each braid to suit your lifestyle and preferences.",
    ],
    idealFor: [
      "Clients seeking intricate and lasting braid styles",
      "Those wanting protective hairstyles",
      "Individuals preparing for special occasions",
      "Anyone eager to refresh their everyday look",
    ],
    steps: [
      ["Consultation", "To understand your hair type and style goals."],
      ["Braiding session", "Personalized braiding with care and attention."],
      ["Aftercare", "Guidance to maintain your style."],
    ],
    clips: [
      { id: "5EWKW492NJGF5CWYCWHQ7N4NM8", label: "Boho braids by Angel", position: "center 30%" },
      { id: "3HK2GZ72M6V56HD8FPQCNZTTJ9", label: "Stitch braids by Angel", position: "center 35%" },
      { id: "2VHSSP6WEP09XFTKYNSEM75194", label: "A finished braided look", position: "center 20%" },
    ],
    bookLabel: "Book your braids",
    whatsappText: "Hi Angel, I'd like to book braids.",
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
    clips: [{ id: "2VHSSP6WEP09XFTKYNSEM75194", label: "Makeup by Angel", position: "center 20%" }],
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
    slug: "hair-relaxer-arlington",
    name: "Hair Relaxer",
    headline: "A personalized relaxer for smoother, more manageable hair",
    lead: "Customized texture control, healthy-looking shine, and a finish styled to suit your everyday routine.",
    personalTitle: "A more personal way to enjoy smoother hair",
    paragraphs: [
      "I begin with a consultation to understand your texture, styling habits, and desired level of smoothness. Your hair and scalp are considered before I select an approach that supports a comfortable, polished appointment. The service is performed with careful sectioning and attention to timing for an even, refined result.",
      "After processing, I cleanse and condition the hair before styling it to reveal the finished texture. I can also share practical guidance for maintaining softness, manageability, and a healthy-looking appearance between visits.",
    ],
    idealFor: [
      "Clients seeking smoother, more manageable hair",
      "Guests maintaining an established relaxer routine",
      "Anyone wanting a polished foundation for styling",
      "Clients who value personalized hair care guidance",
    ],
    steps: [
      ["Consultation", "We discuss your hair history, goals, and preferred finish."],
      ["Relaxer service", "I apply and process the relaxer with careful attention to your hair and scalp."],
      ["Finish and care", "I cleanse, condition, style, and explain simple maintenance."],
    ],
    clips: [{ id: "2V2GWY576D5G7EK2FV7XBG43MD", label: "Angel's studio", position: "15% 40%" }],
    prices: [["Relaxer appointment", "$70"]],
    bookLabel: "Book your relaxer",
    whatsappText: "Hi Angel, I'd like to book a hair relaxer.",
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
      { id: "3VNQH3ZRSDAGTS405BFCQN39NT", label: "Angel giving a facial", position: "62% 30%", zoom: 1.2 },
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

export const getService = (slug: string) => servicesContent.find((s) => s.slug === slug);
