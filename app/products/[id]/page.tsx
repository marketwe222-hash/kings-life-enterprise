import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getProducts } from "@/lib/catalogue";
import { OrderForm } from "./order-form";

type Props = { params: Promise<{ id: string }> };

// Saved copy, refreshed at once when an admin changes a product
export const revalidate = 300;

export async function generateStaticParams() {
  return (await getProducts()).map(({ slug }) => ({ id: slug }));
}

const find = async (params: Props["params"]) => {
  const { id } = await params;
  return (await getProducts()).find((p) => p.slug === id);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const product = await find(params);
  if (!product) return {};
  return {
    title: `${product.name} | Kings Life SARL`,
    description: product.description,
    openGraph: {
      title: `${product.name} | Kings Life SARL`,
      description: product.tagline,
      images: product.image ? [product.image] : undefined,
    },
  };
}

export default async function ProductPage({ params }: Props) {
  const product = await find(params);
  if (!product) notFound();

  const products = await getProducts();
  // Same category first, then the rest, so there are always four
  const related = [
    ...products.filter((p) => p.category === product.category),
    ...products.filter((p) => p.category !== product.category),
  ]
    .filter((p) => p.slug !== product.slug)
    .slice(0, 4);

  return (
    <main className="min-h-screen bg-white">
      <nav aria-label="Breadcrumb" className="px-6 pt-6 text-sm text-[var(--color-primary-700)]">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li><Link href="/" className="hover:underline">Home</Link></li>
          <ChevronRight size={14} aria-hidden="true" />
          <li><Link href="/products" className="hover:underline">Products</Link></li>
          <ChevronRight size={14} aria-hidden="true" />
          <li aria-current="page" className="font-semibold text-[var(--color-primary-900)]">{product.name}</li>
        </ol>
      </nav>

      <div className="grid items-start gap-8 px-6 py-8 lg:grid-cols-2 lg:gap-14">
        <div className="relative overflow-hidden rounded-3xl bg-[var(--color-primary-50)] lg:sticky lg:top-32">
          {product.image ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={product.image}
              alt={product.name}
              className="aspect-[4/3] w-full object-cover lg:aspect-square lg:max-h-[calc(100vh-10rem)]"
            />
          ) : (
            <div className="flex aspect-[4/3] items-center justify-center text-8xl" aria-hidden="true">
              {product.emoji}
            </div>
          )}
          {product.badge && (
            <span className="absolute left-4 top-4 rounded-full bg-[var(--color-primary-700)] px-4 py-1.5 text-sm font-bold text-white">
              {product.badge}
            </span>
          )}
        </div>

        <div className="max-w-2xl">
          <p className="font-semibold text-[var(--color-primary-600)]">
            {product.emoji} {product.categoryLabel}
          </p>
          <h1 className="mt-2 text-4xl font-black leading-tight text-[var(--color-primary-900)] md:text-5xl">
            {product.name}
          </h1>
          <p className="mt-2 text-lg text-[var(--color-primary-700)]">{product.tagline}</p>
          <p className="mt-5 whitespace-pre-line text-lg leading-relaxed text-gray-700">{product.description}</p>

          <dl className="mt-7 grid grid-cols-2 gap-4">
            {[
              ["Minimum order", product.minOrder],
              ["Sold", product.unit],
            ].map(([label, value]) => value && (
              <div key={label} className="rounded-2xl bg-[var(--color-primary-50)] p-4">
                <dt className="text-sm text-[var(--color-primary-700)]">{label}</dt>
                <dd className="mt-0.5 text-lg font-bold text-[var(--color-primary-900)]">{value}</dd>
              </div>
            ))}
          </dl>

          <OrderForm
            name={product.name}
            variants={product.variants}
            minOrder={product.minOrder}
          />
        </div>
      </div>

      <section className="bg-[var(--color-primary-50)] px-6 py-14">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-2xl font-black text-[var(--color-primary-900)] md:text-3xl">
            You may also need
          </h2>
          <Link href="/products" className="font-bold text-[var(--color-primary-700)] hover:underline">
            See all products
          </Link>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {related.map((p) => (
            <li key={p.slug}>
              <Link
                href={`/products/${p.slug}`}
                className="group block overflow-hidden rounded-2xl bg-white shadow-sm transition-shadow hover:shadow-lg"
              >
                <div className="aspect-[4/3] overflow-hidden">
                  {p.image && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.image}
                      alt=""
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-[var(--color-primary-900)]">{p.name}</h3>
                  <p className="mt-0.5 text-sm text-gray-600">{p.tagline}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
