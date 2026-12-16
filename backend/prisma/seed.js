/**
 * Seed script — starter/demo data for local development.
 *
 * IMPORTANT:
 *  - Product images are temporary placeholders downloaded from a reference
 *    competitor site for layout purposes only. Replace with Touch Fashion's
 *    own photography before going live.
 *  - Testimonials/clients below are clearly-labelled SAMPLE data with
 *    fictional names. Real competitor client logos/quotes were deliberately
 *    NOT seeded here, since attributing real companies as Touch Fashion's
 *    clients would be false.
 */
const bcrypt = require("bcryptjs");
const prisma = require("../src/shared/lib/prisma");
const categoryMeta = require("./category-meta");
const referenceData = require("./reference-data.json");
const seedClients = require("./seed-clients");

function productDescription(name, categoryDisplayName) {
  return `Premium quality ${name} manufactured by Touch Fashion. Suitable for bulk orders with custom logo embroidery and pan-India delivery. Category: ${categoryDisplayName}.`;
}

async function seedSettings() {
  await prisma.settings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      siteName: "Touch Fashion",
      tagline: "Expect the Change",
      siteUrl: "https://www.touchfashion.in",
      logoUrl: "/images/brand-logo.png", // Touch Fashion's own logo. Never use the downloaded reference
                                   // site's logo.webp, which is Sneha Garments' own mark.
      phonePrimary: "+91 92433 30021",
      phoneSecondary: "+91 72592 80002",
      email: "", // Not on the business card - add via admin panel when available.
      addressLine1: "Beside IDBI Bank, Udgir Main Road",
      addressLine2: "",
      city: "Bidar",
      state: "Karnataka",
      postalCode: "585401",
      country: "India",
      whatsappNumber: "919243330021",
      facebookUrl: "",
      instagramUrl: "",
      twitterUrl: "",
      youtubeUrl: "",
      linkedinUrl: "",
      isoCertification: "",
      yearsExperience: "",
      establishedYear: "",
      geoLat: "",
      geoLon: "",
      openingHours: "Mon-Sat 10:00-19:00",
      rating: "0",
      reviewCount: "0",
      footerCtaTitle: "GET A QUOTE",
      footerCtaSubtitle: "Ready to Place a Bulk Order?",
      footerTagline: "it's not about design, it's all about fashion.",
    },
  });
  console.log("Settings seeded (placeholder values - update from admin panel).");
}

async function seedCategoriesAndProducts() {
  let sortOrder = 0;
  for (const [slug, meta] of Object.entries(categoryMeta)) {
    sortOrder += 1;
    const refCategory = referenceData[slug];

    const category = await prisma.category.upsert({
      where: { slug },
      update: {
        name: meta.name,
        displayName: meta.displayName,
        tagline: meta.tagline,
        description: meta.description,
        image: refCategory ? refCategory.image : null,
        sortOrder,
      },
      create: {
        slug,
        name: meta.name,
        displayName: meta.displayName,
        tagline: meta.tagline,
        description: meta.description,
        image: refCategory ? refCategory.image : null,
        sortOrder,
      },
    });

    if (!refCategory) continue;

    for (const p of refCategory.products) {
      await prisma.product.upsert({
        where: { slug: p.slug },
        update: {
          name: p.name,
          img: p.img,
          description: productDescription(p.name, meta.displayName),
          minOrderQty: meta.minOrderQty,
          deliveryDays: meta.deliveryDays,
          sortOrder: p.sortOrder,
          categoryId: category.id,
        },
        create: {
          slug: p.slug,
          name: p.name,
          img: p.img,
          description: productDescription(p.name, meta.displayName),
          minOrderQty: meta.minOrderQty,
          deliveryDays: meta.deliveryDays,
          sortOrder: p.sortOrder,
          categoryId: category.id,
        },
      });
    }
    console.log(`Seeded category "${meta.displayName}" with ${refCategory.products.length} products.`);
  }
}

