"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";
import { seedGallery } from "@/lib/gallery";
import { prisma } from "@/lib/prisma";

function refresh() {
  revalidatePath("/");
  revalidatePath("/farm");
  revalidatePath("/dashboard/gallery");
  revalidatePath("/dashboard/images");
}

export async function addPhoto(imageId: string) {
  await requireAdmin();
  // Keeps the starter photos if this is the very first change.
  await seedGallery();
  const image = await prisma.image.findUniqueOrThrow({
    where: { id: String(imageId) },
  });
  const last = await prisma.galleryItem.aggregate({ _max: { sortOrder: true } });
  await prisma.galleryItem.create({
    data: {
      imageId: image.id,
      caption: image.alt,
      sortOrder: (last._max.sortOrder ?? -1) + 1,
    },
  });
  refresh();
}

export async function replacePhoto(id: string, imageId: string) {
  await requireAdmin();
  await prisma.galleryItem.update({
    where: { id: String(id) },
    data: { imageId: String(imageId) },
  });
  refresh();
}

export async function saveCaption(id: string, caption: string) {
  await requireAdmin();
  await prisma.galleryItem.update({
    where: { id: String(id) },
    data: { caption: String(caption).trim().slice(0, 120) },
  });
  refresh();
}

export async function setPhotoVisible(id: string, published: boolean) {
  await requireAdmin();
  await prisma.galleryItem.update({
    where: { id: String(id) },
    data: { published: published === true },
  });
  refresh();
}

export async function movePhoto(id: string, step: -1 | 1) {
  await requireAdmin();
  const items = await prisma.galleryItem.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    select: { id: true, sortOrder: true },
  });
  const from = items.findIndex((i) => i.id === id);
  const to = from + (step === 1 ? 1 : -1);
  if (from < 0 || to < 0 || to >= items.length) return;
  [items[from], items[to]] = [items[to], items[from]];
  await prisma.$transaction(
    // Only the photos whose place changed, usually just two
    items.flatMap((item, sortOrder) =>
      item.sortOrder === sortOrder
        ? []
        : [prisma.galleryItem.update({ where: { id: item.id }, data: { sortOrder } })],
    ),
  );
  refresh();
}

export async function deletePhoto(id: string) {
  await requireAdmin();
  // The image itself stays in Dashboard > Images.
  await prisma.galleryItem.delete({ where: { id: String(id) } });
  refresh();
}
