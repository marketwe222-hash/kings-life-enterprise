import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin";
import { seedProducts } from "@/lib/catalogue";
import { imageUrl } from "@/lib/images";
import { prisma } from "@/lib/prisma";
import { ProductList } from "./product-list";

export default async function ProductsPage() {
  if (!(await getAdmin())) redirect("/auth/login");
  await seedProducts();
  const products = await prisma.product.findMany({
    orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }],
    include: { category: true, image: true },
  });
  return (
    <ProductList
      products={products.map((p) => ({
        id: p.id,
        slug: p.slug,
        name: p.name,
        category: p.category.name,
        published: p.published,
        image: p.image ? imageUrl(p.image.key) : null,
      }))}
    />
  );
}