async function seedHeroSlides() {
  const slides = [
    { title: "Corporate Uniforms That Build Brand Identity", subtitle: "Professional polos, shirts, blazers and accessories tailored to your company.", image: "/images/hero-corporate.webp", ctaText: "Corporate Wear", ctaHref: "/products/corporate-uniforms", badge: "Corporate", sortOrder: 0 },
    { title: "Premium School Uniforms in Bulk", subtitle: "Custom branding, durable fabrics, perfect fits.", image: "/images/hero-school.webp", ctaText: "Explore School Uniforms", ctaHref: "/products/school-uniforms", badge: "Education", sortOrder: 1 },
    { title: "Hospital & Medical Uniforms", subtitle: "Anti-microbial, comfortable and certified scrubs, lab coats, OT dress and more.", image: "/images/hero-hospital.webp", ctaText: "Medical Uniforms", ctaHref: "/products/hospital-uniforms", badge: "Healthcare", sortOrder: 2 },
    { title: "Industrial Workwear Built to Last", subtitle: "Heavy-duty coveralls, factory uniforms and safety gear for tough environments.", image: "/images/hero-industrial.webp", ctaText: "Industrial Wear", ctaHref: "/products/industrial-uniforms", badge: "Industry", sortOrder: 3 },
    { title: "High-Visibility Safety Jackets", subtitle: "Reflective jackets and vests for construction & roadwork.", image: "/images/hero-safety.webp", ctaText: "Safety Jackets", ctaHref: "/products/safety-jackets", badge: "Protection", sortOrder: 4 },
    { title: "Security & Guard Uniforms", subtitle: "Sharp, authoritative uniforms for security guards and protective service teams.", image: "/images/hero-security.webp", ctaText: "Security Uniforms", ctaHref: "/products/security-uniforms", badge: "Security", sortOrder: 5 },
    { title: "Housekeeping & Hospitality Uniforms", subtitle: "Neat, durable and professional uniforms for hotels, offices and facilities.", image: "/images/hero-housekeeping.webp", ctaText: "Housekeeping Uniforms", ctaHref: "/products/housekeeping-uniforms", badge: "Hospitality", sortOrder: 6 },
  ];
  for (const s of slides) {
    const existing = await prisma.heroSlide.findFirst({ where: { title: s.title } });
    if (existing) {
      await prisma.heroSlide.update({ where: { id: existing.id }, data: s });
    } else {
      await prisma.heroSlide.create({ data: s });
    }
  }
  console.log(`Seeded ${slides.length} hero slides.`);
}

async function seedTestimonials() {
  // SAMPLE placeholder testimonials with fictional names - replace with real
  // customer feedback from the admin panel once available.
  const testimonials = [
    { name: "Sample Principal", role: "Principal", company: "ABC Public School (sample)", quote: "Placeholder testimonial — replace with a real customer quote from the admin panel.", rating: 5, sortOrder: 1 },
    { name: "Sample Administrator", role: "Hospital Administrator", company: "XYZ Hospital (sample)", quote: "Placeholder testimonial — replace with a real customer quote from the admin panel.", rating: 5, sortOrder: 2 },
    { name: "Sample HR Manager", role: "HR Manager", company: "Sample Pvt Ltd", quote: "Placeholder testimonial — replace with a real customer quote from the admin panel.", rating: 5, sortOrder: 3 },
  ];
  for (const t of testimonials) {
    const existing = await prisma.testimonial.findFirst({ where: { name: t.name, company: t.company } });
    if (existing) {
      await prisma.testimonial.update({ where: { id: existing.id }, data: t });
    } else {
      await prisma.testimonial.create({ data: t });
    }
  }
  console.log(`Seeded ${testimonials.length} SAMPLE testimonials (fictional, clearly placeholder).`);
}

async function seedFaqs() {
  const faqs = [
    { question: "What is your minimum order quantity?", answer: "Minimum order quantities vary by product category, typically starting from 50-300 pieces. Check the specific product page or contact us for details.", sortOrder: 1 },
    { question: "Can we add our own logo or branding?", answer: "Yes, we offer custom logo embroidery and printing on all uniform categories for bulk orders.", sortOrder: 2 },
    { question: "What is the typical delivery timeline?", answer: "Delivery usually takes 10-25 working days depending on the product category and order quantity.", sortOrder: 3 },
    { question: "Do you deliver across India?", answer: "Yes, we offer pan-India delivery for all bulk orders.", sortOrder: 4 },
    { question: "How do I request a quote?", answer: "Use the \"Request a Bulk Quote\" form on our Contact page, or reach out to us directly via phone or WhatsApp.", sortOrder: 5 },
  ];
  for (const f of faqs) {
    const existing = await prisma.faq.findFirst({ where: { question: f.question } });
    if (existing) {
      await prisma.faq.update({ where: { id: existing.id }, data: f });
    } else {
      await prisma.faq.create({ data: f });
    }
  }
  console.log(`Seeded ${faqs.length} FAQs.`);
}

