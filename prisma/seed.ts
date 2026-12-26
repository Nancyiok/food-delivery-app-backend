import 'dotenv/config';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { PrismaPg } from '@prisma/adapter-pg';
import appRoot from 'app-root-path';
import { PrismaClient } from '../src/generated/prisma/client.js';
import { generateSlug } from '../src/utils/generate-slug.js';
import { categories } from './seed-data.js';

function checkImages() {
  const images = categories.flatMap((category) => [
    category.image,
    ...category.products.map((product) => product.image),
  ]);
  const missing = images.filter(
    (image) => !existsSync(join(appRoot.path, image)),
  );

  if (missing.length) {
    throw new Error(`Images not found:\n${missing.join('\n')}`);
  }
}

async function seed(prisma: PrismaClient) {
  let productCount = 0;

  for (const { products, ...category } of categories) {
    const categorySlug = generateSlug(category.name);
    const { id: categoryId } = await prisma.category.upsert({
      where: { slug: categorySlug },
      create: { ...category, slug: categorySlug },
      update: category,
    });

    for (const product of products) {
      const slug = generateSlug(product.name);
      await prisma.product.upsert({
        where: { slug },
        create: { ...product, slug, categoryId },
        update: { ...product, categoryId },
      });
      productCount++;
    }

    console.log(`${category.name}: ${products.length} products`);
  }

  console.log(
    `Done: ${categories.length} categories, ${productCount} products`,
  );
}

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error('DATABASE_URL is not set, check the .env file');
  }
  checkImages();

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });

  try {
    await seed(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

try {
  await main();
} catch (error) {
  console.error('Seeding failed:', error);
  process.exitCode = 1;
}
