// lib/catalogue.ts — server only. Products from the database.
import { cache } from "react";
import type { Prisma } from "@prisma/client";
import { imageUrl } from "./images";
import { prisma } from "./prisma";
import { categories, products as starters, type Product } from "./products";

const SEEDED = "products.seeded";

const starterKey = (image: string) =>
  image.startsWith("photo-") ? `photos/${image}-900.webp` : `site/${image}.webp`;

function starterProducts(): Product[] {
  return starters.map(({ id, image, ...p }) => {
    const category = categories.find((c) => c.key === p.category)!;
    return {
      ...p,
      slug: id,
      categoryLabel: category.label,
      emoji: category.emoji,
      badge: p.badge ?? null,
      image: imageUrl(starterKey(image)),
    };
  });
}

type Row = Prisma.ProductGetPayload<{ include: { category: true; image: true } }>;

function toProduct(row: Row): Product {
  return {
    slug: row.slug,
    category: row.category.slug,
    categoryLabel: row.category.name,
    emoji: row.category.emoji,
    name: row.name,
    tagline: row.tagline,
    description: row.description,
    variants: row.variants,
    badge: row.badge,
    unit: row.unit,
    minOrder: row.minOrder,
    image: row.image ? imageUrl(row.image.key) : null,
  };
}

/** Everything visitors can order. */
export const getProducts = cache(async (): Promise<Product[]> => {
  try {
    const rows = await prisma.product.findMany({
      where: { published: true, showInCatalogue: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      include: { category: true, image: true },
    });
    if (rows.length > 0) return rows.map(toProduct);
    const seeded = await prisma.setting.findUnique({ where: { key: SEEDED } });
    return seeded ? [] : starterProducts();
  } catch (err) {
    // The shop must keep working if the database is unreachable.
    console.error("Could not load the products:", err);
    return starterProducts();
  }
});

/** Copies the starter products into the database, once. */
export async function seedProducts() {
  if (await prisma.setting.findUnique({ where: { key: SEEDED } })) return;

  await prisma.category.createMany({
    data: categories
      .filter((c) => c.key !== "all")
      .map((c, sortOrder) => ({
        slug: c.key,
        name: c.label,
        emoji: c.emoji,
        sortOrder,
      })),
    skipDuplicates: true,
  });
  await prisma.image.createMany({
    data: starters.map((p) => ({
      key: starterKey(p.image),
      alt: p.name,
      contentType: "image/webp",
      size: 0,
    })),
    skipDuplicates: true,
  });
  const [groups, images] = await Promise.all([
    prisma.category.findMany(),
    prisma.image.findMany({
      where: { key: { in: starters.map((p) => starterKey(p.image)) } },
    }),
  ]);

  try {
    await prisma.$transaction([
      prisma.setting.create({ data: { key: SEEDED, value: "yes" } }),
      prisma.product.createMany({
        data: starters.map((p, sortOrder) => ({
          slug: p.id,
          name: p.name,
          tagline: p.tagline,
          description: p.description,
          badge: p.badge ?? null,
          unit: p.unit,
          minOrder: p.minOrder,
          variants: p.variants,
          published: true,
          sortOrder,
          categoryId: groups.find((g) => g.slug === p.category)!.id,
          imageId: images.find((i) => i.key === starterKey(p.image))?.id,
        })),
        skipDuplicates: true,
      }),
    ]);
  } catch (err) {
    // Someone else opened the page at the same moment and already did it.
    if ((err as { code?: string }).code !== "P2002") throw err;
  }
}
