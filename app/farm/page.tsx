"use client";

import {
  motion,
  useScroll,
  useTransform,
  AnimatePresence,
} from "framer-motion";
import {
  MapPin,
  Leaf,
  Sun,
  Droplets,
  Wind,
  Thermometer,
  ArrowRight,
  ChevronDown,
  Play,
  X,
  Quote,
} from "lucide-react";
import { useRef, useState } from "react";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

// ── Farm story timeline ───────────────────────────────────────────────
const milestones = [
  {
    year: "2019",
    title: "The Beginning",
    description:
      "Kings Life Enterprise was founded on 3 hectares of land in Obili, Yaoundé, with a single dream — to bring honest, organic food to Cameroonian families.",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80&auto=format&fit=crop",
    icon: "🌱",
  },
  {
    year: "2020",
    title: "First Harvest",
    description:
      "Our first full harvest of plantain and cassava — 4 tonnes delivered to local markets. The farm survived COVID-19 disruptions through direct community sales.",
    image:
      "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=800&q=80&auto=format&fit=crop",
    icon: "🌾",
  },
  {
    year: "2021",
    title: "Nursery Launch",
    description:
      "We opened our on-site nursery, propagating over 5,000 seedlings in year one. Local farmers began sourcing certified planting material directly from us.",
    image:
      "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80&auto=format&fit=crop",
    icon: "🪴",
  },
  {
    year: "2022",
    title: "Poultry Expansion",
    description:
      "A 500-bird poultry house was added, bringing free-range broilers and laying hens to our product range. Mortality stayed below 2% from day one.",
    image:
      "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=800&q=80&auto=format&fit=crop",
    icon: "🐔",
  },
  {
    year: "2023",
    title: "Organic Certification",
    description:
      "Received formal recognition from Cameroon's Ministry of Agriculture for our sustainable farming practices and zero-chemical commitment.",
    image:
      "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=800&q=80&auto=format&fit=crop",
    icon: "🏆",
  },
  {
    year: "2024",
    title: "50 Hectares & Growing",
    description:
      "The farm expanded to 50+ hectares across two sites. We now supply restaurants, wholesale markets and individual families across Yaoundé every week.",
    image:
      "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80&auto=format&fit=crop",
    icon: "🗺️",
  },
];

// ── Farm zones ────────────────────────────────────────────────────────
const zones = [
  {
    name: "Plantation Fields",
    hectares: "32 ha",
    crops: "Plantain · Cassava · Maize · Cocoa · Palm Oil",
    image:
      "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=80&auto=format&fit=crop",
    description:
      "Our main cultivation fields stretch across 32 hectares of fertile Cameroonian soil. Enriched with organic compost and managed with zero synthetic chemicals.",
    color: "#2e8b47",
  },
  {
    name: "Poultry Houses",
    hectares: "2 ha",
    crops: "Broilers · Layers · Guinea Fowl · Turkeys",
    image:
      "https://images.unsplash.com/photo-1612170153139-6f881ff067e0?w=900&q=80&auto=format&fit=crop",
    description:
      "Three ventilated poultry houses with outdoor paddocks for free-range access. Birds are raised on custom organic feed formulated on-site.",
    color: "#b45309",
  },
  {
    name: "Nursery Beds",
    hectares: "4 ha",
    crops: "Fruit Trees · Ornamentals · Medicinal Plants",
    image:
      "https://images.unsplash.com/photo-1749372527996-6db07fc8a0a1?w=900&q=80&auto=format&fit=crop",
    description:
      "Shade houses and open nursery beds producing 15,000+ seedlings per season. The propagation hub for our farm and external clients alike.",
    color: "#0d9488",
  },
  {
    name: "Water & Composting",
    hectares: "12 ha",
    crops: "Irrigation · Rainwater Harvesting · Organic Compost",
    image:
      "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=900&q=80&auto=format&fit=crop",
    description:
      "A network of water channels, storage tanks and composting bays forms the backbone of our closed-loop farming system. Nothing goes to waste.",
    color: "#2563eb",
  },
];

