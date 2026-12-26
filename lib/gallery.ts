// lib/gallery.ts — server only.
import { imageUrl } from "./images";
import { prisma } from "./prisma";
import { deleteObject } from "./r2";

export type GalleryPhoto = { id: string; src: string; caption: string };

const SEEDED = "gallery.seeded";

// The photos the site started with. They are copied into the database the
// first time an admin opens the gallery page, and can be edited from then on.
const STARTER = [
  ["photos/photo-1625246333195-78d9c38ad449-900.webp", "Maize rows at sunrise"],
  ["photos/photo-1574323347407-f5e1ad6d020b-900.webp", "Harvest season"],
  ["photos/photo-1560493676-04071c5f467b-900.webp", "Poultry free-range paddock"],
  ["photos/photo-1416879595882-3373a0480b5b-900.webp", "Nursery seedlings"],
  ["photos/photo-1530836369250-ef72a3f5cda8-900.webp", "Irrigation channels"],
  ["photos/photo-1500382017468-9049fed747ef-900.webp", "Plantation fields at dusk"],
] as const;

const starterPhotos = (): GalleryPhoto[] =>
  STARTER.map(([key, caption]) => ({ id: key, src: imageUrl(key), caption }));

/** Photos for the public homepage. */
export async function getGallery(): Promise<GalleryPhoto[]> {
  try {
    const items = await prisma.galleryItem.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      include: { image: true },
    });
    if (items.length === 0) {
      const seeded = await prisma.setting.findUnique({ where: { key: SEEDED } });
      return seeded ? [] : starterPhotos();
    }
    return items.map((i) => ({
      id: i.id,
      src: imageUrl(i.image.key),
      caption: i.caption,
    }));
  } catch (err) {
    // The homepage must keep working if the database is unreachable.
    console.error("Could not load the gallery:", err);
    return starterPhotos();
  }
}

/** Copies the starter photos into the database, once. */
export async function seedGallery() {
  if (await prisma.setting.findUnique({ where: { key: SEEDED } })) return;
  try {
    await prisma.$transaction(async (tx) => {
      await tx.setting.create({ data: { key: SEEDED, value: "yes" } });
      for (const [i, [key, caption]] of STARTER.entries()) {
        const image = await tx.image.upsert({
          where: { key },
          update: {},
          create: { key, alt: caption, contentType: "image/webp", size: 0 },
        });
        await tx.galleryItem.create({
          data: { imageId: image.id, caption, sortOrder: i },
        });
      }
    });
  } catch (err) {
    // Someone else opened the page at the same moment and already did it.
    if ((err as { code?: string }).code !== "P2002") throw err;
  }
}

/** Removes an image nobody uses any more, from the database and from R2. */
export async function deleteImageIfUnused(id: string) {
  const image = await prisma.image.findUnique({
    where: { id },
    include: {
      _count: { select: { products: true, galleryItems: true, posts: true } },
    },
  });
  if (!image) return;
  const { products, galleryItems, posts } = image._count;
  if (products + galleryItems + posts > 0) return;

  await prisma.image.delete({ where: { id } });
  // Only files uploaded from the dashboard. The original photos are also used
  // on other pages, so their files stay.
  if (image.key.startsWith("uploads/")) {
    try {
      await deleteObject(image.key);
    } catch (err) {
      console.error(`Could not delete ${image.key} from R2:`, err);
    }
  }
}
