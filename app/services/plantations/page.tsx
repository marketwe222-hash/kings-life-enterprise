"use client";

import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import {
  Sprout,
  TrendingUp,
  Award,
  MapPin,
  Phone,
  Mail,
  CheckCircle2,
  Leaf,
  Sun,
  Droplet,
  ArrowRight,
  X,
} from "lucide-react";
import { useState } from "react";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

// ── Crops with real Unsplash images ──────────────────────────────────
const crops = [
  {
    name: "Plantain",
    icon: "🍌",
    image:
      "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=800&q=80&auto=format&fit=crop",
    tagline: "West Africa's staple crop",
    description: "Premium quality plantain from our organic farms",
    benefits: [
      "High yield varieties",
      "Disease resistant",
      "Year-round harvest",
    ],
    accent: "#f59e0b",
  },
  {
    name: "Cassava",
    icon: "🥔",
    image:
      "https://images.unsplash.com/photo-1596040033229-a9821ebd058d?w=800&q=80&auto=format&fit=crop",
    tagline: "Drought-resistant powerhouse",
    description: "Drought-resistant cassava for food and industrial use",
    benefits: ["Multiple varieties", "High starch content", "Long shelf life"],
    accent: "#d97706",
  },
  {
    name: "Maize",
    icon: "🌽",
    image:
      "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80&auto=format&fit=crop",
    tagline: "Golden grain, superior yield",
    description: "Hybrid maize varieties with superior yields",
    benefits: ["Fast growing", "High nutrition", "Market ready"],
    accent: "#eab308",
  },
  {
    name: "Cocoa",
    icon: "🍫",
    image:
      "https://images.unsplash.com/photo-1606312619070-d48b8c7b2f3e?w=800&q=80&auto=format&fit=crop",
    tagline: "Premium beans for export",
    description: "Premium cocoa beans for export and local processing",
    benefits: ["Fair trade certified", "Rich flavor", "Sustainable farming"],
    accent: "#92400e",
  },
  {
    name: "Palm Oil",
    icon: "🌴",
    image:
      "https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=800&q=80&auto=format&fit=crop",
    tagline: "Ethical, sustainable extraction",
    description: "Sustainable palm oil production",
    benefits: ["High oil content", "Organic methods", "Ethical sourcing"],
    accent: "#dc2626",
  },
  {
    name: "Vegetables",
    icon: "🥬",
    image:
      "https://images.unsplash.com/photo-1597362925123-77861d3fbac7?w=800&q=80&auto=format&fit=crop",
    tagline: "Fresh from field to table",
    description: "Fresh seasonal vegetables grown organically",
    benefits: ["Pesticide-free", "Daily harvest", "Local delivery"],
    accent: "#16a34a",
  },
];

// ── Process steps ───────────────────────────────────────────────────
const process = [
  {
    step: "01",
    title: "Land Preparation",
    description:
      "We prepare the soil using organic fertilizers and sustainable methods",
    icon: Sprout,
  },
  {
    step: "02",
    title: "Quality Seedlings",
    description: "Only certified, high-yield seedlings from our nursery",
    icon: Leaf,
  },
  {
    step: "03",
    title: "Smart Irrigation",
    description: "Water management systems for optimal growth",
    icon: Droplet,
  },
  {
    step: "04",
    title: "Organic Care",
    description: "Natural pest control and organic farming practices",
    icon: Sun,
  },
  {
    step: "05",
    title: "Harvest & Delivery",
    description: "Fresh produce delivered to your doorstep",
    icon: TrendingUp,
  },
];

// ── Stats ────────────────────────────────────────────────────────────
const stats = [
  { value: "50+", label: "Hectares Farmland" },
  { value: "15+", label: "Crop Varieties" },
  { value: "500+", label: "Happy Clients" },
  { value: "100%", label: "Organic Methods" },
];

