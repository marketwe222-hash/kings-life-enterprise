// lib/gallery.ts — server only.
import { imageUrl } from "./images";
import { toMedia, type Media } from "./media";
import { prisma } from "./prisma";

export type GalleryPhoto = Omit<Media, "alt"> & { caption: string };

const SEEDED = "gallery.seeded";

// The photos the site started with. They are copied into the database the
// first time an admin opens the gallery page, and can be edited from then on.
const STARTER = [
  ["site/palm-nursery-green.webp", "Our oil palm nursery"],
  ["site/bagging-the-harvest.webp", "Bagging the harvest"],
  ["site/fresh-cucumbers.webp", "Fresh cucumbers"],
  ["site/checking-nursery-seedlings.webp", "Checking the nursery seedlings"],
  ["site/vertical-vegetable-garden.webp", "Vertical vegetable garden"],
  ["site/palm-harvest-under-trees.webp", "Palm harvest under the trees"],
] as const;

const starterPhotos = (): GalleryPhoto[] =>
  STARTER.map(([key, caption]) => ({
    id: key,
    url: imageUrl(key),
    caption,
    video: false,
    poster: null,
  }));

/** Photos and videos for the homepage and Our Farm. */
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
    return items.map(({ id, caption, image }) => ({
      ...toMedia(image),
      id,
      caption,
    }));
  } catch (err) {
    // The homepage must keep working if the database is unreachable.
    console.error("Could not load the gallery:", err);
    return starterPhotos();
  }
}

/** Makes sure the starter photos exist, and returns them in order. */
async function starterImages() {
  await prisma.image.createMany({
    data: STARTER.map(([key, alt]) => ({
      key,
      alt,
      contentType: "image/webp",
      size: 0,
    })),
    skipDuplicates: true,
  });
  const images = await prisma.image.findMany({
    where: { key: { in: STARTER.map(([key]) => key) } },
    include: { _count: { select: { galleryItems: true } } },
  });
  return STARTER.flatMap(([key, caption]) => {
    const image = images.find((i) => i.key === key);
    return image
      ? [{ imageId: image.id, caption, inGallery: image._count.galleryItems > 0 }]
      : [];
  });
}

// The database can be far away, so the functions below read first and then
// write everything in one short transaction.

/** Copies the starter photos into the database, once. */
export async function seedGallery() {
  if (await prisma.setting.findUnique({ where: { key: SEEDED } })) return;
  const starters = await starterImages();
  try {
    await prisma.$transaction([
      prisma.setting.create({ data: { key: SEEDED, value: "yes" } }),
      prisma.galleryItem.createMany({
        data: starters.map(({ imageId, caption }, sortOrder) => ({
          imageId,
          caption,
          sortOrder,
        })),
      }),
    ]);
  } catch (err) {
    // Someone else opened the page at the same moment and already did it.
    if ((err as { code?: string }).code !== "P2002") throw err;
  }
}

/** Swaps the stock photos in the homepage gallery for the farm's own ones.
 *  Photos that an admin added are kept. Returns how many were swapped out. */
export async function replaceStockPhotos() {
  await seedGallery();
  const stock = await prisma.galleryItem.findMany({
    where: { image: { key: { startsWith: "photos/" } } },
    select: { id: true },
  });
  if (stock.length === 0) return 0;

  const starters = await starterImages();
  const last = await prisma.galleryItem.aggregate({ _max: { sortOrder: true } });
  const first = (last._max.sortOrder ?? -1) + 1;
  await prisma.$transaction([
    prisma.galleryItem.deleteMany({ where: { id: { in: stock.map((i) => i.id) } } }),
    prisma.galleryItem.createMany({
      data: starters
        .filter((s) => !s.inGallery)
        .map(({ imageId, caption }, i) => ({
          imageId,
          caption,
          sortOrder: first + i,
        })),
    }),
  ]);
  return stock.length;
}
