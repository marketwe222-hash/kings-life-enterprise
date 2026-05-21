"use client";

// app/products/page.tsx
// Kings Life Enterprise — Products Page (image cards + rich modal)

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";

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

// ── Types ─────────────────────────────────────────────────────────

type Product = {
  id: string;
  category: string;
  emoji: string;
  name: string;
  tagline: string;
  description: string;
  variants: string[];
  badge?: string;
  unit: string;
  minOrder: string;
  unsplashId: string;
};

// ── Data ──────────────────────────────────────────────────────────

const categories = [
  { key: "all", label: "All Products", emoji: "🌿" },
  { key: "poultry", label: "Poultry", emoji: "🐔" },
  { key: "plantations", label: "Plantain & Cassava", emoji: "🌾" },
  { key: "nurseries", label: "Seedlings", emoji: "🌱" },
  { key: "fertilizer", label: "Fertilizer", emoji: "♻️" },
  { key: "processed", label: "Processed Foods", emoji: "🧺" },
  { key: "consultancy", label: "Consultancy", emoji: "📋" },
];

const products: Product[] = [
  {
    id: "broiler-chicken",
    category: "poultry",
    emoji: "🐔",
    name: "Broiler Chickens",
    tagline: "Farm-fresh, organically raised",
    description:
      "Our broilers are raised free-range on organic feed with no growth hormones or antibiotics. Available live or dressed, delivered to your door or for farm pickup.",
    variants: ["Live Bird", "Dressed (whole)", "Cut parts"],
    badge: "Best Seller",
    unit: "Per bird",
    minOrder: "5 birds",
    unsplashId: "photo-1548550023-2bdb3c5beed7",
  },
  {
    id: "farm-eggs",
    category: "poultry",
    emoji: "🥚",
    name: "Free-Range Eggs",
    tagline: "Rich yolk, full nutrition",
    description:
      "Collected daily from our free-range layers. Deep golden yolks, superior taste and nutrition — no caging, no stress, no compromise.",
    variants: ["Tray of 30", "Crate of 360"],
    unit: "Per tray / crate",
    minOrder: "1 tray",
    unsplashId: "photo-1587486913049-53fc88980cfc",
  },
  {
    id: "day-old-chicks",
    category: "poultry",
    emoji: "🐣",
    name: "Day-Old Chicks",
    tagline: "Vaccinated & certified",
    description:
      "Healthy, vaccinated day-old chicks from high-performing parent stock. Ideal for small-scale farmers starting or expanding their poultry operations.",
    variants: ["Broiler chicks", "Layer chicks"],
    unit: "Per chick",
    minOrder: "50 chicks",
    unsplashId: "photo-1612170153139-6f881ff067e0",
  },
  {
    id: "plantain",
    category: "plantations",
    emoji: "🍌",
    name: "Fresh Plantains",
    tagline: "Sun-ripened from our plantation",
    description:
      "Harvested at peak ripeness from our chemical-free plantain groves. Available green (cooking) or semi-ripe. Bulk supply for households, restaurants, and traders.",
    variants: ["Green (cooking)", "Semi-ripe", "Mixed bunch"],
    badge: "Organic",
    unit: "Per bunch / kg",
    minOrder: "10 bunches",
    unsplashId: "photo-1528825871115-3581a5387919",
  },
  {
    id: "cassava",
    category: "plantations",
    emoji: "🥔",
    name: "Fresh Cassava",
    tagline: "Starchy, versatile, farm-direct",
    description:
      "Premium-quality cassava tubers grown on rich Cameroonian soil. Suitable for household cooking, food processing, and industrial starch production.",
    variants: ["Fresh tubers", "Processed chunks"],
    unit: "Per kg / sack",
    minOrder: "1 sack (50 kg)",
    unsplashId: "photo-1604335399105-a0c585fd81a1",
  },
  {
    id: "plantain-suckers",
    category: "nurseries",
    emoji: "🌿",
    name: "Plantain Suckers",
    tagline: "Certified, disease-free planting material",
    description:
      "High-yield, disease-resistant plantain suckers from our certified nursery. Supplied with planting guidance for optimal establishment.",
    variants: ["Sword suckers", "Water suckers", "Tissue culture"],
    badge: "Certified",
    unit: "Per sucker",
    minOrder: "20 suckers",
    unsplashId: "photo-1585559604959-2cb26c9e5f5a",
  },
  {
    id: "vegetable-seedlings",
    category: "nurseries",
    emoji: "🌱",
    name: "Vegetable Seedlings",
    tagline: "Healthy starts for your garden",
    description:
      "Robust seedlings of tomatoes, peppers, leafy greens, and more — germinated under controlled conditions for fast, healthy transplanting.",
    variants: ["Tomato", "Pepper", "Leafy greens", "Mixed tray"],
    unit: "Per tray / piece",
    minOrder: "1 tray (50 seedlings)",
    unsplashId: "photo-1416879595882-3373a0480b5b",
  },
  {
    id: "fruit-tree-saplings",
    category: "nurseries",
    emoji: "🌳",
    name: "Fruit Tree Saplings",
    tagline: "Invest in years of harvest",
    description:
      "Grafted and budded avocado, citrus, mango, and pawpaw saplings. Early-bearing varieties selected for Cameroonian climate and soil conditions.",
    variants: ["Avocado", "Citrus", "Mango", "Pawpaw"],
    unit: "Per sapling",
    minOrder: "5 saplings",
    unsplashId: "photo-1523348837708-15d4a09cfac2",
  },
  {
    id: "organic-compost",
    category: "fertilizer",
    emoji: "♻️",
    name: "Organic Compost",
    tagline: "Nature's best soil builder",
    description:
      "Rich, fully matured compost produced from our farm's organic waste. Improves soil structure, water retention, and microbial activity — zero chemicals.",
    variants: ["5 kg bag", "25 kg sack", "Bulk (per ton)"],
    badge: "Eco-Friendly",
    unit: "Per bag / sack",
    minOrder: "1 sack (25 kg)",
    unsplashId: "photo-1592419044706-39796d40f98c",
  },
  {
    id: "poultry-manure",
    category: "fertilizer",
    emoji: "🌾",
    name: "Processed Poultry Manure",
    tagline: "High-nitrogen organic fertilizer",
    description:
      "Dried, processed poultry manure — a natural, high-nitrogen fertilizer ideal for vegetable gardens, plantations, and smallholder farms.",
    variants: ["Dried granules", "Composted blend"],
    unit: "Per sack (50 kg)",
    minOrder: "2 sacks",
    unsplashId: "photo-1464226184884-fa280b87c399",
  },
  {
    id: "smoked-chicken",
    category: "processed",
    emoji: "🍗",
    name: "Smoked Chicken",
    tagline: "Traditional smoking, premium taste",
    description:
      "Our whole broilers smoked using traditional wood-smoking methods. Long shelf life, intense flavour — perfect for households and catering businesses.",
    variants: ["Whole bird", "Half bird", "Pieces"],
    unit: "Per bird / kg",
    minOrder: "3 birds",
    unsplashId: "photo-1598515214211-89d3c73ae83b",
  },
  {
    id: "cassava-flour",
    category: "processed",
    emoji: "🧺",
    name: "Cassava Flour",
    tagline: "Stone-ground, naturally gluten-free",
    description:
      "Fine-milled cassava flour processed on-farm for freshness. Ideal for baking, fufu, and local recipes. Gluten-free and naturally nutritious.",
    variants: ["1 kg pack", "5 kg bag", "25 kg sack"],
    badge: "New",
    unit: "Per pack / bag",
    minOrder: "5 × 1 kg packs",
    unsplashId: "photo-1574323347407-f5e1ad6d020b",
  },
  {
    id: "starter-consult",
    category: "consultancy",
    emoji: "📋",
    name: "Starter Farm Plan",
    tagline: "For new farmers getting started",
    description:
      "A full-day on-site visit + written farm plan covering layout, crop/livestock selection, budget, and first-season roadmap. Ideal for anyone starting a farm from scratch.",
    variants: ["On-site visit", "Remote (video call)"],
    unit: "Per engagement",
    minOrder: "1 session",
    unsplashId: "photo-1500382017468-9049fed747ef",
  },
  {
    id: "growth-consult",
    category: "consultancy",
    emoji: "📈",
    name: "Farm Growth Package",
    tagline: "Scale your existing operation",
    description:
      "3-month advisory retainer with monthly farm visits, performance reporting, market linkages, and access to our farmer network. Best for farms ready to scale.",
    variants: ["Monthly retainer", "Quarterly package"],
    badge: "Popular",
    unit: "Per month / quarter",
    minOrder: "1 month",
    unsplashId: "photo-1625246333195-78d9c38ad449",
  },
];

