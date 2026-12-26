"use client";

// app/products/products-view.tsx
// Kings Life SARL — Products Page. Each card opens /products/<id>.

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import type { Product } from "@/lib/products";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// ── Product Card ──────────────────────────────────────────────────

function ProductCard({
  product,
  delay,
}: {
  product: Product;
  delay: number;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <FadeIn delay={delay}>
      <motion.div
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        whileHover={{ y: -6 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.28, ease: EASE }}
        className="relative rounded-3xl overflow-hidden cursor-pointer"
        style={{
          boxShadow: hovered
            ? "0 24px 56px rgba(13,59,30,0.22)"
            : "0 4px 20px rgba(13,59,30,0.08)",
          transition: "box-shadow 0.3s ease",
        }}
      >
        <Link
          href={`/products/${product.slug}`}
          className="relative block h-64 overflow-hidden"
        >
          {/* Image */}
          {product.image ? (
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
              animate={{ scale: hovered ? 1.08 : 1 }}
              transition={{ duration: 0.55, ease: EASE }}
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-[var(--color-primary-100)] pb-16 text-6xl">
              {product.emoji}
            </div>
          )}

          {/* Overlay */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: hovered
                ? "linear-gradient(to top, rgba(7,29,14,0.97) 0%, rgba(7,29,14,0.65) 55%, rgba(0,0,0,0.15) 100%)"
                : "linear-gradient(to top, rgba(7,29,14,0.82) 0%, rgba(7,29,14,0.3) 55%, rgba(0,0,0,0.04) 100%)",
            }}
            transition={{ duration: 0.35 }}
          />

          {/* Badge */}
          <div className="absolute top-3 left-3 flex gap-1.5">
            {product.badge && (
              <span
                className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full text-white"
                style={{ background: "var(--gradient-primary)" }}
              >
                {product.badge}
              </span>
            )}
            {product.media.some((m) => m.video) && (
              <span className="rounded-full bg-black/70 px-2.5 py-1 text-[10px] font-semibold text-white">
                ▶ Video
              </span>
            )}
          </div>

          {/* Category pill */}
          <div className="absolute top-3 right-3">
            <span
              className="text-[10px] font-semibold px-2.5 py-1 rounded-full text-white/90"
              style={{
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(6px)",
                border: "1px solid rgba(255,255,255,0.2)",
              }}
            >
              {product.emoji} {product.categoryLabel}
            </span>
          </div>

          {/* Text overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-5">
            <h3 className="font-extrabold text-white text-base leading-snug">
              {product.name}
            </h3>
            <p className="text-white/65 text-xs mt-0.5 italic">
              {product.tagline}
            </p>

            {/* Variants — fade in on hover */}
            <motion.div
              className="flex flex-wrap gap-1.5 mt-3"
              animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
              transition={{ duration: 0.28 }}
            >
              {product.variants.slice(0, 3).map((v) => (
                <span
                  key={v}
                  className="text-[10px] font-semibold px-2 py-0.5 rounded-full text-white/85"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "1px solid rgba(255,255,255,0.2)",
                  }}
                >
                  {v}
                </span>
              ))}
            </motion.div>

            {/* CTA button */}
            <motion.div
              animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
              transition={{ duration: 0.28, delay: 0.06 }}
              className="mt-3"
            >
              <span
                className="inline-flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-xl text-white"
                style={{ background: "var(--gradient-primary)" }}
              >
                View details
                <svg
                  width="12"
                  height="12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </span>
            </motion.div>
          </div>
        </Link>
      </motion.div>
    </FadeIn>
  );
}

// ── Page ──────────────────────────────────────────────────────────

