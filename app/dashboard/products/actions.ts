"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { freeSlug } from "@/lib/slug";

export type ProductInput = {
  name: string;
  tagline: string;
  description: string;
  /** An existing category… */
  categoryId: string;
  /** …or the name of a new one */
  newCategory: string;
  badge: string;
  unit: string;
  minOrder: string;
  variants: string[];
  /** Photos and videos, in order */
  mediaIds: string[];
  published: boolean;
};

export type SaveResult = { ok: true; id: string } | { ok: false; error: string };

function refresh() {
  revalidatePath("/products", "layout"); // the list and every product page
  revalidatePath("/dashboard/products");
}

export async function saveProduct(
  id: string | null,
  input: ProductInput,
): Promise<SaveResult> {
  await requireAdmin();
  const text = (value: unknown, max: number) => String(value ?? "").trim().slice(0, max);

  const name = text(input.name, 120);
  const description = text(input.description, 5000);
  const newCategory = text(input.newCategory, 60);
  if (!name) return { ok: false, error: "Please add the product's name." };
  if (!description) return { ok: false, error: "Please add a description." };

  let categoryId = text(input.categoryId, 60);
  if (newCategory) {
    const same = await prisma.category.findFirst({
      where: { name: { equals: newCategory, mode: "insensitive" } },
    });
    const category =
      same ??
      (await prisma.category.create({
        data: {
          name: newCategory,
          emoji: "🌿",
          sortOrder: await prisma.category.count(),
          slug: await freeSlug(newCategory, (slug) =>
            prisma.category.findUnique({ where: { slug } }),
          ),
        },
      }));
    categoryId = category.id;
  } else if (!(await prisma.category.findUnique({ where: { id: categoryId } }))) {
    return { ok: false, error: "Please choose a category." };
  }

  const mediaIds = [...new Set(input.mediaIds.map(String))].slice(0, 20);
  const files = await prisma.image.findMany({
    where: { id: { in: mediaIds } },
    select: { id: true, contentType: true },
  });
  const media = mediaIds
    .filter((m) => files.some((f) => f.id === m))
    .map((imageId, sortOrder) => ({ imageId, sortOrder }));
  // The card shows the first photo, or the first video if there is no photo.
  const isPhoto = (m: { imageId: string }) =>
    files.some((f) => f.id === m.imageId && !f.contentType.startsWith("video/"));

  const data = {
    name,
    description,
    categoryId,
    tagline: text(input.tagline, 160),
    badge: text(input.badge, 30) || null,
    unit: text(input.unit, 60) || null,
    minOrder: text(input.minOrder, 60) || null,
    variants: [
      ...new Set(input.variants.map((v) => text(v, 60)).filter(Boolean)),
    ].slice(0, 20),
    imageId: (media.find(isPhoto) ?? media[0])?.imageId ?? null,
    published: input.published === true,
  };

  if (id) {
    // The web address never changes, so links people shared keep working.
    await prisma.product.update({
      where: { id: String(id) },
      data: { ...data, media: { deleteMany: {}, create: media } },
    });
    refresh();
    return { ok: true, id };
  }
  const last = await prisma.product.aggregate({ _max: { sortOrder: true } });
  const product = await prisma.product.create({
    data: {
      ...data,
      media: { create: media },
      sortOrder: (last._max.sortOrder ?? -1) + 1,
      slug: await freeSlug(name, (slug) =>
        prisma.product.findUnique({ where: { slug } }),
      ),
    },
  });
  refresh();
  return { ok: true, id: product.id };
}

export async function setProductVisible(id: string, published: boolean) {
  await requireAdmin();
  await prisma.product.update({
    where: { id: String(id) },
    data: { published: published === true },
  });
  refresh();
}

export async function moveProduct(id: string, step: -1 | 1) {
  await requireAdmin();
  const items = await prisma.product.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: { id: true, sortOrder: true },
  });
  const from = items.findIndex((i) => i.id === id);
  const to = from + (step === 1 ? 1 : -1);
  if (from < 0 || to < 0 || to >= items.length) return;
  [items[from], items[to]] = [items[to], items[from]];
  await prisma.$transaction(
    items.flatMap((item, sortOrder) =>
      item.sortOrder === sortOrder
        ? []
        : [prisma.product.update({ where: { id: item.id }, data: { sortOrder } })],
    ),
  );
  refresh();
}

export async function deleteProduct(id: string) {
  await requireAdmin();
  await prisma.product.delete({ where: { id: String(id) } });
  refresh();
}
