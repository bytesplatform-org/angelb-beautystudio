// Braiding menu, used with permission from a friend's salon listing (Kenny Braids, Arlington).
// This is the only braiding content and pricing on the site.

export type BraidService = {
  slug: string;
  name: string;
  /** Price in USD; `from` means a starting price */
  price: number;
  from: boolean;
  minutes: number;
  deposit: number;
  description: string;
  image?: string;
  note?: string;
  options?: { name: string; price: number; points: string[] }[];
};

export const braidServices: BraidService[] = [
  {
    slug: "extra-small-knotless-braid",
    name: "Extra small Knotless Braid",
    price: 600,
    from: false,
    minutes: 300,
    deposit: 120,
    description:
      "Get flawless and natural-looking hair with our knotless braid service. Achieve a sleek and stylish look without the tension and discomfort of traditional braids.",
    image: "/media/braids/extra-small-knotless-braid.jpg",
  },
  {
    slug: "small-miracle-knotless",
    name: "Small Miracle Knotless",
    price: 200,
    from: true,
    minutes: 180,
    deposit: 20,
    description:
      "Our Miracle Knotless braids are neat, smooth, and long-lasting, blending seamlessly with your natural hair while promoting healthy hair growth. Whether you want a simple, elegant look or a full, glamorous style, this service can be customized to your desired length, size, and fullness.",
    image: "/media/braids/small-miracle-knotless.jpg",
    note: "Pricing: starting from $150 – $200, depending on the fullness and length of your natural hair, as well as your desired style.",
  },
  {
    slug: "medium-size-knotless-braid",
    name: "Medium size Knotless braid",
    price: 180,
    from: false,
    minutes: 240,
    deposit: 20,
    description:
      "Experience the elegance of medium-sized knotless braids, designed for comfort and style. These braids reduce tension on your scalp, promoting hair health while offering a chic, long-lasting look.",
    image: "/media/braids/medium-size-knotless-braid.jpg",
  },
  {
    slug: "small-size-shoulder-length-knotless-braids",
    name: "Small size shoulder length Knotless braids",
    price: 200,
    from: false,
    minutes: 240,
    deposit: 20,
    description:
      "Located in Arlington, our hairdressing service specializes in stunning protective styles that enhance your natural beauty and boost confidence. Choose from a variety of options including box braids, knotless braids, and twists, with the flexibility to bring your own hair or select from quality offerings. Experience professional care in a welcoming environment and book your transformation today!",
    image: "/media/braids/small-size-shoulder-length-knotless-braids.jpg",
  },
  {
    slug: "small-knotless-using-french-curls",
    name: "Small Knotless using French curls",
    price: 300,
    from: false,
    minutes: 240,
    deposit: 60,
    description:
      "A lightweight protective style featuring neat, tension-free knotless braids finished with soft French curls for a natural, elegant look. Perfect for everyday wear or special occasions, this style is versatile, comfortable.",
    image: "/media/braids/small-knotless-using-french-curls.jpg",
  },
  {
    slug: "stich-braid",
    name: "Stich braid",
    price: 180,
    from: false,
    minutes: 240,
    deposit: 20,
    description:
      "Experience the artistry of stitch braids, a stunning protective style that enhances your natural beauty while promoting hair health. Our skilled stylists create seamless, intricate designs tailored to your preferences, ensuring comfort and longevity. Expect a welcoming environment and quality hair options, all while boosting your confidence with every visit.",
    image: "/media/braids/stich-braid.jpg",
  },
  {
    slug: "hybrid-sew-in",
    name: "Hybrid sew in",
    price: 250,
    from: false,
    minutes: 180,
    deposit: 20,
    description:
      "Hybrid Sew-In with Micro Braids Closure A natural-looking protective style that combines a secure sew-in with a lightweight micro braids closure. No glue, minimal tension, versatile styling, and a seamless finish for a flawless look.",
    image: "/media/braids/hybrid-sew-in.jpg",
  },
  {
    slug: "hybrid-sewing-with-bora-braid",
    name: "Hybrid sewing with bora braid",
    price: 250,
    from: false,
    minutes: 180,
    deposit: 20,
    description:
      "Experience the artistry of hybrid sewing with bora braid, merging traditional techniques with modern flair for a flawless finish. This innovative service offers enhanced durability and versatility, allowing you to express your unique style. Enjoy a professional, comfortable atmosphere where your satisfaction is prioritized, ensuring stunning results that turn heads.",
    image: "/media/braids/hybrid-sewing-with-bora-braid.jpg",
  },
  {
    slug: "miracle-knotless-prep-and-foundation-services-small-medium-s-m",
    name: "Miracle Knotless Prep & Foundation Services – Small/Medium (S/M)",
    price: 80,
    from: true,
    minutes: 60,
    deposit: 16,
    description:
      "Get your Miracle Knotless Braids started professionally with clean, crisp, and precise parting! Perfect for DIY clients who want a neat foundation and prefer to complete their hair installation themselves.",
    image: "/media/braids/miracle-knotless-prep-and-foundation-services-small-medium-s-m.jpg",
    options: [
      {
        name: "Pre-Parting Only",
        price: 80,
        points: [
          "Clean, precise small/medium (S/M) sectioning.",
          "Neat and uniform part layout.",
          "Each section secured with a rubber band.",
          "Ready for you to complete your braiding and installation.",
        ],
      },
      {
        name: "Pre-Parting + 2-Inch Braid Start",
        price: 120,
        points: [
          "Clean, precise S/M sectioning and part layout.",
          "Each section secured and started with approximately 2 inches of braiding.",
          "Perfect for clients who want a head start before finishing their installation.",
        ],
      },
      {
        name: "Pre-Parting + Completed Individual Braids",
        price: 150,
        points: [
          "Clean, precise S/M sectioning and part layout.",
          "Each individual foundation braid fully completed.",
          "Ready for you to install your own hair extensions.",
        ],
      },
    ],
    note: "These services are for small/medium (S/M) part sizes. Hair extension installation is not included. Clients are responsible for completing their own extension installation.",
  },
  {
    slug: "medium-bohemian-knotless",
    name: "Medium bohemian knotless",
    price: 200,
    from: false,
    minutes: 240,
    deposit: 20,
    description:
      "Experience the artistry of medium bohemian knotless braids, offering a stunning, lightweight protective style that seamlessly blends elegance with comfort. Enjoy a tension-free look that beautifully frames your face while lasting for weeks. Personalize your style with your own hair or premium extensions, all in a clean, welcoming environment.",
    image: "/media/braids/medium-bohemian-knotless.jpg",
  },
  {
    slug: "shoulder-length-small-bohemian-knotless",
    name: "Shoulder length small bohemian knotless",
    price: 250,
    from: false,
    minutes: 240,
    deposit: 20,
    description:
      "Experience the beauty of shoulder-length small bohemian knotless braids, designed for effortless comfort and style. This protective hairstyle blends elegance with a trendy, carefree vibe, allowing for versatility and minimal tension on your scalp. Enjoy a personalized touch with premium quality extensions available. Expect exceptional craftsmanship in a clean, welcoming environment.",
    image: "/media/braids/shoulder-length-small-bohemian-knotless.jpg",
  },
  {
    slug: "box-braid",
    name: "Box braid",
    price: 180,
    from: false,
    minutes: 240,
    deposit: 20,
    description:
      "Experience exquisite, long-lasting protective styles that highlight your unique beauty. Enjoy flawless box braids in all sizes, trendy knotless options for ultimate comfort, and elegant Senegalese twists. Choose from premium extensions or bring your own, all in a clean, professional setting dedicated to your satisfaction and comfort.",
    image: "/media/braids/box-braid.jpg",
  },
  {
    slug: "medium-miracle-knotless",
    name: "Medium miracle Knotless",
    price: 150,
    from: false,
    minutes: 180,
    deposit: 20,
    description:
      "Medium miracle knotless braids offer a versatile and stylish protective hairstyle that enhances your natural beauty while promoting hair health. Experience lightweight comfort and reduced tension on your scalp. Enjoy a personalized touch, as we tailor each braid to your preferences. Trust in our clean, welcoming environment for a refreshing transformation.",
    image: "/media/braids/medium-miracle-knotless.jpg",
  },
  {
    slug: "full-medium-boho-knotless",
    name: "Full medium boho Knotless",
    price: 250,
    from: false,
    minutes: 240,
    deposit: 20,
    description:
      "Experience the beauty of full medium boho knotless braids, designed to provide a stylish yet protective look that enhances your natural beauty. Enjoy a comfortable, lightweight feel without the tension of traditional braids. Choose from premium hair options or bring your own. Indulge in a professional service tailored to boost your confidence!",
    image: "/media/braids/full-medium-boho-knotless.jpg",
  },
  {
    slug: "bora-braid",
    name: "Bora braid",
    price: 400,
    from: false,
    minutes: 300,
    deposit: 50,
    description:
      "Experience the artistry of Bora braids, a stunning protective style that enhances your natural beauty while providing versatility and durability. Our skilled stylists prioritize quality, using premium materials for a flawless finish. Enjoy a clean, welcoming environment focused on your satisfaction and personalized service. Transform your look today!",
    image: "/media/braids/bora-braid.jpg",
  },
  {
    slug: "small-box-braid",
    name: "Small box braid",
    price: 250,
    from: false,
    minutes: 240,
    deposit: 20,
    description:
      "Our small braid service offers intricate and stylish braiding for those looking for a unique and eye-catching hairstyle. Perfect for adding a touch of flair to your look.",
    image: "/media/braids/small-box-braid.jpg",
  },
  {
    slug: "medium-box-braid",
    name: "Medium Box Braid",
    price: 200,
    from: true,
    minutes: 240,
    deposit: 20,
    description:
      "Box braids are a protective hairstyle where sections of hair are divided into small square-shaped parts and braided with hair extensions for a stylish and low-maintenance look.",
    image: "/media/braids/medium-box-braid.jpg",
  },
  {
    slug: "highland-twist-braid",
    name: "Highland Twist Braid",
    price: 250,
    from: false,
    minutes: 240,
    deposit: 20,
    description:
      "Highland twist braid offers intricate and stylish braiding services, perfect for adding a unique and elegant touch to your hairstyle.",
    image: "/media/braids/highland-twist-braid.jpg",
  },
  {
    slug: "kids-knotless-braid",
    name: "Kids Knotless Braid",
    price: 100,
    from: false,
    minutes: 120,
    deposit: 20,
    description:
      "Our Kids knotless braid service offers a sleek and stylish look without the hassle of knots. Perfect for active children who want a trendy hairstyle.",
    image: "/media/braids/kids-knotless-braid.jpg",
  },
  {
    slug: "large-knotless-braid",
    name: "Large Knotless Braid",
    price: 120,
    from: false,
    minutes: 120,
    deposit: 20,
    description:
      "Get the trendy and stylish look with our Large Knotless Braid service. Achieve a sleek and natural-looking hairstyle that is perfect for any occasion.",
    image: "/media/braids/large-knotless-braid.jpg",
  },
  {
    slug: "single-braid",
    name: "Single Braid",
    price: 250,
    from: false,
    minutes: 240,
    deposit: 20,
    description:
      "Our single braid service offers a sleek and stylish look, perfect for those wanting a simple yet chic hairstyle. Enjoy a fresh and modern look with our expert braiding technique.",
    image: "/media/braids/single-braid.jpg",
  },
  {
    slug: "small-bohemian-knotless-braids",
    name: "Small Bohemian Knotless Braids",
    price: 350,
    from: false,
    minutes: 300,
    deposit: 50,
    description:
      "Bohemian knotless braids are a stylish and low-maintenance braiding technique that creates a seamless and natural look. Perfect for all hair types and lengths.",
    image: "/media/braids/small-bohemian-knotless-braids.jpg",
  },
];

export const braidPrice = (b: { price: number; from: boolean }) => `$${b.price}${b.from ? "+" : ""}`;

export const braidDuration = (minutes: number) => {
  const h = minutes / 60;
  return `${Number.isInteger(h) ? h : h.toFixed(1)} hr`;
};

/** Lowest full-style price, for "from $X" summaries (the prep service is a foundation, not a style) */
export const braidsFrom = Math.min(...braidServices.filter((b) => !b.options).map((b) => b.price));

export const getBraid = (slug: string) => braidServices.find((b) => b.slug === slug);
