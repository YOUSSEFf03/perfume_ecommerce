import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

const CATEGORIES = [
  { name: 'Perfume', slug: 'perfume' },
  { name: 'Makeup', slug: 'makeup' },
  { name: 'Fashion', slug: 'fashion' },
  { name: 'Jewelry', slug: 'jewelry' },
];

// Mirrors src/lib/products.ts on the frontend so the API has real demo data
// on first boot. The two are not wired together — this is just seed content.
const PRODUCTS: Array<{
  name: string;
  description: string;
  price: number;
  categorySlug: string;
  featured: boolean;
}> = [
  {
    name: 'Rose Élégance Eau de Parfum',
    description:
      'A modern floral built around Damask rose absolute, softened with white musk and warmed by a trace of amber and sandalwood at the base.',
    price: 128,
    categorySlug: 'perfume',
    featured: true,
  },
  {
    name: 'Noir Ambré Parfum',
    description:
      'An evening scent layering smoked amber and black orchid over a dark vanilla and oud base — sensual and enveloping.',
    price: 142,
    categorySlug: 'perfume',
    featured: true,
  },
  {
    name: 'Jasmine Veil Hair & Body Mist',
    description:
      'A weightless mist of jasmine sambac and neroli, layered over a signature scent or worn alone.',
    price: 58,
    categorySlug: 'perfume',
    featured: false,
  },
  {
    name: 'Velvet Matte Lipstick — Rosewood',
    description:
      'A weightless matte lipstick that glides on like a balm and sets to a soft, blurred finish in a warm rosewood nude.',
    price: 32,
    categorySlug: 'makeup',
    featured: true,
  },
  {
    name: 'Silk Finish Foundation',
    description:
      'A lightweight, buildable foundation formulated with hyaluronic acid for a dewy, satin-soft finish.',
    price: 44,
    categorySlug: 'makeup',
    featured: false,
  },
  {
    name: 'Champagne Glow Highlight Palette',
    description:
      'Four finely milled highlighters in warm champagne and rose-gold tones, housed in a mirrored gold compact.',
    price: 52,
    categorySlug: 'makeup',
    featured: true,
  },
  {
    name: 'Ivory Quilted Mini Bag',
    description:
      'A structured mini bag in soft quilted leather, finished with a polished gold chain strap and clasp.',
    price: 268,
    categorySlug: 'fashion',
    featured: true,
  },
  {
    name: 'Silk Wrap Scarf',
    description:
      'A featherlight silk scarf finished with hand-rolled edges, worn as a neck scarf, hair wrap, or bag charm.',
    price: 68,
    categorySlug: 'fashion',
    featured: false,
  },
  {
    name: 'Gold Buckle Waist Belt',
    description:
      'A slim leather belt designed to cinch and finish an outfit, anchored by a sculptural brushed-gold buckle.',
    price: 96,
    categorySlug: 'fashion',
    featured: false,
  },
  {
    name: 'Gold Vermeil Huggie Earrings',
    description:
      'Minimal huggie hoops plated in thick 18k gold vermeil over sterling silver — light enough for every day.',
    price: 78,
    categorySlug: 'jewelry',
    featured: true,
  },
  {
    name: 'Layered Pearl & Gold Necklace',
    description:
      'A pre-layered necklace set pairing a fine gold chain with a delicate freshwater pearl strand.',
    price: 154,
    categorySlug: 'jewelry',
    featured: false,
  },
  {
    name: 'Signet Monogram Ring',
    description:
      'A contemporary take on the signet ring, finished with a polished gold face ready for a hand-engraved initial.',
    price: 112,
    categorySlug: 'jewelry',
    featured: false,
  },
];

async function seedCategories() {
  const existing = await prisma.category.count();
  if (existing > 0) {
    console.log(`Skipping categories — ${existing} already present.`);
    return;
  }
  await prisma.category.createMany({ data: CATEGORIES });
  console.log(`Seeded ${CATEGORIES.length} categories.`);
}

async function seedProducts() {
  const existing = await prisma.product.count();
  if (existing > 0) {
    console.log(`Skipping products — ${existing} already present.`);
    return;
  }
  const categories = await prisma.category.findMany();
  const idBySlug = new Map(categories.map((c) => [c.slug, c.id]));

  for (const product of PRODUCTS) {
    const categoryId = idBySlug.get(product.categorySlug);
    if (!categoryId) {
      throw new Error(`Seed error: unknown category slug "${product.categorySlug}"`);
    }
    await prisma.product.create({
      data: {
        name: product.name,
        description: product.description,
        price: product.price,
        categoryId,
        featured: product.featured,
      },
    });
  }
  console.log(`Seeded ${PRODUCTS.length} products.`);
}

async function seedSiteSettings() {
  const existing = await prisma.siteSettings.findUnique({ where: { id: 1 } });
  if (existing) {
    console.log('Skipping site settings — already present.');
    return;
  }
  await prisma.siteSettings.create({
    data: {
      id: 1,
      heroTitle: 'Luxury That Completes Your Style',
      heroSubtitle:
        'A private edit of rare fragrances, soft-focus color and hand-finished gold — each piece chosen for how it makes you feel, not just how it looks. No aisles, no checkout. Only a conversation, whenever you’re ready to make it yours.',
      heroImagePath: null,
      whatsappNumber: process.env.WHATSAPP_NUMBER ?? '961XXXXXXXX',
      browseCollectionText: 'Browse Collection',
    },
  });
  console.log('Seeded site settings.');
}

async function seedAdmin() {
  const existing = await prisma.admin.count();
  if (existing > 0) {
    console.log(`Skipping admin — ${existing} already present.`);
    return;
  }
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    console.warn(
      'ADMIN_EMAIL / ADMIN_PASSWORD not set — skipping admin creation. Set them in .env and re-run `npm run prisma:seed`.',
    );
    return;
  }
  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.admin.create({ data: { email, passwordHash } });
  console.log(`Seeded admin user "${email}".`);
}

async function main() {
  await seedCategories();
  await seedProducts();
  await seedSiteSettings();
  await seedAdmin();
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
