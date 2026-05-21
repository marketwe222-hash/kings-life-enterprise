"use client";

// app/contact/page.tsx
// Kings Life Enterprise — Contact Page

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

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
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const initial =
    direction === "left"
      ? { opacity: 0, x: -28 }
      : direction === "right"
        ? { opacity: 0, x: 28 }
        : { opacity: 0, y: 24 };

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={initial}
      animate={inView ? { opacity: 1, x: 0, y: 0 } : {}}
      transition={{ duration: 0.65, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ─── Contact info items ────────────────────────────────────────── */
const contactItems = [
  {
    icon: "📞",
    label: "Phone",
    value: "+237 652 220 880",
    sub: "Mon – Sat, 07 am – 06 pm",
    href: "tel:+237652220880",
  },
  {
    icon: "✉️",
    label: "Email",
    value: "kingslifeenterpriseltd@gmail.com",
    sub: "We reply within 24 hours",
    href: "mailto:kingslifeenterpriseltd@gmail.com",
  },
  {
    icon: "📍",
    label: "Location",
    value: "Obili, Yaoundé",
    sub: "Centre Region, Cameroon",
    href: "https://maps.google.com/?q=Obili+Yaounde+Cameroon",
  },
  {
    icon: "🕐",
    label: "Working Hours",
    value: "Mon – Sat",
    sub: "07:00 am – 06:00 pm",
    href: null,
  },
];

const reasons = [
  { emoji: "🐔", label: "Order Poultry Products" },
  { emoji: "🌿", label: "Buy Plantains / Cassava" },
  { emoji: "🌱", label: "Get Seedlings / Suckers" },
  { emoji: "📋", label: "Book Farm Consultancy" },
  { emoji: "🏭", label: "Bulk / Wholesale Order" },
  { emoji: "💼", label: "Business Partnership" },
  { emoji: "❓", label: "General Inquiry" },
];

/* ─── Form ──────────────────────────────────────────────────────── */

type FormState = {
  name: string;
  phone: string;
  email: string;
  reason: string;
  message: string;
};

function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    email: "",
    reason: "",
    message: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const set =
    (k: keyof FormState) =>
    (
      e: React.ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) =>
      setForm((f) => ({ ...f, [k]: e.target.value }));

  const handleSubmit = async () => {
    if (!form.name || !form.phone || !form.message) return;
    setLoading(true);
    // ── Wire up to your API / email handler here ──
    await new Promise((r) => setTimeout(r, 1200)); // simulate network
    setLoading(false);
    setSent(true);
  };

  const inputClass =
    "w-full rounded-2xl px-4 py-3 text-sm outline-none transition-all bg-white";
  const inputStyle = {
    border: "1.5px solid var(--color-primary-200)",
    color: "var(--color-primary-900)",
  };
  const onFocus = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => (e.currentTarget.style.borderColor = "var(--color-primary-500)");
  const onBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => (e.currentTarget.style.borderColor = "var(--color-primary-200)");

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
        className="flex flex-col items-center justify-center text-center py-16 px-6"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{
            type: "spring",
            stiffness: 280,
            damping: 18,
            delay: 0.1,
          }}
          className="text-7xl mb-6"
        >
          ✅
        </motion.div>
        <h3
          className="font-extrabold text-2xl mb-3"
          style={{ color: "var(--color-primary-900)" }}
        >
          Message Sent!
        </h3>
        <p
          className="text-sm leading-relaxed max-w-sm"
          style={{ color: "var(--color-primary-700)" }}
        >
          Thank you, <strong>{form.name}</strong>! Our team will get back to you
          within 24 hours at <strong>{form.phone}</strong>
          {form.email ? ` or ${form.email}` : ""}.
        </p>
        <button
          onClick={() => {
            setSent(false);
            setForm({
              name: "",
              phone: "",
              email: "",
              reason: "",
              message: "",
            });
          }}
          className="mt-8 rounded-2xl px-7 py-3 text-sm font-bold text-white"
          style={{ background: "var(--gradient-primary)" }}
        >
          Send Another Message
        </button>
      </motion.div>
    );
  }

  return (
    <div className="p-8 sm:p-10 space-y-5">
      <div>
        <p
          className="text-xs font-bold uppercase tracking-widest mb-1"
          style={{ color: "var(--color-primary-500)" }}
        >
          Send Us a Message
        </p>
        <h2
          className="text-2xl font-extrabold"
          style={{ color: "var(--color-primary-900)" }}
        >
          How can we help you?
        </h2>
      </div>

      {/* Grid fields */}
      <div className="grid sm:grid-cols-2 gap-4">
        {/* Name */}
        <div>
          <label
            className="text-xs font-semibold block mb-1.5"
            style={{ color: "var(--color-primary-800)" }}
          >
            Full Name *
          </label>
          <input
            type="text"
            value={form.name}
            onChange={set("name")}
            placeholder="e.g. Marie Bello"
            className={inputClass}
            style={inputStyle}
            onFocus={onFocus}
            onBlur={onBlur}
          />
        </div>

        {/* Phone */}
        <div>
          <label
            className="text-xs font-semibold block mb-1.5"
            style={{ color: "var(--color-primary-800)" }}
          >
            Phone Number *
          </label>
          <input
            type="tel"
            value={form.phone}
            onChange={set("phone")}
            placeholder="+237 6XX XXX XXX"
            className={inputClass}
            style={inputStyle}
            onFocus={onFocus}
            onBlur={onBlur}
          />
        </div>

        {/* Email */}
        <div className="sm:col-span-2">
          <label
            className="text-xs font-semibold block mb-1.5"
            style={{ color: "var(--color-primary-800)" }}
          >
            Email Address (optional)
          </label>
          <input
            type="email"
            value={form.email}
            onChange={set("email")}
            placeholder="you@example.com"
            className={inputClass}
            style={inputStyle}
            onFocus={onFocus}
            onBlur={onBlur}
          />
        </div>

        {/* Reason */}
        <div className="sm:col-span-2">
          <label
            className="text-xs font-semibold block mb-1.5"
            style={{ color: "var(--color-primary-800)" }}
          >
            Reason for Contact
          </label>
          <select
            value={form.reason}
            onChange={set("reason")}
            className={inputClass}
            style={{ ...inputStyle, appearance: "none" }}
            onFocus={onFocus}
            onBlur={onBlur}
          >
            <option value="">Select a reason...</option>
            {reasons.map((r) => (
              <option key={r.label} value={r.label}>
                {r.emoji} {r.label}
              </option>
            ))}
          </select>
        </div>

        {/* Message */}
        <div className="sm:col-span-2">
          <label
            className="text-xs font-semibold block mb-1.5"
            style={{ color: "var(--color-primary-800)" }}
          >
            Message *
          </label>
          <textarea
            rows={5}
            value={form.message}
            onChange={set("message")}
            placeholder="Tell us what you need — product, quantity, location, or any questions..."
            className={`${inputClass} resize-none`}
            style={inputStyle}
            onFocus={onFocus}
            onBlur={onBlur}
          />
        </div>
      </div>

      {/* Quick reason pills */}
      <div>
        <p
          className="text-xs font-semibold mb-2"
          style={{ color: "var(--color-primary-600)" }}
        >
          Quick select:
        </p>
        <div className="flex flex-wrap gap-2">
          {reasons.map((r) => (
            <button
              key={r.label}
              type="button"
              onClick={() => setForm((f) => ({ ...f, reason: r.label }))}
              className="flex items-center gap-1 px-3 py-1.5 rounded-full text-xs font-semibold transition-all"
              style={
                form.reason === r.label
                  ? { background: "var(--gradient-primary)", color: "white" }
                  : {
                      background: "var(--color-primary-50)",
                      color: "var(--color-primary-700)",
                      border: "1px solid var(--color-primary-200)",
                    }
              }
            >
              {r.emoji} {r.label}
            </button>
          ))}
        </div>
      </div>

      {/* Submit */}
      <motion.button
        whileHover={{ scale: 1.02, y: -1 }}
        whileTap={{ scale: 0.97 }}
        onClick={handleSubmit}
        disabled={!form.name || !form.phone || !form.message || loading}
        className="w-full rounded-2xl py-3.5 text-sm font-bold text-white flex items-center justify-center gap-2 disabled:opacity-40 transition-opacity"
        style={{ background: "var(--gradient-primary)" }}
      >
        {loading ? (
          <>
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
              className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
            />
            Sending...
          </>
        ) : (
          <>
            Send Message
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
          </>
        )}
      </motion.button>

      <p
        className="text-xs text-center"
        style={{ color: "var(--color-primary-500)" }}
      >
        Prefer to call?{" "}
        <a
          href="tel:+237652220880"
          className="font-bold underline"
          style={{ color: "var(--color-primary-700)" }}
        >
          +237 652 220 880
        </a>
      </p>
    </div>
  );
}

