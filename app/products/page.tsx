import type { Metadata } from "next";
import { Suspense } from "react";
import { getProducts } from "@/lib/catalogue";
import { ProductsFromLink, ProductsView } from "./products-view";

export const metadata: Metadata = {
  title: "Products | Kings Life SARL",
  description:
    "Poultry, eggs, plantain, cassava, seedlings, fertilizer and farm advice from Kings Life SARL in Yaoundé, Cameroon.",
};

// Saved copy, refreshed at once when an admin changes a product
export const revalidate = 300;

export default async function ProductsPage() {
  const products = await getProducts();
  return (
    <Suspense fallback={<ProductsView products={products} />}>
      <ProductsFromLink products={products} />
    </Suspense>
  );
}
