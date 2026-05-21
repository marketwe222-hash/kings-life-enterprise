"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  ArrowRight,
  X,
  Phone,
  Mail,
  MapPin,
  Egg,
  Heart,
  ShieldCheck,
  Truck,
  Star,
  ChevronDown,
} from "lucide-react";
import { useState } from "react";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

// ── Poultry breeds / products ────────────────────────────────────────
const birds = [
  {
    id: "layers",
    name: "Laying Hens",
    breed: "ISA Brown & Lohmann",
    emoji: "🐔",
    image:
      "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=900&q=80&auto=format&fit=crop",
    tagline: "280+ eggs per year",
    description:
      "Our ISA Brown and Lohmann laying hens are raised in enriched environments, producing consistently large, nutritious eggs with deep golden yolks.",
    highlights: [
      "Free-range certified",
      "280–300 eggs/year per bird",
      "Rich golden yolks",
      "No growth hormones",
    ],
    price: "Available weekly",
    accent: "#b45309",
    accentLight: "#fef3c7",
  },
  {
    id: "broilers",
    name: "Broiler Chickens",
    breed: "Cobb 500 & Ross 308",
    emoji: "🍗",
    image:
      "https://images.unsplash.com/photo-1612170153139-6f881ff067e0?w=900&q=80&auto=format&fit=crop",
    tagline: "Market-ready in 6 weeks",
    description:
      "Fast-growing Cobb 500 broilers raised on organic feed with strict biosecurity. Superior feed conversion ratio means leaner, tastier meat.",
    highlights: [
      "Ready in 35–42 days",
      "Organic feed program",
      "Excellent FCR 1.6:1",
      "Live & dressed sales",
    ],
    price: "Available year-round",
    accent: "#dc2626",
    accentLight: "#fee2e2",
  },
  {
    id: "turkey",
    name: "Turkeys",
    breed: "British United & Nicholas",
    emoji: "🦃",
    image:
      "https://images.unsplash.com/photo-1574672280600-4accfa5b6f98?w=900&q=80&auto=format&fit=crop",
    tagline: "Premium festive birds",
    description:
      "Slow-grown Nicholas White turkeys for premium meat quality. Our turkeys roam outdoor paddocks and are finished on grain for exceptional flavour.",
    highlights: [
      "Pasture-raised",
      "Slow-grown 16–20 weeks",
      "Exceptional meat quality",
      "Seasonal & pre-order",
    ],
    price: "Seasonal orders",
    accent: "#7c3aed",
    accentLight: "#ede9fe",
  },
  {
    id: "guinea",
    name: "Guinea Fowl",
    breed: "Helmeted Guinea",
    emoji: "🐦",
    image:
      "https://images.unsplash.com/photo-1589652717521-10c0d092dea9?w=900&q=80&auto=format&fit=crop",
    tagline: "Gamey, lean, delicious",
    description:
      "Hardy Helmeted Guinea Fowl that thrive in Cameroon's climate. Lean, gamey meat popular in fine dining. Also sold live for backyard pest control.",
    highlights: [
      "Disease-hardy breed",
      "Low-fat, high-protein",
      "Pest control benefit",
      "Live & dressed sales",
    ],
    price: "Available monthly",
    accent: "#0d9488",
    accentLight: "#ccfbf1",
  },
  {
    id: "eggs",
    name: "Farm Eggs",
    breed: "Mixed-Flock Collection",
    emoji: "🥚",
    image:
      "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=900&q=80&auto=format&fit=crop",
    tagline: "Collected fresh daily",
    description:
      "Multi-breed egg collection from free-range hens. Brown, white and speckled eggs packed in trays of 30. Bulk orders welcome for restaurants and retailers.",
    highlights: [
      "Collected twice daily",
      "Graded by size",
      "Bulk tray orders",
      "Restaurant supply",
    ],
    price: "Daily availability",
    accent: "#ca8a04",
    accentLight: "#fefce8",
  },
  {
    id: "day-olds",
    name: "Day-Old Chicks",
    breed: "Vaccinated Starter Stock",
    emoji: "🐣",
    image:
      "https://images.unsplash.com/photo-1524824267900-2b50a6b19b1d?w=900&q=80&auto=format&fit=crop",
    tagline: "Vaccinated & certified",
    description:
      "Marek's & Newcastle vaccinated day-old chicks for broiler or layer operations. Sourced from certified hatcheries. Delivery available across Yaoundé.",
    highlights: [
      "Marek's vaccinated",
      "Newcastle vaccinated",
      "Certified hatchery",
      "Delivery available",
    ],
    price: "Pre-order required",
    accent: "#f97316",
    accentLight: "#ffedd5",
  },
];

