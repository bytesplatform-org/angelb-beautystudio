# angelb-beautystudio.com — content and design inventory

Captured 2026-12-01 from the live site (homepage, /pricing, 6 service pages, llms.txt, JSON-LD).

## Business

- **Name:** AngelB Beauty Studio (site title and logo text use the handle `angelb_beautystudio`)
- **Owner:** Angel, licensed cosmetologist, serving DFW
- **Location:** Arlington, TX (lat 32.7357, lng -97.1081). No street address listed
- **Phone / WhatsApp:** 682-256-5664
- **Email:** angelfolly5050@yahoo.com
- **Instagram:** @angelb_beautystudio (80 followers shown on page)
- **Price range:** $35–$190 USD
- **Timezone:** America/Chicago
- **Tagline (hero):** Elevating your beauty with expert braids, lashes & makeup
- **Tagline (pricing page):** Look Good + Feel Good + Be You

### Hours

| Day | Hours |
|---|---|
| Monday | 2:00 PM – 11:00 PM |
| Tuesday | 1:00 PM – 11:00 PM |
| Wed–Fri | 12:30 PM – 11:00 PM |
| Saturday | 5:00 AM – 11:30 PM |
| Sunday | 5:00 AM – 11:00 PM |

## Homepage, sections in order

1. **Header:** logo text `angelb_beautystudio`, button "Get In Touch"
2. **Hero:** full-bleed video (poster `3VNQH3ZRSDAGTS405BFCQN39NT`), dark overlay, "AngelB Beauty Studio", the tagline, "Arlington, TX, USA"
3. **About:** four paragraphs (below), "80 Followers", "Let's Talk" button
4. **Services:** numbered 01–06, each with a video preview
   - 01 Braiding
   - 02 Makeup Artistry
   - 03 3D Lash Design
   - 04 Beauty Transformations
   - 05 Hair relaxer: "I provide a smooth, customized hair relaxer service with careful application and conditioning for healthy-looking results."
   - 06 Facial: "I provide a customized facial to cleanse, hydrate, and refresh your skin."
5. **Pricing teaser:** "See what we offer, browse your options, and find something that's right for you." with a "View pricing" link
6. **Get in Touch:** form (First name, Email, Phone number, free-text message, Send), terms/privacy note, address, phone, email
7. **Footer:** logo, address, contact
8. **Floating contact button** (cream on dark)

### About text

> Hi, I'm Angel, the owner of Angel B Beauty Studio and a licensed cosmetologist proudly serving the DFW area. I specialize in braiding, makeup artistry, and 3D lash applications, helping clients look and feel their absolute best for every occasion.
>
> Beauty has always been a creative outlet for me, and I love using my skills to create customized looks that reflect each client's unique style and personality. Whether you're looking for flawless braids, glamorous makeup, stunning lashes, or a complete transformation, I am committed to delivering results that leave you feeling confident and empowered.
>
> My goal is to provide a professional, welcoming experience where every client feels comfortable, valued, and beautiful. I take pride in paying attention to the details and working closely with each client to bring their vision to life.
>
> I look forward to helping you achieve a look you love and a confidence that shines from within!

## Pricing (/pricing)

| Category | Service | Price |
|---|---|---|
| Hair | Silk Press | $70 |
| | Press & Curl | $85 |
| | Hair Treatments | $60 |
| | Extensions | $120+ |
| | Wig Installations | $150+ |
| Skincare | Facials | $60 |
| | Skincare Treatments | $75 |
| | Hydration | $65 |
| | Glow Treatments | $85 |
| Nails | Acrylics | $50 |
| | Gel Nails | $45 |
| | Manicures | $35 |
| | Pedicures | $45 |
| | Nail Art | $25+ |
| Body care | Nourishing Treatments | $70 |
| | Exfoliation | $60 |
| | Hydration | $65 |
| Braids | Box Braids | $120+ |
| | Knotless Braids | $140+ |
| | Stitch Braids | $100+ |
| Stitch braids | Clean / Neat / Stylish | $100 / $120 / $150 |
| Senegalese twist | Classic / Trendy / Protective | $120 / $140 / $160 |
| Boho braids | Bohemian Style / Loose & Soft / Trendy | $150 / $170 / $190 |
| Fulani braids | Traditional / Modern / Stylish | $120 / $140 / $160 |

