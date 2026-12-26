"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";
import { BANNER_PAGES, type BannerPage } from "@/lib/banners";
import { prisma } from "@/lib/prisma";

function refresh(path = "/") {
  revalidatePath(path);
  revalidatePath("/dashboard/banners");
  revalidatePath("/dashboard/images");
}

/** Banners are pictures; a video would not show. */
async function photoId(id: string) {
  const image = await prisma.image.findUniqueOrThrow({ where: { id: String(id) } });
  if (!image.contentType.startsWith("image/")) throw new Error("Not a photo");
  return image.id;
}

export async function addSlide(imageId: string) {
  await requireAdmin();
  const id = await photoId(imageId);
  const last = await prisma.heroSlide.aggregate({ _max: { sortOrder: true } });
  await prisma.heroSlide.create({
    data: {
      imageId: id,
      title: "New slide",
      // Hidden until its title has been written
      published: false,
      sortOrder: (last._max.sortOrder ?? -1) + 1,
    },
  });
  refresh();
}

export async function saveSlideText(id: string, title: string, text: string) {
  await requireAdmin();
  const clean = String(title).trim().slice(0, 80);
  if (!clean) return false;
  await prisma.heroSlide.update({
    where: { id: String(id) },
    data: { title: clean, text: String(text).trim().slice(0, 200) },
  });
  refresh();
  return true;
}

export async function setSlideImage(id: string, imageId: string) {
  await requireAdmin();
  await prisma.heroSlide.update({
    where: { id: String(id) },
    data: { imageId: await photoId(imageId) },
  });
  refresh();
}

const isLastVisible = async (id: string) =>
  (await prisma.heroSlide.count({
    where: { published: true, id: { not: String(id) } },
  })) === 0;

/** Returns false when it would leave the homepage without a banner. */
export async function setSlideVisible(id: string, published: boolean) {
  await requireAdmin();
  if (published !== true && (await isLastVisible(id))) return false;
  await prisma.heroSlide.update({
    where: { id: String(id) },
    data: { published: published === true },
  });
  refresh();
  return true;
}

export async function deleteSlide(id: string) {
  await requireAdmin();
  if (await isLastVisible(id)) return false;
  await prisma.heroSlide.delete({ where: { id: String(id) } });
  refresh();
  return true;
}

export async function moveSlide(id: string, step: -1 | 1) {
  await requireAdmin();
  const items = await prisma.heroSlide.findMany({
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
        : [prisma.heroSlide.update({ where: { id: item.id }, data: { sortOrder } })],
    ),
  );
  refresh();
}

export async function setPageBanner(page: BannerPage, imageId: string) {
  await requireAdmin();
  if (!Object.hasOwn(BANNER_PAGES, page)) throw new Error("Unknown page");
  const id = await photoId(imageId);
  await prisma.pageBanner.upsert({
    where: { page },
    update: { imageId: id },
    create: { page, imageId: id },
  });
  refresh(BANNER_PAGES[page].path);
}