// ── Services / consultation offerings ───────────────────────────────
const services = [
  {
    icon: Egg,
    title: "Flock Setup",
    description:
      "We help you design and build your poultry house from scratch — ventilation, feeders, drinkers, lighting and biosecurity planning.",
  },
  {
    icon: Heart,
    title: "Health & Nutrition",
    description:
      "Custom feed formulations and vaccination schedules tailored to your flock size and target market.",
  },
  {
    icon: ShieldCheck,
    title: "Biosecurity Audits",
    description:
      "On-site assessment of disease risks with a written biosecurity protocol to keep mortality under 2%.",
  },
  {
    icon: Truck,
    title: "Supply Chain",
    description:
      "We connect you with verified feed suppliers, equipment vendors, and wholesale buyers across Cameroon.",
  },
];

// ── Stats ────────────────────────────────────────────────────────────
const stats = [
  { value: "10,000+", label: "Birds in Production" },
  { value: "6", label: "Bird Varieties" },
  { value: "98%", label: "Survival Rate" },
  { value: "5 yrs", label: "Experience" },
];

// ── Testimonials ────────────────────────────────────────────────────
const testimonials = [
  {
    name: "Emmanuel N.",
    role: "Restaurant Owner, Yaoundé",
    quote:
      "Kings Life supplies our restaurant every week without fail. The broilers are consistently plump and the eggs have the most vivid yolks I've seen.",
    rating: 5,
  },
  {
    name: "Mama Céleste",
    role: "Market Trader, Obili",
    quote:
      "I've been buying their day-old chicks for two years. Mortality is almost zero and they grow fast. Best supplier in Yaoundé.",
    rating: 5,
  },
  {
    name: "Dr. Fouda J.",
    role: "Agri-investor",
    quote:
      "Their biosecurity consultation transformed my small farm. Went from 15% mortality to under 3% in one cycle.",
    rating: 5,
  },
];

