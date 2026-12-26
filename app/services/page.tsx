"use client";

// app/services/page.tsx
// Kings Life SARL — Services Page

import { motion, useInView, AnimatePresence } from "framer-motion";
import { useRef, useState } from "react";
import Link from "next/link";
import { photo } from "@/lib/images";
import { WHATSAPP_BOOKING_URL } from "@/lib/whatsapp";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

/* ─── Scroll-reveal wrapper ─────────────────────────────────────── */
function FadeIn({
  children,
  delay = 0,
  className = "",
  direction = "up",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  direction?: "up" | "left" | "right";
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-70px" });
  const initial =
    direction === "left"
      ? { opacity: 0, x: -32 }
      : direction === "right"
        ? { opacity: 0, x: 32 }
        : { opacity: 0, y: 28 };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={initial}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Data ──────────────────────────────────────────────────────── */

const services = [
  {
    id: "poultry",
    href: "/services/poultry",
    emoji: "🐔",
    label: "Poultry Farming",
    tagline: "From hatchery to your table",
    color: "#b45309", // amber accent for poultry
    colorLight: "#fef3c7",
    unsplashId: "photo-1548550023-2bdb3c5beed7",
    description:
      "We raise broiler and layer chickens on certified organic feed in a stress-free, free-range environment — no hormones, no shortcuts. Our poultry operation is one of the largest in the Yaoundé Centre Region.",
    features: [
      "Free-range broilers & layers",
      "Day-old vaccinated chicks",
      "Farm-fresh eggs, daily collection",
      "Dressed & smoked chicken supply",
      "Delivery across Yaoundé",
    ],
    stats: [
      { v: "5,000+", l: "Birds/cycle" },
      { v: "Daily", l: "Egg collection" },
      { v: "100%", l: "Organic feed" },
    ],
  },
  {
    id: "plantations",
    href: "/services/plantations",
    emoji: "🌿",
    label: "Plantations",
    tagline: "Rooted in rich Cameroonian soil",
    color: "#2e8b47",
    colorLight: "#e8f5ec",
    unsplashId: "photo-1528825871115-3581a5387919",
    description:
      "Our plantation division cultivates plantain and cassava across several hectares of fertile land in the Centre Region. Chemical-free farming, traditional knowledge, and modern agronomy combine to deliver outstanding yields.",
    features: [
      "Plantain (green & semi-ripe)",
      "Cassava tubers & processed chunks",
      "Bulk supply — households, traders & processors",
      "Chemical-free cultivation",
      "Seasonal crop planning",
    ],
    stats: [
      { v: "12 ha", l: "Under cultivation" },
      { v: "2×", l: "Harvests per year" },
      { v: "Zero", l: "Chemical inputs" },
    ],
  },
  {
    id: "nurseries",
    href: "/services/nurseries",
    emoji: "🌱",
    label: "Nurseries",
    tagline: "Certified seedlings for stronger farms",
    color: "#0d9488", // teal for nurseries
    colorLight: "#ccfbf1",
    unsplashId: "photo-1416879595882-3373a0480b5b",
    description:
      "Our nursery supplies certified, disease-resistant planting material to smallholder farmers across the region. From plantain suckers to vegetable seedlings and fruit tree saplings — every plant leaves our nursery healthy and ready to thrive.",
    features: [
      "Plantain suckers (sword, water, tissue-culture)",
      "Tomato, pepper & leafy green seedlings",
      "Grafted fruit tree saplings",
      "Planting guidance included",
      "Bulk supply for farmer groups",
    ],
    stats: [
      { v: "80+", l: "Farmer clients" },
      { v: "15+", l: "Plant varieties" },
      { v: "Certified", l: "Disease-free" },
    ],
  },
  {
    id: "consultation",
    href: "#book",
    emoji: "📋",
    label: "Farm Consultancy",
    tagline: "Expert guidance from seed to profit",
    color: "#4338ca", // indigo for consultancy
    colorLight: "#ede9fe",
    unsplashId: "photo-1500382017468-9049fed747ef",
    description:
      "Whether you're starting from scratch or scaling an existing operation, our certified agronomists will visit your site, assess your land, and deliver a practical, actionable farm plan tailored to your goals and budget.",
    features: [
      "Starter farm plan (new farmers)",
      "Farm growth & scaling advisory",
      "Soil assessment & crop selection",
      "Market linkages & buyer network",
      "Monthly retainer or one-off sessions",
    ],
    stats: [
      { v: "150+", l: "Farmers guided" },
      { v: "10+", l: "Years experience" },
      { v: "On-site", l: "Visits available" },
    ],
  },
];

const process = [
  {
    step: "01",
    title: "Get in Touch",
    desc: "Call us, send an email, or fill our contact form. We respond within 24 hours.",
  },
  {
    step: "02",
    title: "Consultation",
    desc: "A brief call or on-site visit to understand your needs, goals, and scale.",
  },
  {
    step: "03",
    title: "Proposal",
    desc: "We send a clear, itemised proposal — no hidden fees, no jargon.",
  },
  {
    step: "04",
    title: "Delivery",
    desc: "We execute — whether that's supplying products, planting material, or farm advisory.",
  },
];

/* ─── Service Card ──────────────────────────────────────────────── */

function ServiceCard({
  svc,
  index,
}: {
  svc: (typeof services)[0];
  index: number;
}) {
  const [hovered, setHovered] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <FadeIn delay={0.05} className="w-full">
      <div
        className={`flex flex-col ${isEven ? "lg:flex-row" : "lg:flex-row-reverse"} gap-0 rounded-3xl overflow-hidden`}
        style={{
          boxShadow: "0 8px 40px rgba(13,59,30,0.10)",
          border: "1px solid var(--color-primary-100)",
        }}
      >
        {/* ── Image side ── */}
        <div
          className="relative lg:w-5/12 min-h-[280px] overflow-hidden cursor-pointer"
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
        >
          <motion.img
            src={photo(svc.unsplashId, 900)}
            alt={svc.label}
            className="w-full h-full object-cover absolute inset-0"
            animate={{ scale: hovered ? 1.07 : 1 }}
            transition={{ duration: 0.6, ease: EASE }}
          />
          {/* Overlay */}
          <motion.div
            className="absolute inset-0"
            animate={{
              background: hovered
                ? "linear-gradient(135deg, rgba(7,29,14,0.88) 0%, rgba(7,29,14,0.55) 100%)"
                : "linear-gradient(135deg, rgba(7,29,14,0.72) 0%, rgba(7,29,14,0.35) 100%)",
            }}
            transition={{ duration: 0.4 }}
          />
          {/* Emoji badge */}
          <div className="absolute top-5 left-5">
            <motion.div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl shadow-lg"
              style={{
                background: "rgba(255,255,255,0.15)",
                backdropFilter: "blur(8px)",
                border: "1px solid rgba(255,255,255,0.25)",
              }}
              animate={{ scale: hovered ? 1.1 : 1 }}
              transition={{ duration: 0.3 }}
            >
              {svc.emoji}
            </motion.div>
          </div>
          {/* Label on image */}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <p
              className="text-xs font-bold uppercase tracking-widest mb-1"
              style={{ color: "var(--color-primary-300)" }}
            >
              Kings Life Services
            </p>
            <h3 className="text-2xl font-extrabold text-white leading-tight">
              {svc.label}
            </h3>
            <p className="text-white/65 text-sm mt-1 italic">{svc.tagline}</p>
          </div>
        </div>

        {/* ── Content side ── */}
        <div className="lg:w-7/12 bg-white p-8 lg:p-10 flex flex-col justify-between">
          <div>
            {/* Stats row */}
            <div className="flex gap-4 mb-7">
              {svc.stats.map((s) => (
                <div
                  key={s.l}
                  className="flex-1 rounded-2xl p-4 text-center"
                  style={{ background: svc.colorLight }}
                >
                  <p
                    className="font-extrabold text-lg leading-none"
                    style={{ color: svc.color }}
                  >
                    {s.v}
                  </p>
                  <p
                    className="text-[10px] uppercase tracking-widest font-semibold mt-1"
                    style={{ color: svc.color, opacity: 0.7 }}
                  >
                    {s.l}
                  </p>
                </div>
              ))}
            </div>

            {/* Description */}
            <p
              className="text-sm leading-relaxed mb-6"
              style={{ color: "var(--color-primary-700)" }}
            >
              {svc.description}
            </p>

            {/* Features */}
            <ul className="space-y-2 mb-8">
              {svc.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-2.5 text-sm"
                  style={{ color: "var(--color-primary-800)" }}
                >
                  <span
                    className="mt-0.5 w-5 h-5 rounded-full flex-shrink-0 flex items-center justify-center text-white text-[10px] font-bold"
                    style={{ background: svc.color }}
                  >
                    ✓
                  </span>
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div className="flex flex-col sm:flex-row gap-3">
            <motion.div
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                href={svc.href}
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold text-white shadow-md"
                style={{ background: "var(--gradient-primary)" }}
              >
                Learn More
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
            <motion.div
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                href={WHATSAPP_BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-bold"
                style={{
                  background: "var(--color-primary-50)",
                  color: "var(--color-primary-700)",
                  border: "1px solid var(--color-primary-200)",
                }}
              >
                Book Consultation
              </Link>
            </motion.div>
          </div>
        </div>
      </div>
    </FadeIn>
  );
}

/* ─── Page ──────────────────────────────────────────────────────── */

export default function ServicesPage() {
  return (
    <main className="overflow-x-hidden">
      {/* ══ Hero ══════════════════════════════════════════════════════ */}
      <section
        className="relative min-h-[52vh] flex items-center justify-center text-white overflow-hidden"
        style={{ background: "var(--gradient-hero)" }}
      >
        {/* Decorative blobs */}
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10"
          style={{ background: "var(--color-primary-400)" }}
        />
        <div
          className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full opacity-10"
          style={{ background: "var(--color-primary-300)" }}
        />
        {/* Dot grid texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto py-24">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.22)",
            }}
          >
            🌿 What We Offer
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-6"
          >
            Four Divisions.{" "}
            <span style={{ color: "var(--color-primary-300)" }}>
              One Mission.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="text-base md:text-lg leading-relaxed opacity-85 max-w-2xl mx-auto mb-10"
          >
            From poultry and plantations to nurseries and farm consultancy —
            Kings Life SARL provides integrated agricultural solutions for
            families, farmers, and businesses across Cameroon.
          </motion.p>

          {/* Quick-jump pills */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE, delay: 0.3 }}
            className="flex flex-wrap justify-center gap-2"
          >
            {services.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                className="flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all"
                style={{
                  background: "rgba(255,255,255,0.12)",
                  border: "1px solid rgba(255,255,255,0.22)",
                  color: "white",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.background = "rgba(255,255,255,0.22)")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.background = "rgba(255,255,255,0.12)")
                }
              >
                {svc.emoji} {svc.label}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Wave bottom */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg
            viewBox="0 0 1440 80"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
            className="w-full h-12 md:h-20"
          >
            <path
              d="M0,40 C360,80 1080,0 1440,40 L1440,80 L0,80 Z"
              fill="white"
            />
          </svg>
        </div>
      </section>

      {/* ══ Services list ══════════════════════════════════════════════ */}
      <section className="bg-white py-16">
        <div className="w-full px-4 sm:px-6 space-y-10">
          {services.map((svc, i) => (
            <div key={svc.id} id={svc.id}>
              <ServiceCard svc={svc} index={i} />
            </div>
          ))}
        </div>
      </section>

      {/* ══ How it works ══════════════════════════════════════════════ */}
      <section
        className="py-20"
        style={{ background: "var(--color-primary-50)" }}
      >
        <div className="w-full px-4 sm:px-6">
          <FadeIn className="text-center mb-14">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--color-primary-500)" }}
            >
              Simple Process
            </span>
            <h2
              className="text-3xl md:text-4xl font-extrabold mt-2"
              style={{ color: "var(--color-primary-900)" }}
            >
              How It Works
            </h2>
            <p
              className="text-sm mt-3 max-w-lg mx-auto"
              style={{ color: "var(--color-primary-700)" }}
            >
              Getting started with Kings Life is straightforward. Here's what to
              expect.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {process.map((p, i) => (
              <FadeIn key={p.step} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-2xl p-6 h-full relative overflow-hidden"
                  style={{ border: "1px solid var(--color-primary-100)" }}
                >
                  {/* Big step number watermark */}
                  <div
                    className="absolute -top-3 -right-2 text-8xl font-black leading-none select-none pointer-events-none"
                    style={{ color: "var(--color-primary-100)" }}
                  >
                    {p.step}
                  </div>
                  <div
                    className="relative z-10 w-10 h-10 rounded-xl flex items-center justify-center text-white font-extrabold text-sm mb-4 shadow"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    {p.step}
                  </div>
                  <h3
                    className="font-bold text-base mb-2 relative z-10"
                    style={{ color: "var(--color-primary-900)" }}
                  >
                    {p.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed relative z-10"
                    style={{ color: "var(--color-primary-700)" }}
                  >
                    {p.desc}
                  </p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══ Why Kings Life ════════════════════════════════════════════ */}
      <section className="py-20 bg-white">
        <div className="w-full px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-14 items-center">
            <FadeIn direction="left">
              <span
                className="text-xs font-bold uppercase tracking-widest"
                style={{ color: "var(--color-primary-500)" }}
              >
                Why Choose Us
              </span>
              <h2
                className="text-3xl md:text-4xl font-extrabold mt-2 mb-6"
                style={{ color: "var(--color-primary-900)" }}
              >
                Integrated. Organic. Local.
              </h2>
              <p
                className="text-sm leading-relaxed mb-8"
                style={{ color: "var(--color-primary-700)" }}
              >
                Most farms do one thing. Kings Life does four — and each
                division feeds the others. Our poultry waste becomes compost for
                our plantations. Our nursery seedlings go to partner farmers
                we've trained. Our consultants recommend our own certified
                inputs. It's a full ecosystem, not just a business.
              </p>

              <div className="space-y-4">
                {[
                  {
                    icon: "🌿",
                    title: "Certified Organic",
                    desc: "No synthetic pesticides, herbicides, or growth hormones — ever.",
                  },
                  {
                    icon: "🤝",
                    title: "Community-First",
                    desc: "200+ smallholder farmers supported through training and inputs.",
                  },
                  {
                    icon: "🚚",
                    title: "Farm-to-Door Delivery",
                    desc: "Fresh products delivered across Yaoundé — call to arrange.",
                  },
                  {
                    icon: "📞",
                    title: "Personal Service",
                    desc: "You speak to a real agronomist, not a call centre.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex items-start gap-4">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                      style={{
                        background: "var(--color-primary-50)",
                        border: "1px solid var(--color-primary-100)",
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <p
                        className="font-bold text-sm"
                        style={{ color: "var(--color-primary-900)" }}
                      >
                        {item.title}
                      </p>
                      <p
                        className="text-xs mt-0.5 leading-relaxed"
                        style={{ color: "var(--color-primary-600)" }}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            <FadeIn direction="right" delay={0.1}>
              {/* Visual collage grid */}
              <div className="grid grid-cols-2 gap-3">
                {[
                  { id: "photo-1548550023-2bdb3c5beed7", span: "" },
                  { id: "photo-1416879595882-3373a0480b5b", span: "" },
                  {
                    id: "photo-1528825871115-3581a5387919",
                    span: "col-span-2",
                  },
                ].map((img, i) => (
                  <div
                    key={i}
                    className={`${img.span} rounded-2xl overflow-hidden`}
                    style={{ height: img.span ? "180px" : "200px" }}
                  >
                    <img
                      src={photo(img.id, 600)}
                      alt="Kings Life Farm"
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ══ Testimonials ══════════════════════════════════════════════ */}
      <section
        className="py-20"
        style={{ background: "var(--color-primary-50)" }}
      >
        <div className="w-full px-4 sm:px-6">
          <FadeIn className="text-center mb-12">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--color-primary-500)" }}
            >
              What Clients Say
            </span>
            <h2
              className="text-3xl md:text-4xl font-extrabold mt-2"
              style={{ color: "var(--color-primary-900)" }}
            >
              Trusted Across Yaoundé
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-3 gap-6">
            {[
              {
                quote:
                  "Kings Life supplied us with 500 broiler chicks. The quality was exceptional and the survival rate the best we've ever had.",
                name: "Paul Etoundi",
                role: "Poultry Farmer, Mfoundi",
                initials: "PE",
              },
              {
                quote:
                  "Their farm plan transformed how we manage our land. Within one season, our cassava yield doubled. Truly professional service.",
                name: "Sylvie Abanda",
                role: "Smallholder Farmer, Méfou",
                initials: "SA",
              },
              {
                quote:
                  "We've been buying plantains from Kings Life for two years. Always fresh, always on time. Our restaurant wouldn't be the same without them.",
                name: "Hervé Nkodo",
                role: "Restaurant Owner, Bastos",
                initials: "HN",
              },
            ].map((t, i) => (
              <FadeIn key={t.name} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-2xl p-7 h-full flex flex-col"
                  style={{ border: "1px solid var(--color-primary-100)" }}
                >
                  {/* Quote mark */}
                  <div
                    className="text-4xl font-black leading-none mb-4"
                    style={{ color: "var(--color-primary-200)" }}
                  >
                    "
                  </div>
                  <p
                    className="text-sm leading-relaxed flex-1 mb-5"
                    style={{ color: "var(--color-primary-700)" }}
                  >
                    {t.quote}
                  </p>
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold text-sm flex-shrink-0"
                      style={{ background: "var(--gradient-primary)" }}
                    >
                      {t.initials}
                    </div>
                    <div>
                      <p
                        className="font-bold text-sm"
                        style={{ color: "var(--color-primary-900)" }}
                      >
                        {t.name}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "var(--color-primary-500)" }}
                      >
                        {t.role}
                      </p>
                    </div>
                  </div>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ══ CTA Banner ════════════════════════════════════════════════ */}
      <section
        className="py-20 text-white text-center relative overflow-hidden"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, var(--color-primary-300) 0%, transparent 55%), radial-gradient(circle at 80% 50%, var(--color-primary-400) 0%, transparent 55%)",
          }}
        />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <FadeIn>
            <div className="text-5xl mb-5">🌾</div>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              Ready to Work With Us?
            </h2>
            <p className="text-base opacity-80 mb-8 max-w-lg mx-auto">
              Whether you need fresh products, certified seedlings, or expert
              farm advice — we're just a call or message away.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <motion.div
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href={WHATSAPP_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-bold text-sm bg-white shadow-lg"
                  style={{ color: "var(--color-primary-800)" }}
                >
                  Book a Consultation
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
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-bold text-sm text-white"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "1px solid rgba(255,255,255,0.25)",
                  }}
                >
                  Browse Products
                </Link>
              </motion.div>
              <motion.div
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
              >
                <a
                  href="tel:+237652220880"
                  className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-bold text-sm text-white"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "1px solid rgba(255,255,255,0.25)",
                  }}
                >
                  📞 +237 652 220 880
                </a>
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
