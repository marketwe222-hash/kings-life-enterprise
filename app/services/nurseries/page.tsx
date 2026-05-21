"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  X,
  Phone,
  Mail,
  MapPin,
  Sprout,
  Droplets,
  Sun,
  Wind,
  PackageCheck,
  Truck,
  Star,
  ChevronDown,
  Search,
} from "lucide-react";
import { useState, useMemo } from "react";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

// ── Plant categories ─────────────────────────────────────────────────
const CATEGORIES = [
  "All",
  "Fruit Trees",
  "Ornamentals",
  "Shade Trees",
  "Medicinal",
  "Hedging",
];

// ── Plant catalogue ──────────────────────────────────────────────────
const plants = [
  {
    id: "avocado",
    name: "Avocado",
    latin: "Persea americana",
    category: "Fruit Trees",
    emoji: "🥑",
    image:
      "https://images.unsplash.com/photo-1601039641847-7857b994d704?w=700&q=80&auto=format&fit=crop",
    tagline: "Hass & Fuerte varieties",
    description:
      "Grafted Hass and Fuerte avocado seedlings, 6–8 months old, ready for field planting. Produces fruit within 2–3 years of transplant.",
    care: { water: "Moderate", sun: "Full sun", growth: "Fast" },
    highlights: [
      "Grafted stock",
      "Fruit in 2–3 yrs",
      "Disease resistant",
      "Export quality",
    ],
    size: "tall", // tall card
    accent: "#3d7a2e",
    accentLight: "#e8f5e0",
    badge: "Best Seller",
  },
  {
    id: "hibiscus",
    name: "Hibiscus",
    latin: "Hibiscus rosa-sinensis",
    category: "Ornamentals",
    emoji: "🌺",
    image:
      "https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=700&q=80&auto=format&fit=crop",
    tagline: "Vivid year-round blooms",
    description:
      "Multi-coloured Hibiscus shrubs ideal for hedging, pot displays and garden borders. Low maintenance, thrives in tropical heat.",
    care: { water: "Low", sun: "Full sun", growth: "Medium" },
    highlights: [
      "Year-round blooms",
      "6 colour varieties",
      "Pot & ground",
      "Drought tolerant",
    ],
    size: "short",
    accent: "#be185d",
    accentLight: "#fce7f3",
    badge: null,
  },
  {
    id: "mango",
    name: "Mango",
    latin: "Mangifera indica",
    category: "Fruit Trees",
    emoji: "🥭",
    image:
      "https://images.unsplash.com/photo-1591073113125-e46713c829ed?w=700&q=80&auto=format&fit=crop",
    tagline: "Alphonso & Kent varieties",
    description:
      "Premium grafted mango seedlings with proven high-yield genetics. Suited to Cameroonian highland and lowland climates alike.",
    care: { water: "Moderate", sun: "Full sun", growth: "Medium" },
    highlights: [
      "Grafted seedlings",
      "High yield",
      "Dual climate",
      "3-yr fruiting",
    ],
    size: "short",
    accent: "#d97706",
    accentLight: "#fef3c7",
    badge: "Popular",
  },
  {
    id: "eucalyptus",
    name: "Eucalyptus",
    latin: "Eucalyptus grandis",
    category: "Shade Trees",
    emoji: "🌿",
    image:
      "https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=700&q=80&auto=format&fit=crop",
    tagline: "Fast-growing, aromatic",
    description:
      "Rapid-growing shade and timber tree widely used for windbreaks, reforestation and firewood. Reaches 5m in 18 months.",
    care: { water: "Low", sun: "Full sun", growth: "Very Fast" },
    highlights: [
      "18-month canopy",
      "Windbreak proven",
      "Timber & fuel",
      "Bulk pricing",
    ],
    size: "tall",
    accent: "#0d9488",
    accentLight: "#ccfbf1",
    badge: "Bulk Available",
  },
  {
    id: "moringa",
    name: "Moringa",
    latin: "Moringa oleifera",
    category: "Medicinal",
    emoji: "🌱",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&q=80&auto=format&fit=crop",
    tagline: "The miracle tree",
    description:
      "Superfood tree with edible leaves, pods and seeds. Exceptionally drought-tolerant. Used medicinally and as a nutritional supplement across Central Africa.",
    care: { water: "Very Low", sun: "Full sun", growth: "Fast" },
    highlights: [
      "Drought tolerant",
      "Edible & medicinal",
      "Leaf powder export",
      "Year-round yield",
    ],
    size: "short",
    accent: "#65a30d",
    accentLight: "#f7fee7",
    badge: "Trending",
  },
  {
    id: "bougainvillea",
    name: "Bougainvillea",
    latin: "Bougainvillea spectabilis",
    category: "Hedging",
    emoji: "🌸",
    image:
      "https://images.unsplash.com/photo-1596133894082-a1b03e06e58d?w=700&q=80&auto=format&fit=crop",
    tagline: "Vibrant security hedging",
    description:
      "Dense thorned hedging plant with spectacular bracts in pink, purple and orange. Forms an impenetrable boundary while adding striking colour.",
    care: { water: "Low", sun: "Full sun", growth: "Fast" },
    highlights: [
      "Security hedging",
      "Drought hardy",
      "4 colour options",
      "Minimal pruning",
    ],
    size: "short",
    accent: "#9333ea",
    accentLight: "#f3e8ff",
    badge: null,
  },
  {
    id: "citrus",
    name: "Citrus Collection",
    latin: "Citrus sinensis / limon",
    category: "Fruit Trees",
    emoji: "🍊",
    image:
      "https://images.unsplash.com/photo-1547514701-42782101795e?w=700&q=80&auto=format&fit=crop",
    tagline: "Orange, lemon & lime",
    description:
      "Grafted citrus bundle — Valencia orange, Eureka lemon and Persian lime — all on vigorous rootstock suited to Yaoundé's elevation.",
    care: { water: "Moderate", sun: "Full sun", growth: "Medium" },
    highlights: [
      "Three-variety bundle",
      "Grafted rootstock",
      "2-yr fruiting",
      "Pot or ground",
    ],
    size: "tall",
    accent: "#ea580c",
    accentLight: "#fff7ed",
    badge: "Bundle Deal",
  },
  {
    id: "palm",
    name: "Ornamental Palm",
    latin: "Dypsis lutescens",
    category: "Ornamentals",
    emoji: "🌴",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80&auto=format&fit=crop",
    tagline: "Tropical elegance indoors & out",
    description:
      "Areca palms for indoor and outdoor tropical landscaping. Excellent air purifiers. Supplied in 20L pots ready for immediate display.",
    care: { water: "Moderate", sun: "Indirect to full", growth: "Slow" },
    highlights: [
      "Ready in 20L pots",
      "Air purifying",
      "Indoor suitable",
      "Long-lived",
    ],
    size: "short",
    accent: "#0891b2",
    accentLight: "#ecfeff",
    badge: null,
  },
];