// ── Climate data ──────────────────────────────────────────────────────
const climate = [
  {
    icon: Thermometer,
    label: "Avg. Temperature",
    value: "24°C",
    sub: "Year-round",
  },
  {
    icon: Droplets,
    label: "Annual Rainfall",
    value: "1,600mm",
    sub: "Bimodal seasons",
  },
  { icon: Sun, label: "Sunshine Hours", value: "2,100 hrs", sub: "Per year" },
  { icon: Wind, label: "Altitude", value: "750m", sub: "Above sea level" },
];

// ── Team ──────────────────────────────────────────────────────────────
const team = [
  {
    name: "Samuel Nkemdirim",
    role: "Founder & Farm Director",
    bio: "15 years in agronomy. Trained at IRAD Yaoundé. Passionate about regenerative farming and food sovereignty in Central Africa.",
    emoji: "👨🏾‍🌾",
    since: "2019",
  },
  {
    name: "Céleste Mbarga",
    role: "Head of Nurseries",
    bio: "Horticulture specialist with a focus on tropical plant propagation. Manages our 15,000-seedling nursery program.",
    emoji: "👩🏾‍🌿",
    since: "2021",
  },
  {
    name: "Justin Fouda",
    role: "Poultry Manager",
    bio: "Veterinary technician with 8 years poultry experience. Keeps our flocks healthy with a biosecurity protocol he designed himself.",
    emoji: "👨🏾‍🔬",
    since: "2022",
  },
  {
    name: "Marie-Claire Eto",
    role: "Operations & Logistics",
    bio: "Ensures every order goes out fresh and on time. Coordinates delivery routes across Yaoundé six days a week.",
    emoji: "👩🏾‍💼",
    since: "2022",
  },
];

// ── Gallery ───────────────────────────────────────────────────────────
const gallery = [
  {
    src: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=800&q=80&auto=format&fit=crop",
    caption: "Maize rows at sunrise",
    span: "col-span-2 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&q=80&auto=format&fit=crop",
    caption: "Harvest season",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1560493676-04071c5f467b?w=600&q=80&auto=format&fit=crop",
    caption: "Poultry free-range paddock",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=600&q=80&auto=format&fit=crop",
    caption: "Nursery seedlings",
    span: "col-span-1 row-span-2",
  },
  {
    src: "https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=600&q=80&auto=format&fit=crop",
    caption: "Irrigation channels",
    span: "col-span-1 row-span-1",
  },
  {
    src: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600&q=80&auto=format&fit=crop",
    caption: "Plantation fields at dusk",
    span: "col-span-2 row-span-1",
  },
];

// ── Stats ──────────────────────────────────────────────────────────────
const stats = [
  { value: "50+", label: "Hectares", icon: "🗺️" },
  { value: "6", label: "Years Farming", icon: "📅" },
  { value: "500+", label: "Families Fed", icon: "🏘️" },
  { value: "100%", label: "Chemical-Free", icon: "✅" },
  { value: "15K+", label: "Seedlings/Season", icon: "🌱" },
  { value: "10K+", label: "Birds Raised/Yr", icon: "🐔" },
];

