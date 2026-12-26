"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";
import { deleteImageIfUnused } from "@/lib/gallery";
import { prisma } from "@/lib/prisma";

function refresh() {
  revalidatePath("/");
  revalidatePath("/dashboard/gallery");
}

export async function addPhoto(imageId: string) {
  await requireAdmin();
  const last = await prisma.galleryItem.aggregate({ _max: { sortOrder: true } });
  await prisma.galleryItem.create({
    data: { imageId: String(imageId), sortOrder: (last._max.sortOrder ?? -1) + 1 },
  });
  refresh();
}

export async function replacePhoto(id: string, imageId: string) {
  await requireAdmin();
  const old = await prisma.galleryItem.findUniqueOrThrow({
    where: { id: String(id) },
  });
  await prisma.galleryItem.update({
    where: { id: old.id },
    data: { imageId: String(imageId) },
  });
  await deleteImageIfUnused(old.imageId);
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
    select: { id: true },
  });
  const from = items.findIndex((i) => i.id === id);
  const to = from + (step === 1 ? 1 : -1);
  if (from < 0 || to < 0 || to >= items.length) return;
  [items[from], items[to]] = [items[to], items[from]];
  await prisma.$transaction(
    items.map((item, sortOrder) =>
      prisma.galleryItem.update({ where: { id: item.id }, data: { sortOrder } }),
    ),
  );
  refresh();
}

export async function deletePhoto(id: string) {
  await requireAdmin();
  const item = await prisma.galleryItem.delete({ where: { id: String(id) } });
  await deleteImageIfUnused(item.imageId);
  refresh();
}
