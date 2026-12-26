import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin";
import { BANNER_PAGES, getBanner, seedBanners, type BannerPage } from "@/lib/banners";
import { imageUrl } from "@/lib/images";
import { prisma } from "@/lib/prisma";
import { BannerManager } from "./banner-manager";

export default async function BannersPage() {
  if (!(await getAdmin())) redirect("/auth/login");
  await seedBanners();
  const [slides, pages] = await Promise.all([
    prisma.heroSlide.findMany({
      orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
      include: { image: true },
    }),
    Promise.all(
      (Object.keys(BANNER_PAGES) as BannerPage[]).map(async (page) => ({
        page,
        label: BANNER_PAGES[page].label,
        path: BANNER_PAGES[page].path,
        image: await getBanner(page),
      })),
    ),
  ]);
  return (
    <BannerManager
      pages={pages}
      slides={slides.map((s) => ({
        id: s.id,
        title: s.title,
        text: s.text,
        published: s.published,
        image: imageUrl(s.image.key),
      }))}
    />
  );
}