// ── Parallax Hero ──────────────────────────────────────────────────────
function ParallaxHero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden">
      <motion.div className="absolute inset-0" style={{ y }}>
        <img
          src="https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=1920&q=80&auto=format&fit=crop"
          alt="Kings Life Farm"
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-transparent to-black/80" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent" />

      {/* Grain texture */}
      <div
        className="absolute inset-0 opacity-20 mix-blend-overlay pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col justify-end pb-20 px-8 md:px-16 max-w-7xl mx-auto"
      >
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE }}
        >
          <div className="flex items-center gap-3 mb-6">
            <div className="h-px w-12 bg-white/50" />
            <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/70">
              Obili · Yaoundé · Cameroon
            </span>
          </div>

          <h1 className="text-6xl md:text-8xl xl:text-[7rem] font-black text-white leading-none tracking-tight mb-6">
            Our
            <br />
            <span
              className="italic font-black"
              style={{
                WebkitTextStroke: "2px rgba(255,255,255,0.9)",
                color: "transparent",
              }}
            >
              Farm.
            </span>
          </h1>

          <p className="text-white/75 text-lg md:text-xl max-w-xl leading-relaxed mb-10">
            50+ hectares of living soil in the highlands of Yaoundé. Farmed
            without chemicals. Grown with purpose. Shared with Cameroon.
          </p>

          <div className="flex flex-wrap gap-6 items-center">
            <motion.a
              href="#story"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 px-7 py-3.5 rounded-full font-bold text-white text-sm shadow-xl"
              style={{ background: "var(--gradient-primary)" }}
            >
              Our Story <ArrowRight size={16} />
            </motion.a>
            <motion.a
              href="#zones"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              className="flex items-center gap-2 text-white/80 text-sm font-semibold hover:text-white transition-colors"
            >
              <div className="w-10 h-10 rounded-full border border-white/30 flex items-center justify-center backdrop-blur-sm bg-white/10">
                <Play size={14} fill="white" />
              </div>
              Explore the farm
            </motion.a>
          </div>
        </motion.div>

        {/* Location pill */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6, duration: 0.8, ease: EASE }}
          className="absolute bottom-20 right-8 md:right-16 flex items-center gap-3 px-4 py-3 rounded-2xl backdrop-blur-md border border-white/15"
          style={{ background: "rgba(0,0,0,0.45)" }}
        >
          <MapPin size={18} className="text-green-400 flex-shrink-0" />
          <div>
            <p className="text-white text-xs font-bold">Obili, Yaoundé</p>
            <p className="text-white/50 text-[10px]">3.8480° N, 11.5021° E</p>
          </div>
        </motion.div>
      </motion.div>

      {/* Scroll cue */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40 z-10"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <span className="text-[9px] uppercase tracking-[0.25em]">Scroll</span>
        <ChevronDown size={16} />
      </motion.div>
    </section>
  );
}

// ── Timeline Item ─────────────────────────────────────────────────────
function TimelineItem({
  item,
  index,
}: {
  item: (typeof milestones)[0];
  index: number;
}) {
  const isLeft = index % 2 === 0;
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "center center"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.5], [0.2, 1]);
  const x = useTransform(scrollYProgress, [0, 0.6], [isLeft ? -40 : 40, 0]);

  return (
    <div
      ref={ref}
      className="relative grid grid-cols-1 md:grid-cols-2 gap-0 items-center"
    >
      <motion.div
        style={{ opacity, x }}
        className={`relative overflow-hidden rounded-3xl shadow-2xl ${isLeft ? "md:order-1" : "md:order-2"}`}
      >
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-72 md:h-80 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
        <div className="absolute bottom-5 left-5">
          <span className="text-4xl md:text-5xl font-black text-white/20 select-none leading-none block">
            {item.year}
          </span>
        </div>
      </motion.div>

      {/* Centre dot */}
      <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 flex-col items-center z-10">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-2xl shadow-xl border-4 border-white"
          style={{ background: "var(--gradient-primary)" }}
        >
          {item.icon}
        </div>
      </div>

      <motion.div
        style={{ opacity }}
        className={`px-6 md:px-14 py-8 ${isLeft ? "md:order-2" : "md:order-1 md:text-right"}`}
      >
        <div
          className="inline-block text-xs font-black uppercase tracking-widest px-3 py-1 rounded-full mb-3 text-white"
          style={{ background: "var(--gradient-primary)" }}
        >
          {item.year}
        </div>
        <h3
          className="text-3xl md:text-4xl font-black mb-3 leading-tight"
          style={{ color: "var(--color-primary-900)" }}
        >
          {item.title}
        </h3>
        <p className="text-gray-500 leading-relaxed">{item.description}</p>
      </motion.div>
    </div>
  );
}

