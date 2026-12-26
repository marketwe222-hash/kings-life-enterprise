"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { deleteObject } from "@/lib/r2";

export async function refreshImages() {
  await requireAdmin();
  revalidatePath("/dashboard/images");
}

export async function saveDescription(id: string, alt: string) {
  await requireAdmin();
  await prisma.image.update({
    where: { id: String(id) },
    data: { alt: String(alt).trim().slice(0, 120) },
  });
  revalidatePath("/dashboard/images");
}

/** Deletes an image for good. Returns false if the site still uses it. */
export async function deleteImage(id: string): Promise<boolean> {
  await requireAdmin();
  const image = await prisma.image.findUnique({ where: { id: String(id) } });
  if (!image) return true;
  // Photos outside uploads/ are written into the website pages.
  if (!image.key.startsWith("uploads/")) return false;
  const { count } = await prisma.image.deleteMany({
    where: {
      id: image.id,
      products: { none: {} },
      productMedia: { none: {} },
      galleryItems: { none: {} },
      posts: { none: {} },
      postMedia: { none: {} },
      heroSlides: { none: {} },
      pageBanners: { none: {} },
    },
  });
  if (count === 0) return false;
  for (const key of [image.key, image.posterKey]) {
    if (!key) continue;
    try {
      await deleteObject(key);
    } catch (err) {
      console.error(`Could not delete ${key} from R2:`, err);
    }
  }
  revalidatePath("/dashboard/images");
  return true;
}
