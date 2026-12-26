import { notFound, redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin";
import { seedProducts } from "@/lib/catalogue";
import { toMedia } from "@/lib/media";
import { prisma } from "@/lib/prisma";
import { ProductEditor } from "./product-editor";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await getAdmin())) redirect("/auth/login");
  await seedProducts();
  const { id } = await params;
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: "asc" },
    select: { id: true, name: true },
  });
  if (id === "new")
    return <ProductEditor key="new" product={null} categories={categories} />;

  const p = await prisma.product.findUnique({
    where: { id },
    include: {
      image: true,
      media: { orderBy: { sortOrder: "asc" }, include: { image: true } },
    },
  });
  if (!p) notFound();
  return (
    <ProductEditor
      key={p.id}
      categories={categories}
      product={{
        id: p.id,
        slug: p.slug,
        name: p.name,
        tagline: p.tagline,
        description: p.description,
        categoryId: p.categoryId,
        badge: p.badge ?? "",
        unit: p.unit ?? "",
        minOrder: p.minOrder ?? "",
        variants: p.variants,
        published: p.published,
        media: p.media.length
          ? p.media.map((m) => toMedia(m.image))
          : p.image
            ? [toMedia(p.image)]
            : [],
      }}
    />
  );
}
