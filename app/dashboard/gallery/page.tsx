import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin";
import { seedGallery } from "@/lib/gallery";
import { imageUrl } from "@/lib/images";
import { prisma } from "@/lib/prisma";
import { GalleryManager } from "./gallery-manager";

export default async function GalleryPage() {
  if (!(await getAdmin())) redirect("/auth/login");
  await seedGallery();
  const items = await prisma.galleryItem.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    include: { image: true },
  });
  return (
    <GalleryManager
      photos={items.map((i) => ({
        id: i.id,
        src: imageUrl(i.image.key),
        caption: i.caption,
        published: i.published,
      }))}
    />
  );
}