async function seedPages() {
  const pages = [
    {
      key: "whyChooseUs",
      title: "Why Choose Touch Fashion",
      content: {
        subtitle: "What sets us apart",
        items: [
          {
            icon: "ShieldCheck",
            title: "Quality You Can Trust",
            description: "Every batch is checked for fabric quality, stitching and fit before it ships.",
          },
          {
            icon: "Truck",
            title: "Pan-India Delivery",
            description: "Reliable bulk delivery to schools, hospitals, offices and factories across India.",
          },
          {
            icon: "Palette",
            title: "Custom Branding",
            description: "Logo embroidery and printing available on every uniform category.",
          },
          {
            icon: "Clock",
            title: "On-Time Fulfilment",
            description: "Clear delivery timelines for every order size, communicated upfront.",
          },
        ],
      },
    },
    {
      key: "about",
      title: "About Touch Fashion",
      content: {
        heading: "Who We Are",
        paragraphs: [
          "Touch Fashion is a uniform manufacturer supplying schools, hospitals, corporates, hotels and industries with durable, comfortable and professionally finished uniforms.",
          "We handle bulk orders end-to-end — fabric sourcing, stitching, custom logo branding and pan-India delivery — so institutions get consistent quality at scale.",
        ],
        stats: [
          { label: "Uniform Categories", value: "9+" },
          { label: "Products Catalogued", value: "300+" },
          { label: "Delivery", value: "Pan-India" },
        ],
      },
    },
    {
      key: "visionMission",
      title: "Vision & Mission",
      content: {
        vision: {
          title: "Our Vision",
          text: "To grow into one of India's most dependable uniform manufacturers — recognized for the quality of our work, the reliability of our delivery, and the trust our clients place in us year after year."
        },
        mission: {
          title: "Our Mission",
          text: "To be a one-stop uniform partner for schools, hospitals, corporates and industries — manufacturing efficiently, pricing fairly, and delivering uniforms our clients are genuinely happy to wear."
        }
      }
    },
    {
      key: "values",
      title: "Our Values",
      content: {
        items: [
          {
            icon: "Users",
            title: "Client Happiness",
            description: "Every order is a relationship, not a transaction — we aim to earn repeat business through consistency and care."
          },
          {
            icon: "Award",
            title: "Quality First",
            description: "Fabric, stitching and fit are checked at every stage so what reaches you is ready to wear, not just ready to ship."
          },
          {
            icon: "Heart",
            title: "Responsible Manufacturing",
            description: "We keep an eye on waste and material sourcing, aiming to run our unit in a way we can stand behind."
          },
          {
            icon: "Sparkles",
            title: "Craftsmanship",
            description: "Our tailoring team brings years of hands-on experience and genuine pride to every garment that leaves the floor."
          },
          {
            icon: "ShieldCheck",
            title: "Safe & Fair Workplace",
            description: "A safe, respectful environment for everyone who works with us is non-negotiable, not an afterthought."
          },
          {
            icon: "Globe",
            title: "Nationwide Delivery",
            description: "From Bidar to anywhere in India, we pack and ship bulk orders reliably, wherever your institution is based."
          }
        ]
      }
    },
  ];

  for (const p of pages) {
    await prisma.page.upsert({
      where: { key: p.key },
      update: { title: p.title, content: p.content },
      create: p,
    });
  }
  console.log(`Seeded ${pages.length} CMS content pages (whyChooseUs, about, visionMission, values).`);
}

async function seedAdmin() {
  const email = "admin@touchfashion.com";
  const plainPassword = "admin@123";
  const passwordHash = await bcrypt.hash(plainPassword, 10);

  await prisma.adminUser.upsert({
    where: { email },
    update: {},
    create: {
      name: "Admin",
      email,
      passwordHash,
      role: "SUPER_ADMIN",
    },
  });
  console.log(`Seeded SUPER_ADMIN -> email: ${email}  password: ${plainPassword}  (CHANGE THIS before production)`);
}

async function main() {
  await seedSettings();
  await seedCategoriesAndProducts();
  await seedHeroSlides();
  await seedTestimonials();
  await seedClients();
  await seedFaqs();
  await seedPages();
  await seedAdmin();
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