// ── Process steps ─────────────────────────────────────────────────────
const process = [
  {
    icon: Sprout,
    step: "01",
    title: "Seed Selection",
    desc: "Only certified, high-germination seeds and cuttings from proven mother stock.",
  },
  {
    icon: Droplets,
    step: "02",
    title: "Propagation",
    desc: "Controlled germination beds with precise moisture, temperature and airflow monitoring.",
  },
  {
    icon: Sun,
    step: "03",
    title: "Nursery Growth",
    desc: "Seedlings grow in shade houses and progressively hardened to outdoor conditions.",
  },
  {
    icon: Wind,
    step: "04",
    title: "Hardening Off",
    desc: "A 2–4 week acclimatisation period before plants leave the nursery.",
  },
  {
    icon: PackageCheck,
    step: "05",
    title: "Quality Check",
    desc: "Every plant inspected for root health, pest signs and vigour before sale.",
  },
  {
    icon: Truck,
    step: "06",
    title: "Delivery",
    desc: "Careful packing and same-day delivery across Yaoundé and surrounds.",
  },
];

// ── Stats ─────────────────────────────────────────────────────────────
const stats = [
  { value: "200+", label: "Plant Species" },
  { value: "15,000", label: "Seedlings Ready" },
  { value: "98%", label: "Survival Rate" },
  { value: "Free", label: "Planting Advice" },
];