/* ─── Page ──────────────────────────────────────────────────────── */

export default function ContactPage() {
  return (
    <main className="overflow-x-hidden">
      {/* ══ Hero ══════════════════════════════════════════════════════ */}
      <section
        className="relative overflow-hidden text-white"
        style={{ background: "var(--gradient-hero)" }}
      >
        {/* Dot texture */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "28px 28px",
          }}
        />
        {/* Blobs */}
        <div
          className="absolute -top-20 -right-20 w-80 h-80 rounded-full opacity-10"
          style={{ background: "var(--color-primary-400)" }}
        />
        <div
          className="absolute -bottom-10 -left-10 w-60 h-60 rounded-full opacity-10"
          style={{ background: "var(--color-primary-300)" }}
        />

        <div className="relative z-10 max-w-4xl mx-auto px-6 pt-20 pb-36 text-center">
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
            📬 Get In Touch
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-5"
          >
            Let's{" "}
            <span style={{ color: "var(--color-primary-300)" }}>
              Talk Farm.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="text-base md:text-lg opacity-85 max-w-xl mx-auto"
          >
            Whether you need fresh produce, certified seedlings, poultry, or
            expert farm advice — our team is ready to help. Reach out and we'll
            respond within 24 hours.
          </motion.p>
        </div>

        {/* Wave */}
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

      {/* ══ Main: form + info ═════════════════════════════════════════ */}
      <section className="bg-white pb-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 -mt-20 relative z-10">
          <div className="grid lg:grid-cols-5 gap-6 items-start">
            {/* ── Form card (3/5) ── */}
            <FadeIn direction="left" className="lg:col-span-3">
              <div
                className="bg-white rounded-3xl overflow-hidden"
                style={{
                  boxShadow: "0 24px 64px rgba(13,59,30,0.12)",
                  border: "1px solid var(--color-primary-100)",
                }}
              >
                <ContactForm />
              </div>
            </FadeIn>

            {/* ── Info sidebar (2/5) ── */}
            <FadeIn
              direction="right"
              delay={0.1}
              className="lg:col-span-2 space-y-4"
            >
              {/* Contact cards */}
              {contactItems.map((item, i) => (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    duration: 0.55,
                    ease: EASE,
                    delay: 0.15 + i * 0.07,
                  }}
                  whileHover={{ x: 4 }}
                >
                  {item.href ? (
                    <a
                      href={item.href}
                      target={
                        item.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel="noopener noreferrer"
                      className="flex items-center gap-4 bg-white rounded-2xl p-5 transition-all group"
                      style={{
                        border: "1px solid var(--color-primary-100)",
                        boxShadow: "0 2px 12px rgba(13,59,30,0.06)",
                      }}
                    >
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0 transition-all group-hover:scale-110"
                        style={{
                          background: "var(--color-primary-50)",
                          border: "1px solid var(--color-primary-100)",
                        }}
                      >
                        {item.icon}
                      </div>
                      <div className="min-w-0">
                        <p
                          className="text-[10px] font-bold uppercase tracking-widest mb-0.5"
                          style={{ color: "var(--color-primary-500)" }}
                        >
                          {item.label}
                        </p>
                        <p
                          className="font-bold text-sm truncate"
                          style={{ color: "var(--color-primary-900)" }}
                        >
                          {item.value}
                        </p>
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: "var(--color-primary-500)" }}
                        >
                          {item.sub}
                        </p>
                      </div>
                      <svg
                        className="ml-auto flex-shrink-0 opacity-30 group-hover:opacity-70 transition-opacity"
                        width="14"
                        height="14"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.5"
                        viewBox="0 0 24 24"
                        style={{ color: "var(--color-primary-700)" }}
                      >
                        <path d="M5 12h14M12 5l7 7-7 7" />
                      </svg>
                    </a>
                  ) : (
                    <div
                      className="flex items-center gap-4 bg-white rounded-2xl p-5"
                      style={{
                        border: "1px solid var(--color-primary-100)",
                        boxShadow: "0 2px 12px rgba(13,59,30,0.06)",
                      }}
                    >
                      <div
                        className="w-12 h-12 rounded-2xl flex items-center justify-center text-xl flex-shrink-0"
                        style={{
                          background: "var(--color-primary-50)",
                          border: "1px solid var(--color-primary-100)",
                        }}
                      >
                        {item.icon}
                      </div>
                      <div>
                        <p
                          className="text-[10px] font-bold uppercase tracking-widest mb-0.5"
                          style={{ color: "var(--color-primary-500)" }}
                        >
                          {item.label}
                        </p>
                        <p
                          className="font-bold text-sm"
                          style={{ color: "var(--color-primary-900)" }}
                        >
                          {item.value}
                        </p>
                        <p
                          className="text-xs mt-0.5"
                          style={{ color: "var(--color-primary-500)" }}
                        >
                          {item.sub}
                        </p>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}

              {/* WhatsApp CTA */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, ease: EASE, delay: 0.5 }}
              >
                <a
                  href="https://wa.me/237652220880"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 rounded-2xl p-5 text-white transition-all hover:opacity-90"
                  style={{ background: "#25D366" }}
                >
                  <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-xl flex-shrink-0">
                    💬
                  </div>
                  <div>
                    <p className="font-extrabold text-sm">Chat on WhatsApp</p>
                    <p className="text-xs opacity-80">
                      Quick replies, usually within the hour
                    </p>
                  </div>
                  <svg
                    className="ml-auto opacity-70"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    viewBox="0 0 24 24"
                  >
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </a>
              </motion.div>

              {/* Farm image */}
              <motion.div
                initial={{ opacity: 0, x: 24 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.55, ease: EASE, delay: 0.58 }}
                className="rounded-2xl overflow-hidden relative"
                style={{ height: "180px" }}
              >
                <img
                  src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80"
                  alt="Kings Life Farm"
                  className="w-full h-full object-cover"
                />
                <div
                  className="absolute inset-0 flex flex-col justify-end p-4"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(7,29,14,0.9) 0%, transparent 60%)",
                  }}
                >
                  <p className="text-white font-bold text-sm">
                    Kings Life Farm
                  </p>
                  <p className="text-white/65 text-xs">
                    Obili, Yaoundé, Cameroon
                  </p>
                </div>
              </motion.div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ══ Map section ═══════════════════════════════════════════════ */}
      <section className="pb-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <FadeIn className="mb-8">
            <div className="flex items-center justify-between flex-wrap gap-4">
              <div>
                <span
                  className="text-xs font-bold uppercase tracking-widest"
                  style={{ color: "var(--color-primary-500)" }}
                >
                  Find Us
                </span>
                <h2
                  className="text-2xl font-extrabold mt-1"
                  style={{ color: "var(--color-primary-900)" }}
                >
                  Visit Our Farm
                </h2>
              </div>
              <a
                href="https://maps.google.com/?q=Obili+Yaounde+Cameroon"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-bold text-white"
                style={{ background: "var(--gradient-primary)" }}
              >
                Open in Google Maps
                <svg
                  width="13"
                  height="13"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14L21 3" />
                </svg>
              </a>
            </div>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div
              className="rounded-3xl overflow-hidden relative"
              style={{
                height: "420px",
                border: "1px solid var(--color-primary-100)",
                boxShadow: "0 8px 32px rgba(13,59,30,0.08)",
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15919.123!2d11.5021!3d3.8480!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x108bcf7a309f7ddb%3A0x7f53c8c5ba9f99c3!2sObili%2C%20Yaound%C3%A9%2C%20Cameroon!5e0!3m2!1sen!2s!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Kings Life Enterprise Location"
              />
              {/* Map overlay pin card */}
              <div
                className="absolute top-5 left-5 bg-white rounded-2xl p-4 shadow-lg"
                style={{ border: "1px solid var(--color-primary-100)" }}
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                    style={{ background: "var(--gradient-primary)" }}
                  >
                    📍
                  </div>
                  <div>
                    <p
                      className="font-extrabold text-sm"
                      style={{ color: "var(--color-primary-900)" }}
                    >
                      Kings Life Enterprise
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "var(--color-primary-600)" }}
                    >
                      Obili, Yaoundé, Cameroon
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ══ FAQ ═══════════════════════════════════════════════════════ */}
      <section
        className="py-20"
        style={{ background: "var(--color-primary-50)" }}
      >
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <FadeIn className="text-center mb-12">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--color-primary-500)" }}
            >
              FAQ
            </span>
            <h2
              className="text-3xl md:text-4xl font-extrabold mt-2"
              style={{ color: "var(--color-primary-900)" }}
            >
              Common Questions
            </h2>
          </FadeIn>

          <div className="space-y-3">
            {[
              {
                q: "What is your minimum order quantity for poultry?",
                a: "For live broilers, our minimum is 5 birds. For day-old chicks, the minimum is 50 chicks. Eggs can be ordered from as little as 1 tray (30 eggs).",
              },
              {
                q: "Do you deliver to areas outside Yaoundé?",
                a: "Currently we deliver within Yaoundé and surrounding areas in the Centre Region. For further deliveries, please contact us to discuss logistics and pricing.",
              },
              {
                q: "How do I book a farm consultancy session?",
                a: "Simply fill out the contact form above or call us directly. We'll arrange a free 15-minute discovery call to understand your needs before proposing a plan.",
              },
              {
                q: "Are your products certified organic?",
                a: "Yes — Kings Life Enterprise is one of the few certified organic farms in Cameroon. We use zero synthetic pesticides, herbicides, or growth hormones across all divisions.",
              },
              {
                q: "Can I visit the farm directly?",
                a: "Absolutely! We welcome farm visits Monday to Saturday between 7 am and 6 pm. We recommend calling ahead so we can prepare and give you a proper tour.",
              },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.06}>
                <AccordionItem q={item.q} a={item.a} />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

/* ─── Accordion ─────────────────────────────────────────────────── */

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);

  return (
    <motion.div
      layout
      className="bg-white rounded-2xl overflow-hidden"
      style={{ border: "1px solid var(--color-primary-100)" }}
    >
      <button
        onClick={() => setOpen((v) => !v)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
      >
        <span
          className="font-semibold text-sm"
          style={{ color: "var(--color-primary-900)" }}
        >
          {q}
        </span>
        <motion.div
          animate={{ rotate: open ? 45 : 0 }}
          transition={{ duration: 0.25 }}
          className="flex-shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-bold text-lg"
          style={{
            background: open
              ? "var(--gradient-primary)"
              : "var(--color-primary-50)",
            color: open ? "white" : "var(--color-primary-600)",
            border: "1px solid var(--color-primary-100)",
          }}
        >
          +
        </motion.div>
      </button>

      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: EASE }}
        style={{ overflow: "hidden" }}
      >
        <p
          className="px-5 pb-5 text-sm leading-relaxed"
          style={{ color: "var(--color-primary-700)" }}
        >
          {a}
        </p>
      </motion.div>
    </motion.div>
  );
}
