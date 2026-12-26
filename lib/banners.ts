// lib/banners.ts — server only. The big photos at the top of the pages.
import { imageUrl } from "./images";
import { prisma } from "./prisma";

export type Slide = { id: string; image: string; title: string; text: string };

const SEEDED = "banners.seeded";

// What the site started with. Copied into the database the first time an
// admin opens Dashboard > Banners, and managed there from then on.
const SLIDES = [
  {
    key: "site/palm-nursery-rows.webp",
    title: "Modern Agriculture Solutions",
    text: "Innovative farming techniques for sustainable growth and maximum yield",
  },
  {
    key: "images/poultry.webp",
    title: "Professional Poultry Farming",
    text: "Expert consultation for profitable and sustainable poultry operations",
  },
  {
    key: "images/plantation.webp",
    title: "Oil & Plantation Management",
    text: "Maximize productivity with professional plantation consulting services",
  },
  {
    key: "site/palm-plantation-view.webp",
    title: "Sustainable Farming Practices",
    text: "Eco-friendly solutions for long-term agricultural success",
  },
];

export const BANNER_PAGES = {
  farm: { label: "Our Farm", path: "/farm", key: "site/oil-palms.webp" },
  poultry: {
    label: "Poultry",
    path: "/services/poultry",
    key: "photos/photo-1548550023-2bdb3c5beed7-1920.webp",
  },
  plantations: {
    label: "Plantations",
    path: "/services/plantations",
    key: "site/palm-plantation-view.webp",
  },
  nurseries: {
    label: "Nurseries",
    path: "/services/nurseries",
    key: "site/palm-nursery-green.webp",
  },
} as const;

export type BannerPage = keyof typeof BANNER_PAGES;

/** Slides of the homepage banner. Never empty. */
export async function getSlides(): Promise<Slide[]> {
  try {
    const rows = await prisma.heroSlide.findMany({
      where: { published: true },
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      include: { image: true },
    });
    if (rows.length > 0)
      return rows.map(({ id, title, text, image }) => ({
        id,
        title,
        text,
        image: imageUrl(image.key),
      }));
  } catch (err) {
    // The homepage must keep working if the database is unreachable.
    console.error("Could not load the banner:", err);
  }
  return SLIDES.map(({ key, title, text }) => ({
    id: key,
    title,
    text,
    image: imageUrl(key),
  }));
}

/** Address of the photo at the top of a page. */
export async function getBanner(page: BannerPage): Promise<string> {
  try {
    const row = await prisma.pageBanner.findUnique({
      where: { page },
      include: { image: true },
    });
    if (row) return imageUrl(row.image.key);
  } catch (err) {
    console.error(`Could not load the ${page} banner:`, err);
  }
  return imageUrl(BANNER_PAGES[page].key);
}

/** Copies the starter banners into the database, once. */
export async function seedBanners() {
  if (await prisma.setting.findUnique({ where: { key: SEEDED } })) return;
  const pages = Object.entries(BANNER_PAGES);
  const files = [
    ...SLIDES.map((s) => ({ key: s.key, alt: s.title })),
    ...pages.map(([, p]) => ({ key: p.key, alt: `${p.label} banner` })),
  ];
  await prisma.image.createMany({
    data: files.map((f) => ({ ...f, contentType: "image/webp", size: 0 })),
    skipDuplicates: true,
  });
  const images = await prisma.image.findMany({
    where: { key: { in: files.map((f) => f.key) } },
  });
  const idOf = (key: string) => images.find((i) => i.key === key)!.id;

  try {
    await prisma.$transaction([
      prisma.setting.create({ data: { key: SEEDED, value: "yes" } }),
      prisma.heroSlide.createMany({
        data: SLIDES.map(({ key, title, text }, sortOrder) => ({
          title,
          text,
          sortOrder,
          imageId: idOf(key),
        })),
      }),
      prisma.pageBanner.createMany({
        data: pages.map(([page, p]) => ({ page, imageId: idOf(p.key) })),
        skipDuplicates: true,
      }),
    ]);
  } catch (err) {
    // Someone else opened the page at the same moment and already did it.
    if ((err as { code?: string }).code !== "P2002") throw err;
  }
}