export function ProductsView({
  products,
  initialCategory = "all",
}: {
  products: Product[];
  initialCategory?: string;
}) {
  // Only categories that have something to show
  const categories = [
    { key: "all", label: "All Products", emoji: "🌿" },
    ...new Map(
      products.map((p) => [
        p.category,
        { key: p.category, label: p.categoryLabel, emoji: p.emoji },
      ]),
    ).values(),
  ];
  const [activeCategory, setActiveCategory] = useState(
    categories.some((c) => c.key === initialCategory) ? initialCategory : "all",
  );
  const [search, setSearch] = useState("");

  const filtered = products.filter((p) => {
    const matchCat = activeCategory === "all" || p.category === activeCategory;
    const matchSearch =
      search.trim() === "" ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.description.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchSearch;
  });

  return (
    <main
      className="overflow-x-hidden min-h-screen"
      style={{ background: "var(--color-primary-50)" }}
    >
      {/* ── Sticky search + filter bar ── */}
      <div
        className="sticky top-16 z-20 border-b"
        style={{
          background: "rgba(255,255,255,0.97)",
          backdropFilter: "blur(12px)",
          borderColor: "var(--color-primary-100)",
        }}
      >
        <div className="w-full px-4 sm:px-6 py-4 space-y-3">
          {/* Search input */}
          <div className="relative max-w-xl">
            <span
              className="absolute left-4 top-1/2 -translate-y-1/2 text-base pointer-events-none"
              style={{ color: "var(--color-primary-400)" }}
            >
              🔍
            </span>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products — chicken, plantain, seedlings..."
              className="w-full rounded-2xl pl-10 pr-10 py-2.5 text-sm outline-none transition-all"
              style={{
                border: "1.5px solid var(--color-primary-200)",
                color: "var(--color-primary-900)",
                background: "var(--color-primary-50)",
              }}
              onFocus={(e) =>
                (e.currentTarget.style.borderColor = "var(--color-primary-500)")
              }
              onBlur={(e) =>
                (e.currentTarget.style.borderColor = "var(--color-primary-200)")
              }
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-bold px-2 py-0.5 rounded-full"
                style={{
                  color: "var(--color-primary-500)",
                  background: "var(--color-primary-100)",
                }}
              >
                ✕
              </button>
            )}
          </div>

          {/* Category pills */}
          <div
            className="flex gap-2 overflow-x-auto pb-1"
            style={{ scrollbarWidth: "none" }}
          >
            {categories.map((cat) => (
              <motion.button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                className="flex-shrink-0 flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-bold transition-all"
                style={
                  activeCategory === cat.key
                    ? { background: "var(--gradient-primary)", color: "white" }
                    : {
                        background: "var(--color-primary-50)",
                        color: "var(--color-primary-700)",
                        border: "1px solid var(--color-primary-200)",
                      }
                }
              >
                {cat.emoji} {cat.label}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* ── Products grid ── */}
      <section className="w-full px-4 sm:px-6 py-10">
        {/* Result count */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm" style={{ color: "var(--color-primary-600)" }}>
            <strong style={{ color: "var(--color-primary-900)" }}>
              {filtered.length}
            </strong>{" "}
            product{filtered.length !== 1 ? "s" : ""}
            {activeCategory !== "all" && (
              <>
                {" "}
                ·{" "}
                <strong style={{ color: "var(--color-primary-800)" }}>
                  {categories.find((c) => c.key === activeCategory)?.label}
                </strong>
              </>
            )}
          </p>
          {(activeCategory !== "all" || search) && (
            <button
              onClick={() => {
                setActiveCategory("all");
                setSearch("");
              }}
              className="text-xs font-bold underline"
              style={{ color: "var(--color-primary-500)" }}
            >
              Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-32">
            <div className="text-5xl mb-4">🌿</div>
            <p
              className="font-bold text-lg"
              style={{ color: "var(--color-primary-900)" }}
            >
              No products found
            </p>
            <p
              className="text-sm mt-1"
              style={{ color: "var(--color-primary-600)" }}
            >
              Try a different search or category
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product, i) => (
              <ProductCard
                key={product.slug}
                product={product}
                delay={i * 0.04}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── Bulk order banner ── */}
      <section className="w-full px-4 sm:px-6 pb-14">
        <FadeIn>
          <div
            className="rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 text-white relative overflow-hidden"
            style={{ background: "var(--gradient-hero)" }}
          >
            <div
              className="absolute inset-0 opacity-10"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 80% 50%, var(--color-primary-300) 0%, transparent 55%)",
              }}
            />
            <div className="relative z-10 flex-1 text-center md:text-left">
              <div className="text-4xl mb-3">🏭</div>
              <h3 className="font-extrabold text-2xl md:text-3xl mb-2">
                Need Bulk Orders?
              </h3>
              <p className="opacity-80 text-sm md:text-base max-w-md">
                We supply restaurants, hotels, food processors, and wholesalers
                across Yaoundé and beyond. Get in touch for custom pricing and
                delivery.
              </p>
            </div>
            <div className="relative z-10 flex flex-col gap-3 flex-shrink-0">
              <motion.div
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-bold text-sm bg-white shadow-lg"
                  style={{ color: "var(--color-primary-800)" }}
                >
                  Contact for Bulk
                  <svg
                    width="13"
                    height="13"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>
              <a
                href="tel:+237652220880"
                className="text-center text-sm font-semibold opacity-80 hover:opacity-100 transition-opacity"
              >
                📞 +237 652 220 880
              </a>
            </div>
          </div>
        </FadeIn>
      </section>
    </main>
  );
}

/** Opens the category in the address, e.g. /products?category=poultry */
export function ProductsFromLink({ products }: { products: Product[] }) {
  const category = useSearchParams().get("category") ?? "all";
  return <ProductsView key={category} products={products} initialCategory={category} />;
}