// ── Crop Card ────────────────────────────────────────────────────────
function CropCard({
  crop,
  index,
  onExpand,
}: {
  crop: (typeof crops)[0];
  index: number;
  onExpand: (crop: (typeof crops)[0]) => void;
}) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.08, duration: 0.6, ease: EASE }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onExpand(crop)}
      className="relative overflow-hidden rounded-2xl cursor-pointer group"
      style={{ aspectRatio: "4/5" }}
    >
      {/* Background image */}
      <motion.img
        src={crop.image}
        alt={crop.name}
        className="absolute inset-0 w-full h-full object-cover"
        animate={{ scale: hovered ? 1.08 : 1 }}
        transition={{ duration: 0.7, ease: EASE }}
      />

      {/* Base gradient overlay — always visible */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-black/10" />

      {/* Hover accent overlay */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to top, ${crop.accent}55 0%, transparent 60%)`,
        }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      {/* Top badge */}
      <div className="absolute top-4 left-4 z-10">
        <motion.span
          className="inline-block text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm border border-white/20 text-white"
          style={{ background: "rgba(0,0,0,0.35)" }}
          animate={{ y: hovered ? -3 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {crop.tagline}
        </motion.span>
      </div>

      {/* Top-right icon */}
      <div className="absolute top-4 right-4 z-10 text-3xl">{crop.icon}</div>

      {/* Bottom content */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <motion.h3
          className="text-2xl font-bold text-white mb-1"
          animate={{ y: hovered ? -4 : 0 }}
          transition={{ duration: 0.3 }}
        >
          {crop.name}
        </motion.h3>

        <motion.p
          className="text-sm text-white/80 mb-3 leading-relaxed"
          animate={{ opacity: hovered ? 1 : 0.6, y: hovered ? 0 : 6 }}
          transition={{ duration: 0.35 }}
        >
          {crop.description}
        </motion.p>

        {/* Benefits — revealed on hover */}
        <motion.div
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 12 }}
          transition={{ duration: 0.35, delay: hovered ? 0.05 : 0 }}
          className="space-y-1 mb-4"
        >
          {crop.benefits.map((b) => (
            <div
              key={b}
              className="flex items-center gap-2 text-xs text-white/90"
            >
              <CheckCircle2 size={13} style={{ color: crop.accent }} />
              {b}
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.button
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
          transition={{ duration: 0.3, delay: hovered ? 0.1 : 0 }}
          className="flex items-center gap-2 text-sm font-semibold text-white px-4 py-2 rounded-lg"
          style={{ background: `${crop.accent}cc` }}
        >
          Order {crop.name} <ArrowRight size={14} />
        </motion.button>
      </div>

      {/* Shine effect on hover */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "linear-gradient(135deg, rgba(255,255,255,0.08) 0%, transparent 50%)",
        }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

// ── Expanded crop modal ───────────────────────────────────────────────
function CropModal({
  crop,
  onClose,
}: {
  crop: (typeof crops)[0] | null;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {crop && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            className="relative w-full max-w-2xl rounded-3xl overflow-hidden shadow-2xl"
            initial={{ scale: 0.88, y: 40 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 30 }}
            transition={{ duration: 0.45, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            {/* Hero image */}
            <div className="relative h-72">
              <img
                src={crop.image}
                alt={crop.name}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 h-9 w-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white hover:bg-black/60 transition-colors"
              >
                <X size={18} />
              </button>

              <div className="absolute bottom-5 left-6">
                <span className="text-4xl">{crop.icon}</span>
                <h2 className="text-4xl font-bold text-white mt-1">
                  {crop.name}
                </h2>
                <p className="text-sm text-white/75 mt-1">{crop.tagline}</p>
              </div>
            </div>

            {/* Body */}
            <div className="bg-white p-8">
              <p className="text-gray-700 text-lg mb-6">{crop.description}</p>

              <h4
                className="font-semibold text-sm uppercase tracking-wider mb-3"
                style={{ color: crop.accent }}
              >
                Key Benefits
              </h4>
              <ul className="space-y-2 mb-8">
                {crop.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-3 text-gray-700">
                    <CheckCircle2 size={18} style={{ color: crop.accent }} />
                    {b}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                onClick={onClose}
                className="w-full py-4 rounded-xl font-semibold text-white flex items-center justify-center gap-2 shadow-lg"
                style={{
                  background: `linear-gradient(135deg, ${crop.accent}, #0d3b1e)`,
                }}
              >
                Order {crop.name} Now <ArrowRight size={18} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Main page ─────────────────────────────────────────────────────────
