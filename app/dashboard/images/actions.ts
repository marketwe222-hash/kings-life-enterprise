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
  const { count } = await prisma.image.deleteMany({
    where: {
      id: image.id,
      products: { none: {} },
      galleryItems: { none: {} },
      posts: { none: {} },
    },
  });
  if (count === 0) return false;
  // The site's original photos (photos/… and images/…) are also written into
  // the pages, so only uploaded files are removed from R2.
  if (image.key.startsWith("uploads/")) {
    try {
      await deleteObject(image.key);
    } catch (err) {
      console.error(`Could not delete ${image.key} from R2:`, err);
    }
  }
  revalidatePath("/dashboard/images");
  return true;
}