// ── Testimonials ──────────────────────────────────────────────────────
const testimonials = [
  {
    name: "Architect Brice M.",
    role: "Landscape designer, Yaoundé",
    quote:
      "I source all my client projects through Kings Life Nursery. The Bougainvillea and Areca palms are always in excellent condition — never a dead plant.",
    rating: 5,
  },
  {
    name: "Mme. Françoise T.",
    role: "Home gardener, Bastos",
    quote:
      "Bought 10 avocado seedlings six months ago. All survived, all growing beautifully. The team gave me a proper care guide too.",
    rating: 5,
  },
  {
    name: "Green Campus Initiative",
    role: "NGO, University of Yaoundé I",
    quote:
      "They supplied 500 Moringa and Eucalyptus seedlings for our reforestation drive. On time, healthy, well-packaged. Highly recommend.",
    rating: 5,
  },
];

// ── Care icon helper ─────────────────────────────────────────────────
function CareIcon({ type }: { type: string }) {
  if (type === "water") return <Droplets size={13} />;
  if (type === "sun") return <Sun size={13} />;
  return <Wind size={13} />;
}

// ── Plant Card (masonry-aware with tall/short sizes) ─────────────────
function PlantCard({
  plant,
  index,
  onExpand,
}: {
  plant: (typeof plants)[0];
  index: number;
  onExpand: (p: (typeof plants)[0]) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const isTall = plant.size === "tall";

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.06, duration: 0.6, ease: EASE }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onExpand(plant)}
      className="relative overflow-hidden rounded-3xl cursor-pointer"
      style={{ gridRow: isTall ? "span 2" : "span 1" }}
    >
      {/* Background image */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          height: isTall ? "100%" : "100%",
          minHeight: isTall ? 420 : 240,
        }}
      >
        <motion.img
          src={plant.image}
          alt={plant.name}
          className="w-full h-full object-cover"
          style={{ minHeight: isTall ? 420 : 240 }}
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ duration: 0.7, ease: EASE }}
        />

        {/* Gradient overlay — stronger at bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-black/5" />

        {/* Accent wash on hover */}
        <motion.div
          className="absolute inset-0"
          style={{
            background: `linear-gradient(to top, ${plant.accent}55 0%, transparent 55%)`,
          }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.4 }}
        />

        {/* Badge */}
        {plant.badge && (
          <div className="absolute top-4 right-4">
            <span
              className="text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full text-white"
              style={{ background: plant.accent }}
            >
              {plant.badge}
            </span>
          </div>
        )}

        {/* Emoji */}
        <div className="absolute top-4 left-4 text-3xl drop-shadow-lg">
          {plant.emoji}
        </div>

        {/* Bottom content */}
        <div className="absolute bottom-0 left-0 right-0 p-5">
          {/* Latin name — slides up on hover */}
          <motion.p
            className="text-xs text-white/60 italic mb-1"
            animate={{ opacity: hovered ? 1 : 0.5, y: hovered ? 0 : 4 }}
            transition={{ duration: 0.3 }}
          >
            {plant.latin}
          </motion.p>

          <h3 className="text-2xl font-black text-white mb-1 leading-tight">
            {plant.name}
          </h3>

          <motion.p
            className="text-xs font-semibold mb-3"
            style={{
              color: plant.accent === "#3d7a2e" ? "#86efac" : "#fde68a",
            }}
          >
            {plant.tagline}
          </motion.p>

          {/* Care badges — appear on hover */}
          <motion.div
            className="flex gap-2 mb-3"
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 8 }}
            transition={{ duration: 0.3, delay: hovered ? 0.05 : 0 }}
          >
            {Object.entries(plant.care).map(([key, val]) => (
              <span
                key={key}
                className="flex items-center gap-1 text-[10px] font-semibold px-2 py-1 rounded-full text-white backdrop-blur-sm"
                style={{ background: "rgba(0,0,0,0.4)" }}
              >
                <CareIcon type={key} /> {val}
              </span>
            ))}
          </motion.div>

          {/* CTA */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
            transition={{ duration: 0.3, delay: hovered ? 0.1 : 0 }}
          >
            <button
              className="flex items-center gap-1.5 text-xs font-bold px-4 py-2 rounded-full text-white"
              style={{ background: plant.accent }}
            >
              View Details <ArrowRight size={12} />
            </button>
          </motion.div>
        </div>

        {/* Shine */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "linear-gradient(135deg, rgba(255,255,255,0.07) 0%, transparent 50%)",
          }}
          animate={{ opacity: hovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        />
      </div>
    </motion.div>
  );
}