// ── Zone Card ─────────────────────────────────────────────────────────
function ZoneCard({ zone, index }: { zone: (typeof zones)[0]; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ delay: index * 0.1, duration: 0.6, ease: EASE }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative overflow-hidden rounded-3xl group"
      style={{ minHeight: 360 }}
    >
      <motion.img
        src={zone.image}
        alt={zone.name}
        className="absolute inset-0 w-full h-full object-cover"
        animate={{ scale: hovered ? 1.06 : 1 }}
        transition={{ duration: 0.7, ease: EASE }}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/10" />
      <motion.div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to top, ${zone.color}60, transparent 60%)`,
        }}
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.4 }}
      />

      <div className="absolute top-5 right-5">
        <span
          className="text-xs font-black px-3 py-1.5 rounded-full text-white"
          style={{ background: zone.color }}
        >
          {zone.hectares}
        </span>
      </div>

      <div className="absolute bottom-0 left-0 right-0 p-7">
        <h3 className="text-2xl font-black text-white mb-1">{zone.name}</h3>
        <p className="text-xs font-semibold mb-3" style={{ color: "#86efac" }}>
          {zone.crops}
        </p>
        <motion.p
          className="text-sm text-white/75 leading-relaxed"
          animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 10 }}
          transition={{ duration: 0.35 }}
        >
          {zone.description}
        </motion.p>
      </div>
    </motion.div>
  );
}

// ── Gallery Lightbox ──────────────────────────────────────────────────
function Lightbox({
  image,
  caption,
  onClose,
}: {
  image: string | null;
  caption: string;
  onClose: () => void;
}) {
  return (
    <AnimatePresence>
      {image && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" />
          <motion.div
            className="relative max-w-5xl w-full"
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 h-9 w-9 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <X size={18} />
            </button>
            <img
              src={image}
              alt={caption}
              className="w-full rounded-2xl object-cover max-h-[80vh]"
            />
            <p className="text-white/50 text-sm text-center mt-4 italic">
              {caption}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// ── Main Page ─────────────────────────────────────────────────────────
export default function OurFarmPage() {
  const [lightbox, setLightbox] = useState<{
    src: string;
    caption: string;
  } | null>(null);

  return (
    <div className="min-h-screen bg-white">
      {/* ── Parallax Hero ─────────────────────────────────────────── */}
      <ParallaxHero />

      {/* ── Stats ribbon ──────────────────────────────────────────── */}
      <section
        style={{ background: "var(--color-primary-900)" }}
        className="py-12"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {stats.map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <div className="text-2xl mb-1">{s.icon}</div>
                <div
                  className="text-3xl font-black mb-1"
                  style={{ color: "#86efac" }}
                >
                  {s.value}
                </div>
                <div className="text-xs uppercase tracking-wider text-white/50">
                  {s.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ──────────────────────────────────────────────── */}
      <section id="story" className="py-28 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="mb-20 max-w-xl"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="h-px w-10"
                style={{ background: "var(--color-accent)" }}
              />
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "var(--color-accent)" }}
              >
                How we got here
              </span>
            </div>
            <h2
              className="text-5xl md:text-6xl font-black leading-none"
              style={{ color: "var(--color-primary-900)" }}
            >
              Six years
              <br />
              <span className="italic font-black text-gray-300">
                of growing.
              </span>
            </h2>
          </motion.div>

          <div className="space-y-16 md:space-y-24">
            {milestones.map((item, i) => (
              <TimelineItem key={item.year} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Farm Zones ────────────────────────────────────────────── */}
      <section
        id="zones"
        className="py-24 px-6"
        style={{ background: "#f5faf6" }}
      >
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="h-px w-10"
                style={{ background: "var(--color-accent)" }}
              />
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "var(--color-accent)" }}
              >
                The land
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-black"
              style={{ color: "var(--color-primary-900)" }}
            >
              Four Zones, One Farm
            </h2>
            <p className="text-gray-500 mt-3 max-w-xl">
              Hover each zone to discover what grows there.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {zones.map((zone, i) => (
              <ZoneCard key={zone.name} zone={zone} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── Climate & Location ────────────────────────────────────── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <div className="relative overflow-hidden rounded-3xl shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800&q=80&auto=format&fit=crop"
                  alt="Farm aerial"
                  className="w-full h-80 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                <div
                  className="absolute bottom-5 left-5 right-5 rounded-2xl p-4 backdrop-blur-md border border-white/15"
                  style={{ background: "rgba(7,29,14,0.8)" }}
                >
                  <div className="flex items-start gap-3">
                    <MapPin
                      size={20}
                      className="text-green-400 mt-0.5 flex-shrink-0"
                    />
                    <div>
                      <p className="text-white font-bold text-sm">
                        Kings Life Farm
                      </p>
                      <p className="text-white/60 text-xs mt-0.5">
                        Obili, Yaoundé, Centre Region, Cameroon
                      </p>
                      <p className="text-green-400 text-xs mt-1 font-mono">
                        3.8480°N · 11.5021°E · 750m alt.
                      </p>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-white/10">
                    <a
                      href="https://maps.google.com/?q=3.8480,11.5021"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-green-400 hover:text-green-300 transition-colors font-semibold"
                    >
                      Open in Google Maps <ArrowRight size={12} />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: EASE }}
            >
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="h-px w-10"
                  style={{ background: "var(--color-accent)" }}
                />
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "var(--color-accent)" }}
                >
                  Why Yaoundé
                </span>
              </div>
              <h2
                className="text-4xl font-black mb-5"
                style={{ color: "var(--color-primary-900)" }}
              >
                Perfect Climate
                <br />
                for Agriculture
              </h2>
              <p className="text-gray-500 leading-relaxed mb-8">
                Yaoundé's highland plateau sits at 750m elevation — cool enough
                to avoid tropical heat stress, wet enough for year-round
                cultivation, and rich in volcanic loam soil. It's one of Central
                Africa's most productive agricultural environments.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {climate.map((c, i) => (
                  <motion.div
                    key={c.label}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="rounded-2xl p-5 border"
                    style={{
                      borderColor: "var(--color-primary-100)",
                      background: "var(--color-primary-50)",
                    }}
                  >
                    <c.icon
                      size={22}
                      className="mb-3"
                      style={{ color: "var(--color-accent)" }}
                    />
                    <p
                      className="text-2xl font-black mb-0.5"
                      style={{ color: "var(--color-primary-900)" }}
                    >
                      {c.value}
                    </p>
                    <p className="text-xs font-semibold text-gray-600">
                      {c.label}
                    </p>
                    <p className="text-[10px] text-gray-400 mt-0.5">{c.sub}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── Philosophy quote ──────────────────────────────────────── */}
      <section
        className="py-24 px-6 relative overflow-hidden"
        style={{ background: "var(--gradient-primary)" }}
      >
        <div
          className="absolute -top-32 -right-32 w-96 h-96 rounded-full opacity-10"
          style={{ background: "rgba(255,255,255,0.3)" }}
        />
        <div
          className="absolute -bottom-24 -left-24 w-72 h-72 rounded-full opacity-10"
          style={{ background: "rgba(255,255,255,0.2)" }}
        />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <Quote size={48} className="text-white/20 mx-auto mb-8" />
            <blockquote className="text-3xl md:text-5xl font-black text-white leading-tight mb-8">
              "The earth does not belong to us.
              <span className="italic text-white/60">
                {" "}
                We belong to the earth.
              </span>
              We farm like it."
            </blockquote>
            <cite className="text-white/60 text-sm not-italic">
              — Samuel Nkemdirim, Founder, Kings Life Enterprise
            </cite>
          </motion.div>
        </div>
      </section>

      {/* ── Team ──────────────────────────────────────────────────── */}
      <section className="py-24 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="h-px w-10"
                style={{ background: "var(--color-accent)" }}
              />
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "var(--color-accent)" }}
              >
                The people
              </span>
            </div>
            <h2
              className="text-4xl md:text-5xl font-black"
              style={{ color: "var(--color-primary-900)" }}
            >
              Meet the Team
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6, ease: EASE }}
                whileHover={{ y: -6 }}
                className="rounded-3xl p-7 border group"
                style={{ borderColor: "var(--color-primary-100)" }}
              >
                <div
                  className="w-20 h-20 rounded-2xl flex items-center justify-center text-4xl mb-5 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: "var(--color-primary-50)" }}
                >
                  {member.emoji}
                </div>
                <div
                  className="text-[10px] font-black uppercase tracking-widest mb-1"
                  style={{ color: "var(--color-accent)" }}
                >
                  Since {member.since}
                </div>
                <h3
                  className="text-lg font-black mb-0.5"
                  style={{ color: "var(--color-primary-900)" }}
                >
                  {member.name}
                </h3>
                <p
                  className="text-xs font-semibold mb-3"
                  style={{ color: "var(--color-text-muted)" }}
                >
                  {member.role}
                </p>
                <p className="text-sm text-gray-500 leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Gallery ───────────────────────────────────────────────── */}
      <section className="py-24 px-6" style={{ background: "#f5faf6" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div
                className="h-px w-10"
                style={{ background: "var(--color-accent)" }}
              />
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "var(--color-accent)" }}
              >
                Life on the farm
              </span>
            </div>
            <h2
              className="text-4xl font-black"
              style={{ color: "var(--color-primary-900)" }}
            >
              Farm Gallery
            </h2>
            <p className="text-gray-400 text-sm mt-2">
              Click any photo to expand
            </p>
          </motion.div>

          {/* Bento grid */}
          <div
            className="grid gap-3"
            style={{
              gridTemplateColumns: "repeat(4, 1fr)",
              gridTemplateRows: "repeat(3, 200px)",
            }}
          >
            {gallery.map((img, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.5 }}
                onClick={() =>
                  setLightbox({ src: img.src, caption: img.caption })
                }
                className={`relative overflow-hidden rounded-2xl cursor-zoom-in group ${img.span}`}
              >
                <motion.img
                  src={img.src}
                  alt={img.caption}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.5, ease: EASE }}
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-end p-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="text-xs font-semibold text-white bg-black/50 backdrop-blur-sm px-3 py-1 rounded-full">
                    {img.caption}
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Lightbox ──────────────────────────────────────────────── */}
      <Lightbox
        image={lightbox?.src ?? null}
        caption={lightbox?.caption ?? ""}
        onClose={() => setLightbox(null)}
      />

      {/* ── CTA banner ────────────────────────────────────────────── */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="rounded-3xl p-10 md:p-16 text-white relative overflow-hidden"
            style={{ background: "var(--color-primary-900)" }}
          >
            <div
              className="absolute top-0 right-0 w-80 h-80 rounded-full opacity-5 translate-x-1/3 -translate-y-1/3"
              style={{ background: "var(--color-primary-400)" }}
            />
            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-white/50 mb-2">
                  Visit or order
                </p>
                <h2 className="text-4xl md:text-5xl font-black leading-tight">
                  Come See the
                  <br />
                  <span style={{ color: "#86efac" }}>Farm Yourself.</span>
                </h2>
                <p className="text-white/60 text-sm mt-4 max-w-sm">
                  We welcome visitors, investors and wholesale buyers. Tours
                  available by appointment every Saturday.
                </p>
              </div>
              <div className="flex flex-col gap-3 flex-shrink-0">
                <motion.a
                  href="tel:+237652220880"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-4 rounded-2xl font-bold text-white text-sm text-center shadow-xl"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  📞 Call +237 652 220 880
                </motion.a>
                <motion.a
                  href="mailto:kingslifeenterpriseltd@gmail.com"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.97 }}
                  className="px-8 py-4 rounded-2xl font-bold text-sm text-center border border-white/20 bg-white/5"
                >
                  ✉️ Send an Email
                </motion.a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