export default function PlantationsPage() {
  const [activeCrop, setActiveCrop] = useState<(typeof crops)[0] | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    crop: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Thank you! We'll contact you soon.");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* ── Hero ────────────────────────────────────────────────── */}
      <section
        className="relative h-[65vh] min-h-[520px] flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1600&q=80')",
          backgroundSize: "cover",
          backgroundPosition: "center",
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/75 to-black/35" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-white">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <span
              className="inline-block px-4 py-2 rounded-full text-sm font-medium mb-4"
              style={{ background: "var(--gradient-primary)" }}
            >
              🌿 Our Plantations
            </span>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
              Sustainable Farming,
              <br />
              Fresh Produce
            </h1>
            <p className="text-xl text-gray-200 mb-8 max-w-2xl mx-auto">
              Kings Life Enterprise cultivates premium crops using organic
              methods in the heart of Yaoundé, Cameroon.
            </p>
            <div className="flex gap-4 justify-center">
              <motion.a
                href="#contact"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-xl font-semibold text-white shadow-lg"
                style={{ background: "var(--gradient-primary)" }}
              >
                Order Now
              </motion.a>
              <motion.a
                href="#crops"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-8 py-3 rounded-xl font-semibold bg-white text-gray-900 shadow-lg"
              >
                View Crops
              </motion.a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Stats bar ───────────────────────────────────────────── */}
      <section
        className="py-12"
        style={{ background: "var(--color-primary-900)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <div
                  className="text-4xl font-bold mb-2"
                  style={{ color: "var(--color-accent)" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm opacity-80">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Crops — immersive image cards ───────────────────────── */}
      <section id="crops" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-5xl font-bold mb-4"
              style={{ color: "var(--color-primary-900)" }}
            >
              What We Grow
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              Hover to explore each crop — click to order.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {crops.map((crop, i) => (
              <CropCard
                key={crop.name}
                crop={crop}
                index={i}
                onExpand={setActiveCrop}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── Crop detail modal ───────────────────────────────────── */}
      <CropModal crop={activeCrop} onClose={() => setActiveCrop(null)} />

      {/* ── Process ─────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-4xl font-bold mb-4"
              style={{ color: "var(--color-primary-900)" }}
            >
              Our Farming Process
            </h2>
            <p className="text-lg text-gray-500 max-w-2xl mx-auto">
              From soil to harvest, we follow strict organic standards
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
            {process.map((item, i) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div
                  className="w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center"
                  style={{ background: "var(--color-primary-100)" }}
                >
                  <item.icon
                    size={28}
                    style={{ color: "var(--color-primary-700)" }}
                  />
                </div>
                <div
                  className="text-xs font-bold mb-2 tracking-wider"
                  style={{ color: "var(--color-accent)" }}
                >
                  STEP {item.step}
                </div>
                <h3
                  className="font-bold text-lg mb-2"
                  style={{ color: "var(--color-primary-900)" }}
                >
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Why choose us ───────────────────────────────────────── */}
      <section
        className="py-20 text-white"
        style={{ background: "var(--gradient-primary)" }}
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-6">
                Why Choose Kings Life Enterprise?
              </h2>
              <div className="space-y-4">
                {[
                  "100% Organic & Chemical-Free",
                  "Certified Quality Produce",
                  "Direct Farm-to-Market",
                  "Sustainable Farming Practices",
                  "Competitive Pricing",
                  "Reliable Supply Chain",
                ].map((item, i) => (
                  <motion.div
                    key={item}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-3"
                  >
                    <CheckCircle2
                      size={22}
                      className="flex-shrink-0 opacity-90"
                    />
                    <span className="text-lg">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-white/10 backdrop-blur-sm rounded-2xl p-8"
            >
              <Award size={48} className="mb-4" />
              <h3 className="text-2xl font-bold mb-4">
                Certified Organic Farm
              </h3>
              <p className="text-white/85 mb-6">
                We are proud to be certified by Cameroon's Ministry of
                Agriculture for our sustainable and organic farming practices.
                Our commitment to quality ensures you get the best produce every
                time.
              </p>
              <div className="flex items-center gap-2">
                <MapPin size={18} />
                <span>Located in Obili, Yaoundé</span>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Order form ──────────────────────────────────────────── */}
      <section id="contact" className="py-20 bg-gray-50">
        <div className="max-w-3xl mx-auto px-6">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2
              className="text-4xl font-bold mb-4"
              style={{ color: "var(--color-primary-900)" }}
            >
              Order Fresh Produce
            </h2>
            <p className="text-lg text-gray-500">
              Fill out the form and we'll get back to you within 24 hours
            </p>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            className="bg-white rounded-2xl p-8 shadow-lg border"
            style={{ borderColor: "var(--color-primary-200)" }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "var(--color-primary-900)" }}
                >
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400"
                  style={{ borderColor: "var(--color-primary-200)" }}
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                />
              </div>
              <div>
                <label
                  className="block text-sm font-medium mb-2"
                  style={{ color: "var(--color-primary-900)" }}
                >
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400"
                  style={{ borderColor: "var(--color-primary-200)" }}
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                />
              </div>
            </div>

            <div className="mb-6">
              <label
                className="block text-sm font-medium mb-2"
                style={{ color: "var(--color-primary-900)" }}
              >
                Email Address *
              </label>
              <input
                type="email"
                required
                className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400"
                style={{ borderColor: "var(--color-primary-200)" }}
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
              />
            </div>

            <div className="mb-6">
              <label
                className="block text-sm font-medium mb-2"
                style={{ color: "var(--color-primary-900)" }}
              >
                Crop of Interest
              </label>
              <select
                className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400 bg-white"
                style={{ borderColor: "var(--color-primary-200)" }}
                value={formData.crop}
                onChange={(e) =>
                  setFormData({ ...formData, crop: e.target.value })
                }
              >
                <option value="">Select a crop</option>
                {crops.map((crop) => (
                  <option key={crop.name} value={crop.name}>
                    {crop.icon} {crop.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="mb-8">
              <label
                className="block text-sm font-medium mb-2"
                style={{ color: "var(--color-primary-900)" }}
              >
                Message / Order Details
              </label>
              <textarea
                rows={4}
                className="w-full px-4 py-3 rounded-lg border focus:outline-none focus:ring-2 focus:ring-green-400 resize-none"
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
              className="w-full py-4 rounded-xl font-semibold text-white shadow-lg text-lg"
              style={{ background: "var(--gradient-primary)" }}
            >
              Submit Order Request
            </motion.button>

            <div className="mt-6 grid md:grid-cols-3 gap-4 text-center text-sm text-gray-500">
              <div className="flex items-center justify-center gap-2">
                <Phone size={15} />
                <span>+237 652 220 880</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <Mail size={15} />
                <span>kingslifeenterpriseltd@gmail.com</span>
              </div>
              <div className="flex items-center justify-center gap-2">
                <MapPin size={15} />
                <span>Obili, Yaoundé</span>
              </div>
            </div>
          </motion.form>
        </div>
      </section>
    </div>
  );
}