// ── Bird card (wide landscape layout, alternating) ───────────────────
function BirdCard({
  bird,
  index,
  onExpand,
}: {
  bird: (typeof birds)[0];
  index: number;
  onExpand: (b: (typeof birds)[0]) => void;
}) {
  const [hovered, setHovered] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ delay: index * 0.07, duration: 0.65, ease: EASE }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onExpand(bird)}
      className="relative overflow-hidden rounded-2xl cursor-pointer group"
      style={{ minHeight: 220 }}
    >
      {/* Layout: image left or right alternating, text panel opposite */}
      <div
        className={`flex flex-col md:flex-row ${
          isEven ? "" : "md:flex-row-reverse"
        } h-full`}
      >
        {/* Image panel */}
        <div className="relative w-full md:w-3/5 h-56 md:h-64 overflow-hidden flex-shrink-0">
          <motion.img
            src={bird.image}
            alt={bird.name}
            className="w-full h-full object-cover"
            animate={{ scale: hovered ? 1.07 : 1 }}
            transition={{ duration: 0.65, ease: EASE }}
          />
          {/* Colour wash */}
          <motion.div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(to ${isEven ? "right" : "left"}, transparent 50%, ${bird.accent}30)`,
            }}
            animate={{ opacity: hovered ? 1 : 0 }}
            transition={{ duration: 0.4 }}
          />
          {/* Emoji badge */}
          <div className="absolute top-4 left-4 text-4xl drop-shadow-lg">
            {bird.emoji}
          </div>
          {/* Tagline pill */}
          <div className="absolute bottom-4 left-4">
            <span
              className="text-xs font-bold px-3 py-1 rounded-full text-white"
              style={{ background: bird.accent }}
            >
              {bird.tagline}
            </span>
          </div>
        </div>

        {/* Text panel */}
        <div
          className="flex flex-col justify-center p-6 md:p-8 bg-white flex-1 border border-gray-100"
          style={{
            borderRadius: isEven ? "0 1rem 1rem 0" : "1rem 0 0 1rem",
          }}
        >
          <div
            className="text-xs font-semibold tracking-widest uppercase mb-1"
            style={{ color: bird.accent }}
          >
            {bird.breed}
          </div>
          <h3
            className="text-2xl md:text-3xl font-bold mb-2"
            style={{ color: "var(--color-primary-900)" }}
          >
            {bird.name}
          </h3>
          <p className="text-gray-500 text-sm mb-4 leading-relaxed line-clamp-2">
            {bird.description}
          </p>

          {/* Highlights — 2-col grid */}
          <div className="grid grid-cols-2 gap-x-4 gap-y-1 mb-5">
            {bird.highlights.map((h) => (
              <div
                key={h}
                className="flex items-center gap-1.5 text-xs text-gray-600"
              >
                <CheckCircle2
                  size={12}
                  style={{ color: bird.accent }}
                  className="flex-shrink-0"
                />
                {h}
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between">
            <span
              className="text-xs font-medium px-3 py-1 rounded-full"
              style={{ background: bird.accentLight, color: bird.accent }}
            >
              {bird.price}
            </span>
            <motion.button
              animate={{ x: hovered ? 4 : 0, opacity: hovered ? 1 : 0.5 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-1 text-sm font-semibold"
              style={{ color: bird.accent }}
            >
              Learn more <ArrowRight size={15} />
            </motion.button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── Detail Modal ────────────────────────────────────────────────────
function BirdModal({
  bird,
  onClose,
}: {
  bird: (typeof birds)[0] | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {bird && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          <motion.div
            className="relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl"
            initial={{ scale: 0.88, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 30 }}
            transition={{ duration: 0.45, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Hero */}
            <div className="relative h-64">
              <img
                src={bird.image}
                alt={bird.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />
              <button
                onClick={onClose}
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
              >
                <X size={18} />
              </button>
              <div className="absolute bottom-5 left-6">
                <span className="text-4xl">{bird.emoji}</span>
                <p className="text-xs text-white/70 mt-1 uppercase tracking-wider">
                  {bird.breed}
                </p>
                <h2 className="text-3xl font-bold text-white">{bird.name}</h2>
              </div>
            </div>

            {/* Body */}
            <div className="bg-white p-8">
              <p className="text-gray-600 mb-6 leading-relaxed">
                {bird.description}
              </p>

              <h4
                className="text-xs font-bold uppercase tracking-widest mb-3"
                style={{ color: bird.accent }}
              >
                What's included
              </h4>
              <ul className="grid grid-cols-2 gap-2 mb-8">
                {bird.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-center gap-2 text-sm text-gray-700"
                  >
                    <CheckCircle2 size={16} style={{ color: bird.accent }} />
                    {h}
                  </li>
                ))}
              </ul>

              <div className="flex gap-3">
                <a
                  href="#order"
                  onClick={onClose}
                  className="flex-1 py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 shadow-lg text-sm"
                  style={{
                    background: `linear-gradient(135deg, ${bird.accent}, #0d3b1e)`,
                  }}
                >
                  Order {bird.name} <ArrowRight size={16} />
                </a>
                <a
                  href="tel:+237652220880"
                  className="px-6 py-4 rounded-xl font-semibold border text-sm flex items-center gap-2"
                  style={{
                    borderColor: bird.accent,
                    color: bird.accent,
                  }}
                >
                  <Phone size={16} /> Call Us
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Main Page ────────────────────────────────────────────────────────
export default function PoultryPage() {
  const [activeBird, setActiveBird] = useState<(typeof birds)[0] | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "",
    quantity: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ── Hero ─────────────────────────────────────────────────── */}
      <section
        className="relative h-[70vh] min-h-[560px] flex items-end justify-start overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=1600&q=80&auto=format&fit=crop')",
          backgroundSize: "cover",
          backgroundPosition: "center 40%",
        }}
      >
        {/* Layered overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />

        <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pb-16 w-full">
          <motion.div
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="max-w-2xl"
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="inline-block px-4 py-2 rounded-full text-xs font-semibold uppercase tracking-widest mb-5 text-white"
              style={{ background: "var(--gradient-primary)" }}
            >
              🐔 Poultry Farming
            </motion.span>

            <h1 className="text-5xl md:text-7xl font-black leading-none text-white mb-5 tracking-tight">
              Raised Right.
              <br />
              <span style={{ color: "#fbbf24" }}>Sold Fresh.</span>
            </h1>

            <p className="text-lg text-white/80 mb-8 leading-relaxed max-w-xl">
              Premium free-range birds, fresh eggs, and day-old chicks from
              Yaoundé's most trusted poultry farm. Supplied to homes,
              restaurants and wholesalers across Cameroon.
            </p>

            <div className="flex flex-wrap gap-4">
              <motion.a
                href="#birds"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-xl font-bold text-white shadow-xl text-sm"
                style={{ background: "var(--gradient-primary)" }}
              >
                See Our Birds
              </motion.a>
              <motion.a
                href="#order"
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.97 }}
                className="px-8 py-4 rounded-xl font-bold text-white shadow-xl text-sm border-2 border-white/30 backdrop-blur-sm bg-white/10"
              >
                Place an Order
              </motion.a>
            </div>
          </motion.div>
        </div>

        {/* Scroll cue */}
        <motion.div
          className="absolute bottom-6 right-8 flex flex-col items-center gap-1 text-white/50 z-10"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-[10px] uppercase tracking-widest">Scroll</span>
          <ChevronDown size={16} />
        </motion.div>
      </section>

      {/* ── Stats bar ────────────────────────────────────────────── */}
      <section
        style={{ background: "var(--color-primary-900)" }}
        className="py-10"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center text-white">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <div
                  className="text-3xl md:text-4xl font-black mb-1"
                  style={{ color: "#fbbf24" }}
                >
                  {s.value}
                </div>
                <div className="text-xs uppercase tracking-wider text-white/70">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Birds — alternating landscape cards ──────────────────── */}
      <section id="birds" className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            className="mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: "var(--color-accent)" }}
            >
              What we raise & sell
            </p>
            <h2
              className="text-4xl md:text-5xl font-black"
              style={{ color: "var(--color-primary-900)" }}
            >
              Our Birds & Products
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl">
              Click any card to learn more and place an order.
            </p>
          </motion.div>

          <div className="space-y-5">
            {birds.map((bird, i) => (
              <BirdCard
                key={bird.id}
                bird={bird}
                index={i}
                onExpand={setActiveBird}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Modal ────────────────────────────────────────────────── */}
      <BirdModal bird={activeBird} onClose={() => setActiveBird(null)} />

      {/* ── Services / Consultation ───────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: "var(--color-accent)" }}
            >
              Expert support
            </p>
            <h2
              className="text-4xl font-black"
              style={{ color: "var(--color-primary-900)" }}
            >
              Poultry Consultation Services
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl mx-auto">
              Whether you're starting out or scaling up, our team helps you
              build a profitable, disease-free flock.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -6 }}
                className="rounded-2xl p-6 border"
                style={{
                  borderColor: "var(--color-primary-100)",
                  background: "var(--color-primary-50)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  <svc.icon size={22} className="text-white" />
                </div>
                <h3
                  className="font-bold text-lg mb-2"
                  style={{ color: "var(--color-primary-900)" }}
                >
                  {svc.title}
                </h3>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {svc.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────────── */}
      <section
        className="py-20"
        style={{ background: "var(--gradient-primary)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center text-white mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p className="text-xs uppercase tracking-widest mb-3 text-white/60">
              What clients say
            </p>
            <h2 className="text-4xl font-black">Trusted by Farmers & Buyers</h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <motion.div
                key={t.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12, duration: 0.5 }}
                className="rounded-2xl p-6 bg-white/10 backdrop-blur-sm border border-white/15"
              >
                <div className="flex gap-1 mb-4">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star
                      key={j}
                      size={14}
                      fill="#fbbf24"
                      className="text-yellow-400"
                    />
                  ))}
                </div>
                <p className="text-white/90 text-sm leading-relaxed mb-5 italic">
                  "{t.quote}"
                </p>
                <div>
                  <p className="text-white font-semibold text-sm">{t.name}</p>
                  <p className="text-white/55 text-xs">{t.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Order / Contact form ─────────────────────────────────── */}
      <section id="order" className="py-24 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <p
              className="text-xs font-bold uppercase tracking-widest mb-3"
              style={{ color: "var(--color-accent)" }}
            >
              Get in touch
            </p>
            <h2
              className="text-4xl font-black"
              style={{ color: "var(--color-primary-900)" }}
            >
              Place Your Order
            </h2>
            <p className="text-gray-500 mt-3">
              We respond within 24 hours. Bulk orders get priority delivery.
            </p>
          </motion.div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white rounded-3xl p-12 text-center shadow-lg border"
                style={{ borderColor: "var(--color-primary-200)" }}
              >
                <div className="text-6xl mb-4">🐔</div>
                <h3
                  className="text-2xl font-black mb-2"
                  style={{ color: "var(--color-primary-900)" }}
                >
                  Order Received!
                </h3>
                <p className="text-gray-500">
                  Thank you! Our team will contact you within 24 hours to
                  confirm your order.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-6 text-sm underline text-gray-400"
                >
                  Submit another order
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white rounded-3xl p-8 shadow-lg border"
                style={{ borderColor: "var(--color-primary-200)" }}
              >
                <div className="grid md:grid-cols-2 gap-5 mb-5">
                  <div>
                    <label
                      className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                      style={{ color: "var(--color-primary-900)" }}
                    >
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Your full name"
                      className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                      style={{ borderColor: "var(--color-primary-200)" }}
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  </div>
                  <div>
                    <label
                      className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                      style={{ color: "var(--color-primary-900)" }}
                    >
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+237 6XX XXX XXX"
                      className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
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
                    className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: "var(--color-primary-900)" }}
                  >
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="your@email.com"
                    className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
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
                      className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                      style={{ color: "var(--color-primary-900)" }}
                    >
                      Interested In
                    </label>
                    <select
                      className="w-full px-4 py-3 rounded-xl border text-sm bg-white focus:outline-none focus:ring-2 focus:ring-green-400"
                      style={{ borderColor: "var(--color-primary-200)" }}
                      value={formData.interest}
                      onChange={(e) =>
                        setFormData({ ...formData, interest: e.target.value })
                      }
                    >
                      <option value="">Select a product</option>
                      {birds.map((b) => (
                        <option key={b.id} value={b.name}>
                          {b.emoji} {b.name}
                        </option>
                      ))}
                      <option value="consultation">
                        Consultation Services
                      </option>
                    </select>
                  </div>
                  <div>
                    <label
                      className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                      style={{ color: "var(--color-primary-900)" }}
                    >
                      Quantity / Scale
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. 500 broilers, 10 trays eggs"
                      className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                      style={{ borderColor: "var(--color-primary-200)" }}
                      value={formData.quantity}
                      onChange={(e) =>
                        setFormData({ ...formData, quantity: e.target.value })
                      }
                    />
                  </div>
                </div>

                <div className="mb-7">
                  <label
                    className="block text-xs font-semibold mb-2 uppercase tracking-wider"
                    style={{ color: "var(--color-primary-900)" }}
                  >
                    Additional Details
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Delivery location, schedule, special requirements…"
                    className="w-full px-4 py-3 rounded-xl border text-sm focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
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
                  className="w-full py-4 rounded-xl font-black text-white shadow-lg text-base"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  Submit Order Request 🐔
                </motion.button>

                <div className="mt-6 flex flex-wrap justify-center gap-6 text-xs text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Phone size={13} /> +237 652 220 880
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Mail size={13} /> kingslifeenterpriseltd@gmail.com
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin size={13} /> Obili, Yaoundé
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
