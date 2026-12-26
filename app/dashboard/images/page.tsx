import Link from "next/link";
import { redirect } from "next/navigation";
import { plainButton } from "@/components/dashboard/styles";
import { getAdmin } from "@/lib/admin";
import { toMedia } from "@/lib/media";
import { prisma } from "@/lib/prisma";
import { ImageLibrary } from "./image-library";

const PER_PAGE = 24;

export default async function ImagesPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  if (!(await getAdmin())) redirect("/auth/login");
  const total = await prisma.image.count();
  const pages = Math.max(1, Math.ceil(total / PER_PAGE));
  const wanted = Math.trunc(Number((await searchParams).page)) || 1;
  const page = Math.min(pages, Math.max(1, wanted));
  const images = await prisma.image.findMany({
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    skip: (page - 1) * PER_PAGE,
    take: PER_PAGE,
    include: {
      _count: { select: { products: true, productMedia: true, galleryItems: true, posts: true, postMedia: true, heroSlides: true, pageBanners: true } },
    },
  });

  return (
    <div className="space-y-6">
      <ImageLibrary
        total={total}
        images={images.map((i) => ({
          ...toMedia(i),
          info: [
            i.width && i.height ? `${i.width} × ${i.height}` : "",
            i.size > 1_048_576
              ? `${(i.size / 1_048_576).toFixed(1)} MB`
              : i.size
                ? `${Math.max(1, Math.round(i.size / 1024))} KB`
                : "",
          ]
            .filter(Boolean)
            .join(" · "),
          usedIn: [
            !i.key.startsWith("uploads/") && "Website pages",
            i._count.heroSlides + i._count.pageBanners > 0 && "Banners",
            i._count.galleryItems && "Gallery",
            i._count.posts + i._count.postMedia > 0 && "Blog",
            i._count.products + i._count.productMedia > 0 && "Products",
          ].filter((x): x is string => Boolean(x)),
        }))}
      />
      {pages > 1 && (
        <nav aria-label="Pages" className="flex items-center justify-center gap-3 text-sm text-[var(--color-text-muted)]">
          {page > 1 && <Link className={plainButton} href={`/dashboard/images?page=${page - 1}`}>Newer</Link>}
          Page {page} of {pages}
          {page < pages && <Link className={plainButton} href={`/dashboard/images?page=${page + 1}`}>Older</Link>}
        </nav>
      )}
    </div>
  );
}