function unsplashUrl(id: string, w = 800) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;
}

// ── Inquiry Modal ─────────────────────────────────────────────────

function InquiryModal({
  product,
  onClose,
}: {
  product: Product;
  onClose: () => void;
}) {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    variant: product.variants[0],
    quantity: "",
    message: "",
  });
  const [sent, setSent] = useState(false);

  const field = (
    label: string,
    key: keyof typeof form,
    placeholder: string,
    type = "text",
    span2 = false,
  ) => (
    <div className={span2 ? "sm:col-span-2" : ""}>
      <label
        className="text-xs font-semibold block mb-1.5"
        style={{ color: "var(--color-primary-800)" }}
      >
        {label}
      </label>
      <input
        type={type}
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
        placeholder={placeholder}
        className="w-full rounded-xl px-4 py-2.5 text-sm outline-none transition-all"
        style={{
          border: "1.5px solid var(--color-primary-200)",
          color: "var(--color-primary-900)",
          background: "#fff",
        }}
        onFocus={(e) =>
          (e.currentTarget.style.borderColor = "var(--color-primary-500)")
        }
        onBlur={(e) =>
          (e.currentTarget.style.borderColor = "var(--color-primary-200)")
        }
      />
    </div>
  );

  return (
    <motion.div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Backdrop */}
      <motion.div
        className="absolute inset-0"
        style={{ background: "rgba(7,29,14,0.7)", backdropFilter: "blur(8px)" }}
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      />

      {/* Sheet */}
      <motion.div
        className="relative bg-white w-full sm:max-w-2xl sm:rounded-3xl rounded-t-3xl shadow-2xl overflow-hidden max-h-[96vh] flex flex-col"
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
      >
        {/* Image header */}
        <div className="relative h-60 sm:h-72 flex-shrink-0 overflow-hidden">
          <img
            src={unsplashUrl(product.unsplashId, 1200)}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(7,29,14,0.95) 0%, rgba(7,29,14,0.5) 50%, rgba(0,0,0,0.1) 100%)",
            }}
          />

          {/* Close btn */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center text-white text-lg font-bold transition-colors hover:bg-white/20"
            style={{
              background: "rgba(0,0,0,0.4)",
              backdropFilter: "blur(6px)",
            }}
          >
            ✕
          </button>

          {/* Badge */}
          {product.badge && (
            <div className="absolute top-4 left-4">
              <span
                className="text-[10px] font-extrabold uppercase tracking-widest px-3 py-1 rounded-full text-white"
                style={{ background: "var(--gradient-primary)" }}
              >
                {product.badge}
              </span>
            </div>
          )}

          {/* Title on image */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <p
              className="text-xs font-bold uppercase tracking-widest mb-1"
              style={{ color: "var(--color-primary-300)" }}
            >
              {categories.find((c) => c.key === product.category)?.emoji}{" "}
              {categories.find((c) => c.key === product.category)?.label}
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
              {product.name}
            </h2>
            <p className="text-sm text-white/65 mt-1 italic">
              {product.tagline}
            </p>
          </div>
        </div>

        {/* Body */}
        <div className="overflow-y-auto flex-1">
          {sent ? (
            <div className="p-10 text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                className="text-6xl mb-4"
              >
                ✅
              </motion.div>
              <h4
                className="font-extrabold text-xl mb-2"
                style={{ color: "var(--color-primary-900)" }}
              >
                Inquiry Sent!
              </h4>
              <p
                className="text-sm mb-6"
                style={{ color: "var(--color-primary-700)" }}
              >
                Our team will contact you within 24 hours at your provided
                number or email.
              </p>
              <button
                onClick={onClose}
                className="rounded-2xl px-8 py-3 text-sm font-bold text-white"
                style={{ background: "var(--gradient-primary)" }}
              >
                Done
              </button>
            </div>
          ) : (
            <div className="p-6 sm:p-8">
              {/* Description */}
              <p
                className="text-sm leading-relaxed mb-4"
                style={{ color: "var(--color-primary-700)" }}
              >
                {product.description}
              </p>

              {/* Variants */}
              <div className="flex flex-wrap gap-2 mb-5">
                {product.variants.map((v) => (
                  <span
                    key={v}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full"
                    style={{
                      background: "var(--color-primary-50)",
                      color: "var(--color-primary-700)",
                      border: "1px solid var(--color-primary-100)",
                    }}
                  >
                    {v}
                  </span>
                ))}
              </div>

              {/* Meta pills */}
              <div className="grid grid-cols-2 gap-3 mb-6">
                {[
                  { label: "Min. Order", value: product.minOrder },
                  { label: "Pricing Unit", value: product.unit },
                ].map((m) => (
                  <div
                    key={m.label}
                    className="rounded-2xl p-4 text-center"
                    style={{ background: "var(--color-primary-50)" }}
                  >
                    <p
                      className="text-[10px] uppercase tracking-widest font-bold mb-1"
                      style={{ color: "var(--color-primary-500)" }}
                    >
                      {m.label}
                    </p>
                    <p
                      className="font-extrabold text-sm"
                      style={{ color: "var(--color-primary-900)" }}
                    >
                      {m.value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="flex-1 h-px"
                  style={{ background: "var(--color-primary-100)" }}
                />
                <p
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "var(--color-primary-400)" }}
                >
                  Place Your Inquiry
                </p>
                <div
                  className="flex-1 h-px"
                  style={{ background: "var(--color-primary-100)" }}
                />
              </div>

              {/* Form */}
              <div className="grid sm:grid-cols-2 gap-4">
                {field("Full Name *", "name", "e.g. Marie Bello")}
                {field("Phone Number *", "phone", "+237 6XX XXX XXX", "tel")}
                {field(
                  "Email (optional)",
                  "email",
                  "you@example.com",
                  "email",
                  true,
                )}

                {/* Variant select */}
                <div>
                  <label
                    className="text-xs font-semibold block mb-1.5"
                    style={{ color: "var(--color-primary-800)" }}
                  >
                    Product Variant
                  </label>
                  <select
                    value={form.variant}
                    onChange={(e) =>
                      setForm({ ...form, variant: e.target.value })
                    }
                    className="w-full rounded-xl px-4 py-2.5 text-sm outline-none"
                    style={{
                      border: "1.5px solid var(--color-primary-200)",
                      color: "var(--color-primary-900)",
                      background: "#fff",
                    }}
                    onFocus={(e) =>
                      (e.currentTarget.style.borderColor =
                        "var(--color-primary-500)")
                    }
                    onBlur={(e) =>
                      (e.currentTarget.style.borderColor =
                        "var(--color-primary-200)")
                    }
                  >
                    {product.variants.map((v) => (
                      <option key={v} value={v}>
                        {v}
                      </option>
                    ))}
                  </select>
                </div>

                {field("Quantity", "quantity", `Min: ${product.minOrder}`)}

                {/* Textarea */}
                <div className="sm:col-span-2">
                  <label
                    className="text-xs font-semibold block mb-1.5"
                    style={{ color: "var(--color-primary-800)" }}
                  >
                    Additional Notes
                  </label>
                  <textarea
                    rows={3}
                    value={form.message}
                    onChange={(e) =>
                      setForm({ ...form, message: e.target.value })
                    }
                    placeholder="Delivery address, pickup date, special requests..."
                    className="w-full rounded-xl px-4 py-2.5 text-sm outline-none resize-none"
                    style={{
                      border: "1.5px solid var(--color-primary-200)",
                      color: "var(--color-primary-900)",
                      background: "#fff",
                    }}
                    onFocus={(e) =>
                      (e.currentTarget.style.borderColor =
                        "var(--color-primary-500)")
                    }
                    onBlur={(e) =>
                      (e.currentTarget.style.borderColor =
                        "var(--color-primary-200)")
                    }
                  />
                </div>
              </div>

              <motion.button
                whileHover={{ scale: 1.02, y: -1 }}
                whileTap={{ scale: 0.97 }}
                onClick={handleSubmit}
                disabled={!form.name || !form.phone}
                className="w-full rounded-2xl py-3.5 text-sm font-bold text-white mt-5 disabled:opacity-40 flex items-center justify-center gap-2"
                style={{ background: "var(--gradient-primary)" }}
              >
                Send Inquiry
                <svg
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </motion.button>

              <p
                className="text-xs text-center mt-3"
                style={{ color: "var(--color-primary-500)" }}
              >
                Or call us:{" "}
                <a href="tel:+237652220880" className="font-bold underline">
                  +237 652 220 880
                </a>
              </p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );

  function handleSubmit() {
    setSent(true);
  }
}

// ── Product Card ──────────────────────────────────────────────────

function ProductCard({
  product,
  delay,
  onOpen,
}: {
  product: Product;
  delay: number;
  onOpen: (p: Product) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <FadeIn delay={delay}>
      <motion.div
        onHoverStart={() => setHovered(true)}
        onHoverEnd={() => setHovered(false)}
        onClick={() => onOpen(product)}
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
        <div className="relative h-64 overflow-hidden">
          {/* Image */}
          <motion.img
            src={unsplashUrl(product.unsplashId)}
            alt={product.name}
            className="w-full h-full object-cover"
            animate={{ scale: hovered ? 1.08 : 1 }}
            transition={{ duration: 0.55, ease: EASE }}
          />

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
          {product.badge && (
            <div className="absolute top-3 left-3">
              <span
                className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-1 rounded-full text-white"
                style={{ background: "var(--gradient-primary)" }}
              >
                {product.badge}
              </span>
            </div>
          )}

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
              {categories.find((c) => c.key === product.category)?.emoji}{" "}
              {categories.find((c) => c.key === product.category)?.label}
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
                Inquire / Order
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
        </div>
      </motion.div>
    </FadeIn>
  );
}

// ── Page ──────────────────────────────────────────────────────────

export default function ProductsPage() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 space-y-3">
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
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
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
                key={product.id}
                product={product}
                delay={i * 0.04}
                onOpen={setActiveProduct}
              />
            ))}
          </div>
        )}
      </section>

      {/* ── Bulk order banner ── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 pb-14">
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

      {/* ── Modal ── */}
      <AnimatePresence>
        {activeProduct && (
          <InquiryModal
            product={activeProduct}
            onClose={() => setActiveProduct(null)}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