// ── Plant Modal ───────────────────────────────────────────────────────
function PlantModal({
  plant,
  onClose,
}: {
  plant: (typeof plants)[0] | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {plant && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
          <motion.div
            className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl"
            initial={{ scale: 0.88, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 30 }}
            transition={{ duration: 0.45, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Hero image */}
            <div className="relative h-60">
              <img
                src={plant.image}
                alt={plant.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
              >
                <X size={17} />
              </button>
              <div className="absolute bottom-5 left-5">
                <p className="text-white/60 text-xs italic mb-0.5">
                  {plant.latin}
                </p>
                <h2 className="text-3xl font-black text-white">{plant.name}</h2>
              </div>
              <div className="absolute bottom-5 right-5 text-4xl">
                {plant.emoji}
              </div>
            </div>

            {/* Body */}
            <div className="bg-white p-7">
              {/* Care row */}
              <div className="flex gap-3 mb-5">
                {Object.entries(plant.care).map(([key, val]) => (
                  <div
                    key={key}
                    className="flex-1 flex flex-col items-center gap-1 py-2 rounded-xl text-center"
                    style={{ background: plant.accentLight }}
                  >
                    <span style={{ color: plant.accent }}>
                      <CareIcon type={key} />
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-gray-500 font-semibold">
                      {key}
                    </span>
                    <span
                      className="text-xs font-bold"
                      style={{ color: plant.accent }}
                    >
                      {val}
                    </span>
                  </div>
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-5">
                {plant.description}
              </p>

              <h4
                className="text-[10px] font-bold uppercase tracking-widest mb-3"
                style={{ color: plant.accent }}
              >
                Highlights
              </h4>
              <ul className="grid grid-cols-2 gap-2 mb-6">
                {plant.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 text-sm text-gray-700"
                  >
                    <CheckCircle2 size={14} style={{ color: plant.accent }} />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex gap-3">
                <a
                  href="#enquire"
                  onClick={onClose}
                  className="flex-1 py-3.5 rounded-2xl font-bold text-white text-sm flex items-center justify-center gap-2 shadow-lg"
                  style={{
                    background: `linear-gradient(135deg, ${plant.accent}, #0d3b1e)`,
                  }}
                >
                  Enquire Now <ArrowRight size={15} />
                </a>
                <a
                  href="tel:+237652220880"
                  className="px-5 py-3.5 rounded-2xl font-bold border text-sm flex items-center gap-2"
                  style={{ borderColor: plant.accent, color: plant.accent }}
                >
                  <Phone size={15} />
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────
export default function NurseriesPage() {
  const [activePlant, setActivePlant] = useState<(typeof plants)[0] | null>(
    null,
  );
  const [activeCategory, setActiveCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    plant: "",
    qty: "",
    message: "",
  });

  const filtered = useMemo(() => {
    return plants.filter((p) => {
      const matchCat =
        activeCategory === "All" || p.category === activeCategory;
      const matchSearch =
        search === "" ||
        p.name.toLowerCase().includes(search.toLowerCase()) ||
        p.category.toLowerCase().includes(search.toLowerCase());
      return matchCat && matchSearch;
    });
  }, [activeCategory, search]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen" style={{ background: "#fafdf8" }}>
      {/* ── Split Hero ────────────────────────────────────────────── */}
      <section className="relative min-h-[90vh] flex flex-col lg:flex-row overflow-hidden">
        {/* Left — deep green text panel */}
        <div
          className="relative flex flex-col justify-center px-10 md:px-16 py-20 lg:py-0 lg:w-[45%] z-10"
          style={{ background: "var(--color-primary-900)" }}
        >
          {/* Botanical circle decoration */}
          <div
            className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 -translate-y-1/4 translate-x-1/4"
            style={{ background: "var(--gradient-primary)" }}
          />
          <div
            className="absolute bottom-0 left-0 w-48 h-48 rounded-full opacity-10 translate-y-1/4 -translate-x-1/4"
            style={{ background: "var(--color-primary-500)" }}
          />

          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <h1 className="text-5xl md:text-6xl xl:text-7xl font-black text-white leading-none mb-6 mt-8 tracking-tight">
              Where Every
              <br />
              <span style={{ color: "#86efac" }}>Plant</span>
              <br />
              Begins.
            </h1>

            <p className="text-white/70 text-base leading-relaxed mb-8 max-w-sm">
              Yaoundé's most trusted plant nursery. From grafted fruit trees to
              ornamental palms — we grow premium, healthy plants for home
              gardens, farms and commercial landscapes.
            </p>

            {/* Mini stats */}
            <div className="grid grid-cols-2 gap-4 mb-10">
              {stats.map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + i * 0.08, duration: 0.5 }}
                  className="rounded-2xl p-4"
                  style={{
                    background: "rgba(255,255,255,0.07)",
                    border: "1px solid rgba(255,255,255,0.1)",
                  }}
                >
                  <p className="text-2xl font-black text-white">{s.value}</p>
                  <p className="text-xs text-white/55 mt-0.5">{s.label}</p>
                </motion.div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              <motion.a
                href="#catalogue"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-7 py-3.5 rounded-2xl font-bold text-white shadow-xl text-sm"
                style={{ background: "var(--gradient-primary)" }}
              >
                Browse Plants
              </motion.a>
              <motion.a
                href="#enquire"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-7 py-3.5 rounded-2xl font-bold text-white text-sm border border-white/25 backdrop-blur-sm"
                style={{ background: "rgba(255,255,255,0.08)" }}
              >
                Get a Quote
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Right — full-bleed image mosaic */}
        <div className="relative lg:w-[55%] h-72 lg:h-auto overflow-hidden">
          <motion.img
            src="https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=1200&q=80&auto=format&fit=crop"
            alt="Nursery"
            className="w-full h-full object-cover"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 8, ease: "linear" }}
          />
          {/* Soft vignette on the left edge to blend into green panel */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, var(--color-primary-900) 0%, transparent 20%)",
            }}
          />
          {/* Bottom vignette */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />

          {/* Floating info pill */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.6 }}
            className="absolute bottom-8 right-8 rounded-2xl px-5 py-4 backdrop-blur-md border border-white/20 shadow-xl"
            style={{ background: "rgba(7,29,14,0.75)" }}
          >
            <p className="text-xs text-white/60 mb-0.5">Ready for pickup</p>
            <p className="text-xl font-black text-white">15,000+</p>
            <p className="text-xs" style={{ color: "#86efac" }}>
              healthy seedlings
            </p>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/30 z-10 hidden lg:flex"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <span className="text-[9px] uppercase tracking-widest">Explore</span>
          <ChevronDown size={14} />
        </motion.div>
      </section>

      {/* ── Catalogue ────────────────────────────────────────────── */}
      <section id="catalogue" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header + filters */}
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p
                  className="text-xs font-bold uppercase tracking-widest mb-2"
                  style={{ color: "var(--color-accent)" }}
                >
                  Plant Catalogue
                </p>
                <h2
                  className="text-4xl md:text-5xl font-black"
                  style={{ color: "var(--color-primary-900)" }}
                >
                  Find Your Plant
                </h2>
              </div>

              {/* Search */}
              <div className="relative">
                <Search
                  size={16}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  placeholder="Search plants…"
                  className="pl-10 pr-4 py-2.5 rounded-full border text-sm focus:outline-none focus:ring-2 focus:ring-green-400 w-56"
                  style={{ borderColor: "var(--color-primary-200)" }}
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            {/* Category pills */}
            <div className="flex flex-wrap gap-2 mt-6">
              {CATEGORIES.map((cat) => (
                <motion.button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-4 py-2 rounded-full text-sm font-semibold transition-colors"
                  style={
                    activeCategory === cat
                      ? {
                          background: "var(--gradient-primary)",
                          color: "white",
                        }
                      : {
                          background: "white",
                          color: "var(--color-primary-800)",
                          border: "1px solid var(--color-primary-200)",
                        }
                  }
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </motion.div>

          {/* Masonry-like auto-rows grid */}
          <div
            className="grid gap-4"
            style={{
              gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
              gridAutoRows: "220px",
              gridAutoFlow: "dense",
            }}
          >
            <AnimatePresence>
              {filtered.map((plant, i) => (
                <PlantCard
                  key={plant.id}
                  plant={plant}
                  index={i}
                  onExpand={setActivePlant}
                />
              ))}
            </AnimatePresence>

            {filtered.length === 0 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="col-span-full text-center py-20 text-gray-400"
              >
                <p className="text-4xl mb-3">🌿</p>
                <p className="text-lg font-semibold">No plants found</p>
                <p className="text-sm">Try a different search or category</p>
              </motion.div>
            )}
          </div>
        </div>
      </section>

      {/* ── Modal ────────────────────────────────────────────────── */}
      <PlantModal plant={activePlant} onClose={() => setActivePlant(null)} />

      {/* ── Process ──────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest mb-2"
              style={{ color: "var(--color-accent)" }}
            >
              From seed to sale
            </p>
            <h2
              className="text-4xl font-black"
              style={{ color: "var(--color-primary-900)" }}
            >
              How We Grow
            </h2>
          </motion.div>

          {/* Timeline-style process */}
          <div className="relative">
            {/* Connecting line */}
            <div
              className="hidden lg:block absolute top-8 left-0 right-0 h-px"
              style={{ background: "var(--color-primary-200)" }}
            />

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
              {process.map((item, i) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  className="text-center relative"
                >
                  {/* Circle on timeline */}
                  <div
                    className="w-16 h-16 mx-auto mb-5 rounded-full flex items-center justify-center relative z-10 border-4 border-white shadow-md"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    <item.icon size={24} className="text-white" />
                  </div>
                  <p
                    className="text-[10px] font-black uppercase tracking-widest mb-1"
                    style={{ color: "var(--color-accent)" }}
                  >
                    Step {item.step}
                  </p>
                  <h3
                    className="font-bold text-sm mb-2"
                    style={{ color: "var(--color-primary-900)" }}
                  >
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-500 leading-relaxed">
                    {item.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ─────────────────────────────────────────── */}
      <section className="py-20 px-6" style={{ background: "#f0faf2" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-12 text-center"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest mb-2"
              style={{ color: "var(--color-accent)" }}
            >
              Happy customers
            </p>
            <h2
              className="text-4xl font-black"
              style={{ color: "var(--color-primary-900)" }}
            >
              Gardens We've Helped Grow
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
                className="bg-white rounded-3xl p-7 shadow-sm border"
                style={{ borderColor: "var(--color-primary-100)" }}
              >
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      fill="#f59e0b"
                      className="text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-gray-600 text-sm leading-relaxed mb-5 italic">
                  "{t.quote}"
                </p>
                <div className="flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center text-white text-sm font-bold flex-shrink-0"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    {t.name[0]}
                  </div>
                  <div>
                    <p
                      className="font-bold text-sm"
                      style={{ color: "var(--color-primary-900)" }}
                    >
                      {t.name}
                    </p>
                    <p className="text-xs text-gray-400">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Enquiry form ──────────────────────────────────────────── */}
      <section id="enquire" className="py-24 px-6">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest mb-2"
              style={{ color: "var(--color-accent)" }}
            >
              Order & enquiries
            </p>
            <h2
              className="text-4xl font-black"
              style={{ color: "var(--color-primary-900)" }}
            >
              Order Your Plants
            </h2>
            <p className="text-gray-500 mt-3">
              Bulk and single orders welcome. Free delivery in Yaoundé for
              orders above 20 plants.
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl p-14 text-center shadow-lg border"
                style={{ borderColor: "var(--color-primary-200)" }}
              >
                <div className="text-6xl mb-4">🌱</div>
                <h3
                  className="text-2xl font-black mb-2"
                  style={{ color: "var(--color-primary-900)" }}
                >
                  Enquiry Received!
                </h3>
                <p className="text-gray-500 text-sm">
                  Thank you! We'll reach out within 24 hours to confirm
                  availability and arrange delivery.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-xs underline text-gray-400"
                >
                  Submit another enquiry
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl p-8 md:p-10 shadow-lg border"
                style={{ borderColor: "var(--color-primary-100)" }}
              >
                <div className="grid md:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label
                      className="block text-[11px] font-bold uppercase tracking-widest mb-2"
                      style={{ color: "var(--color-primary-900)" }}
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 rounded-2xl border text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                      style={{ borderColor: "var(--color-primary-200)" }}
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label
                      className="block text-[11px] font-bold uppercase tracking-widest mb-2"
                      style={{ color: "var(--color-primary-900)" }}
                    >
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+237 6XX XXX XXX"
                      className="w-full px-4 py-3 rounded-2xl border text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                      style={{ borderColor: "var(--color-primary-200)" }}
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="mb-5">
                  <label
                    className="block text-[11px] font-bold uppercase tracking-widest mb-2"
                    style={{ color: "var(--color-primary-900)" }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-2xl border text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                    style={{ borderColor: "var(--color-primary-200)" }}
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label
                      className="block text-[11px] font-bold uppercase tracking-widest mb-2"
                      style={{ color: "var(--color-primary-900)" }}
                    >
                      Plant of Interest
                    </label>
                    <select
                      className="w-full px-4 py-3 rounded-2xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-400"
                      style={{ borderColor: "var(--color-primary-200)" }}
                      value={formData.plant}
                      onChange={(e) =>
                        setFormData({ ...formData, plant: e.target.value })
                      }
                    >
                      <option value="">Select a plant</option>
                      {plants.map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.emoji} {p.name}
                        </option>
                      ))}
                      <option value="mixed">Mixed / Custom order</option>
                    </select>
                  </div>
                  <div>
                    <label
                      className="block text-[11px] font-bold uppercase tracking-widest mb-2"
                      style={{ color: "var(--color-primary-900)" }}
                    >
                      Quantity
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 50 seedlings, 10 pots"
                      className="w-full px-4 py-3 rounded-2xl border text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                      style={{ borderColor: "var(--color-primary-200)" }}
                      value={formData.qty}
                      onChange={(e) =>
                        setFormData({ ...formData, qty: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="mb-7">
                  <label
                    className="block text-[11px] font-bold uppercase tracking-widest mb-2"
                    style={{ color: "var(--color-primary-900)" }}
                  >
                    Notes / Delivery Details
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Delivery address, planting purpose, any special requests…"
                    className="w-full px-4 py-3 rounded-2xl border text-sm focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
                    style={{ borderColor: "var(--color-primary-200)" }}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                  />
                </div>

                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 rounded-2xl font-black text-white shadow-lg text-base"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  Send Enquiry 🌱
                </motion.button>

                <div className="mt-6 flex flex-wrap justify-center gap-6 text-xs text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Phone size={12} /> +237 652 220 880
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail size={12} /> kingslifeenterpriseltd@gmail.com
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={12} /> Obili, Yaoundé
                  </div>
                </div>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </section>
    </div>
  );
}