## Service pages

Every page follows one template: headline, subhead "A More Personal Way to…", two paragraphs, "Ideal For" (4 items), "How It Works" (3 steps), "Start Planning" CTA.

| Service | URL | Headline | Price on page |
|---|---|---|---|
| Braiding | /services/braiding | Transform Your Look with Expert Braiding | — |
| Makeup Artistry | /services/makeup-artistry | Enhance Your Natural Beauty with Professional Makeup | — |
| 3D Lash Design | /services/3d-lash-design | Define Your Eyes with Expert 3D Lash Design | — |
| Beauty Transformations | /services/beauty-transformations | Reveal Your Best Self with Customized Beauty Transformations | — |
| Hair relaxer | /services/hair-relaxer-arlington | Customized Relaxer Service | Relaxer appointment $70 |
| Facial | /services/arlington-facial-treatment | Personalized Facial Treatment | Custom Facial $50 |

**How it works, by service**
- Braiding: consultation on hair type and goals → personalized braiding session → aftercare guidance
- Makeup: discuss vision → custom application with professional products → tips to keep the look all day
- Lashes: consult on natural lashes → precise 3D application → lash care guidance
- Transformations: in-depth consultation → custom styling → maintenance tips
- Relaxer: consultation on hair history → careful application and processing → cleanse, condition, style
- Facial: skin consultation → customized treatment → finishing products and aftercare

## Design system as built

- **Platform:** a site builder (template "metro-mvp"), media on CloudFront, HLS video
- **Font:** Zalando Sans SemiExpanded everywhere. Body 300, headings 500. H1 60/61 desktop, 46/47 mobile
- **Colors:** background `#141516` (near black), text and CTA `#FFF8D7` (cream), cream at 80/60/10% for secondary text and borders, CTA text `#191A1A`, hero overlay `rgba(25,26,26,.65)`
- **Media:** 11 videos (hero plus service previews), 11 images, favicon/logo webp
- Dark, cream-on-black, video-led, one typeface

## Issues and inconsistencies found

1. **Prices disagree.** Facial is $60 on /pricing but $50 on its service page. Relaxer ($70) is not on /pricing at all.
2. **Pricing lists services the homepage never mentions** (nails, body care, silk press, wigs), while the homepage's Makeup, Lashes and Transformations have no prices.
3. **Stitch braids appear twice** on /pricing (under Braids at $100+ and as their own category).
4. **The brand name is written four ways:** `angelb_beautystudio`, AngelB Beauty Studio, Angel B Beauty Studio, ANGELB Beauty Studio. The browser tab and social share title show the Instagram handle.
5. **Service names are inconsistently capitalized** ("Hair relaxer", "Beauty transformations", slugs like "braiding" used as page titles in the .md versions).
6. **The phone number is unformatted** (6822565664).
7. **Hours look unusual** (Saturday and Sunday open at 5:00 AM, every day closes at 11 PM or later). Worth confirming with Angel.
8. **No booking system.** Every CTA leads to a contact form or WhatsApp.
9. **Social proof is weak.** "80 Followers" is shown as a stat. There are no reviews or testimonials.
10. **Service copy is generic template text** ("A More Personal Way to…" on every page, "Every braid is a canvas…").
11. **The 404s at /services/hair-relaxer and /services/facial are expected,** since the real slugs are `-arlington` and `arlington-facial-treatment`.

## Local files

- `unslop/original.html`: homepage HTML
- `unslop/original-pricing.html`: pricing page HTML
