import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

const PRICES: Record<string, number> = {
  'Rose Élégance Eau de Parfum': 128,
  'Noir Ambré Parfum': 142,
  'Jasmine Veil Hair & Body Mist': 58,
  'Velvet Matte Lipstick — Rosewood': 32,
  'Silk Finish Foundation': 44,
  'Champagne Glow Highlight Palette': 52,
  'Ivory Quilted Mini Bag': 268,
  'Silk Wrap Scarf': 68,
  'Gold Buckle Waist Belt': 96,
  'Gold Vermeil Huggie Earrings': 78,
  'Layered Pearl & Gold Necklace': 154,
  'Signet Monogram Ring': 112,
};

async function main() {
  for (const [name, price] of Object.entries(PRICES)) {
    const result = await prisma.product.updateMany({ where: { name }, data: { price } });
    console.log(`${name}: ${result.count} row(s) updated to $${price}`);
  }
}

main()
  .catch((err) => {
    console.error(err);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
