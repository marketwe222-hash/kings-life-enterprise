"use client";

// app/about/page.tsx
// Kings Life SARL — About Us Page

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { WHATSAPP_BOOKING_URL } from "@/lib/whatsapp";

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
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y: 32 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

// ── Data ──────────────────────────────────────────────────────────

const coreValues = [
  {
    icon: "🌱",
    title: "Sustainability",
    desc: "Every decision we make is rooted in care for the land — farming in harmony with nature so future generations can thrive.",
  },
  {
    icon: "🤝",
    title: "Integrity",
    desc: "From seed to table, we operate with full transparency. What we say is what we do — no shortcuts, no compromises.",
  },
  {
    icon: "💡",
    title: "Innovation",
    desc: "We blend traditional African farming wisdom with modern agri-science, constantly seeking smarter, cleaner methods.",
  },
  {
    icon: "🏘️",
    title: "Community",
    desc: "We invest in the people around us — creating jobs, supporting local suppliers, and sharing knowledge freely.",
  },
  {
    icon: "✅",
    title: "Quality",
    desc: "Our products meet the highest standards. Every harvest, every bird, every seedling is tended with meticulous care.",
  },
  {
    icon: "🌍",
    title: "Impact",
    desc: "Beyond profit — we measure success by the positive change we create in Cameroon's food ecosystem.",
  },
];

const timeline = [
  {
    year: "2015",
    title: "The Beginning",
    desc: "Kings Life SARL was founded on a modest plot in Obili, Yaoundé, with a flock of 200 broiler chickens and a bold vision.",
  },
  {
    year: "2017",
    title: "Plantations Launched",
    desc: "We expanded into plantain and cassava cultivation, responding to local food demand and creating 15 new jobs.",
  },
  {
    year: "2019",
    title: "Nurseries & Seedlings",
    desc: "Our nursery division opened, supplying certified seedlings to over 80 small-scale farmers across the Centre Region.",
  },
  {
    year: "2021",
    title: "Consultancy Division",
    desc: "Leveraging years of experience, we launched our farm consultancy service — guiding new farmers from plan to harvest.",
  },
  {
    year: "2023",
    title: "Organic Certification",
    desc: "Kings Life became one of the few certified organic farms in Cameroon, validating our commitment to clean farming.",
  },
  {
    year: "2025",
    title: "Scaling Impact",
    desc: "Today we operate across 4 integrated divisions, partner with 200+ farmers, and serve thousands of families each year.",
  },
];

const team = [
  {
    name: "Emmanuel Nkeng",
    role: "Founder & CEO",
    bio: "20+ years in agribusiness. Emmanuel built Kings Life from the ground up with a mission to transform Cameroonian agriculture.",
    initials: "EN",
    color: "var(--color-primary-700)",
  },
  {
    name: "Grace Mballa",
    role: "Head of Plantations",
    bio: "An agronomist with a passion for soil health, Grace oversees our plantation operations and crop rotation programs.",
    initials: "GM",
    color: "var(--color-primary-500)",
  },
  {
    name: "Samuel Owona",
    role: "Poultry Manager",
    bio: "Samuel ensures our flock meets the highest welfare and quality standards, with 12 years of hands-on poultry expertise.",
    initials: "SO",
    color: "var(--color-primary-800)",
  },
  {
    name: "Diane Fotso",
    role: "Lead Consultant",
    bio: "Diane has guided over 150 smallholder farmers to profitability through practical, context-specific farm plans.",
    initials: "DF",
    color: "var(--color-secondary-600)",
  },
];

const certifications = [
  {
    icon: "🌿",
    label: "Certified Organic Farm",
    body: "Cameroon Agri-Cert, 2023",
  },
  {
    icon: "🏅",
    label: "Best Agri-SME Award",
    body: "Centre Region Business Forum, 2022",
  },
  {
    icon: "🔬",
    label: "Food Safety Compliant",
    body: "National Standards Agency of Cameroon",
  },
  {
    icon: "🌐",
    label: "FAO Partner Farm",
    body: "UN Food & Agriculture Organisation",
  },
];

const whyUs = [
  { stat: "10+", label: "Years of Experience" },
  { stat: "200+", label: "Farmers Partnered" },
  { stat: "4", label: "Integrated Divisions" },
  { stat: "5,000+", label: "Families Served Yearly" },
];

// ── Page ──────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <main className="overflow-x-hidden">
      {/* ── Hero ── */}
      <section
        className="relative min-h-[52vh] flex items-center justify-center text-white overflow-hidden"
        style={{ background: "var(--gradient-hero)" }}
      >
        {/* Decorative circles */}
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full opacity-10"
          style={{ background: "var(--color-primary-400)" }}
        />
        <div
          className="absolute -bottom-16 -left-16 w-72 h-72 rounded-full opacity-10"
          style={{ background: "var(--color-primary-300)" }}
        />

        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto py-20">
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: EASE }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest mb-6"
            style={{
              background: "rgba(255,255,255,0.12)",
              border: "1px solid rgba(255,255,255,0.2)",
            }}
          >
            🌿 Our Story
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.1 }}
            className="text-4xl md:text-6xl font-extrabold leading-tight mb-6"
          >
            Growing Food.{" "}
            <span style={{ color: "var(--color-primary-300)" }}>
              Building Lives.
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: EASE, delay: 0.2 }}
            className="text-lg md:text-xl leading-relaxed opacity-85 max-w-2xl mx-auto"
          >
            Kings Life SARL is a certified organic farm based in Yaoundé,
            Cameroon — dedicated to sustainable agriculture, food security, and
            empowering local farming communities.
          </motion.p>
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

      {/* ── Why Choose Us ── */}
      <section className="py-16 bg-white">
        <div className="w-full px-6">
          <FadeIn className="text-center mb-14">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--color-primary-500)" }}
            >
              Why Kings Life
            </span>
            <h2
              className="text-3xl md:text-4xl font-extrabold mt-2"
              style={{ color: "var(--color-primary-900)" }}
            >
              Trusted by Families & Farmers
            </h2>
          </FadeIn>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {whyUs.map((item, i) => (
              <FadeIn key={item.label} delay={i * 0.08}>
                <div
                  className="rounded-2xl p-8 text-center"
                  style={{
                    background: "var(--color-primary-50)",
                    border: "1px solid var(--color-primary-100)",
                  }}
                >
                  <p
                    className="text-4xl md:text-5xl font-extrabold"
                    style={{ color: "var(--color-primary-600)" }}
                  >
                    {item.stat}
                  </p>
                  <p
                    className="text-sm font-medium mt-2"
                    style={{ color: "var(--color-primary-800)" }}
                  >
                    {item.label}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>

          {/* Story text */}
          <div className="mt-16 grid md:grid-cols-2 gap-12 items-center">
            <FadeIn>
              <h3
                className="text-2xl md:text-3xl font-bold mb-5"
                style={{ color: "var(--color-primary-900)" }}
              >
                Our Story & Mission
              </h3>
              <div
                className="space-y-4 text-base leading-relaxed"
                style={{ color: "var(--color-primary-800)" }}
              >
                <p>
                  Kings Life SARL was born from a simple but powerful
                  belief: that Cameroon's soil holds the potential to feed its
                  people well — if farmed with care, knowledge, and integrity.
                </p>
                <p>
                  Founded in 2015 in Obili, Yaoundé, we started with a modest
                  poultry operation and a commitment to organic practices at a
                  time when few local farms were thinking this way. Today, we
                  operate four integrated divisions — poultry, plantations,
                  nurseries, and farm consultancy — serving thousands of
                  families and partnering with hundreds of smallholder farmers.
                </p>
                <p>
                  Our mission is to build a sustainable agricultural ecosystem
                  in Cameroon: one that is environmentally responsible,
                  economically viable, and deeply rooted in community.
                </p>
              </div>
              <motion.div
                whileHover={{ scale: 1.04, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="mt-8 inline-block"
              >
                <Link
                  href="/contact"
                  className="rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-md inline-flex items-center gap-2"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  Work With Us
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
            </FadeIn>

            <FadeIn delay={0.15}>
              {/* Visual placeholder */}
              <div
                className="relative rounded-3xl overflow-hidden aspect-[4/3] flex items-center justify-center"
                style={{ background: "var(--gradient-hero)" }}
              >
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle at 30% 70%, var(--color-primary-300) 0%, transparent 60%), radial-gradient(circle at 70% 20%, var(--color-primary-400) 0%, transparent 50%)",
                  }}
                />
                <div className="relative z-10 text-center text-white p-8">
                  <div className="text-6xl mb-4">🌿</div>
                  <p className="font-bold text-xl">Kings Life Farm</p>
                  <p className="text-sm opacity-75 mt-1">
                    Obili, Yaoundé, Cameroon
                  </p>
                  <div className="mt-6 flex justify-center gap-4 text-xs opacity-80">
                    <span
                      className="px-3 py-1 rounded-full"
                      style={{ background: "rgba(255,255,255,0.15)" }}
                    >
                      🐔 Poultry
                    </span>
                    <span
                      className="px-3 py-1 rounded-full"
                      style={{ background: "rgba(255,255,255,0.15)" }}
                    >
                      🌾 Plantations
                    </span>
                    <span
                      className="px-3 py-1 rounded-full"
                      style={{ background: "rgba(255,255,255,0.15)" }}
                    >
                      🌱 Nurseries
                    </span>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Core Values ── */}
      <section
        className="py-20"
        style={{ background: "var(--color-primary-50)" }}
      >
        <div className="w-full px-6">
          <FadeIn className="text-center mb-14">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--color-primary-500)" }}
            >
              What We Stand For
            </span>
            <h2
              className="text-3xl md:text-4xl font-extrabold mt-2"
              style={{ color: "var(--color-primary-900)" }}
            >
              Our Core Values
            </h2>
          </FadeIn>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {coreValues.map((v, i) => (
              <FadeIn key={v.title} delay={i * 0.07}>
                <motion.div
                  whileHover={{
                    y: -4,
                    boxShadow: "0 16px 40px rgba(46,139,71,0.12)",
                  }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-2xl p-7 h-full"
                  style={{ border: "1px solid var(--color-primary-100)" }}
                >
                  <div className="text-3xl mb-4">{v.icon}</div>
                  <h3
                    className="font-bold text-lg mb-2"
                    style={{ color: "var(--color-primary-900)" }}
                  >
                    {v.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--color-primary-700)" }}
                  >
                    {v.desc}
                  </p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Timeline ── */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <FadeIn className="text-center mb-14">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--color-primary-500)" }}
            >
              Our Journey
            </span>
            <h2
              className="text-3xl md:text-4xl font-extrabold mt-2"
              style={{ color: "var(--color-primary-900)" }}
            >
              A Decade of Growth
            </h2>
          </FadeIn>

          <div className="relative">
            {/* Vertical line */}
            <div
              className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 -translate-x-px"
              style={{ background: "var(--color-primary-100)" }}
            />

            <div className="space-y-10">
              {timeline.map((item, i) => {
                const isLeft = i % 2 === 0;
                return (
                  <FadeIn key={item.year} delay={i * 0.08}>
                    <div
                      className={`relative flex items-start gap-6 md:gap-0 ${isLeft ? "md:flex-row" : "md:flex-row-reverse"}`}
                    >
                      {/* Content */}
                      <div
                        className={`md:w-[calc(50%-2rem)] pl-14 md:pl-0 ${isLeft ? "md:pr-10 md:text-right" : "md:pl-10 md:text-left"}`}
                      >
                        <div
                          className="inline-block px-3 py-1 rounded-full text-xs font-bold mb-2"
                          style={{
                            background: "var(--color-primary-100)",
                            color: "var(--color-primary-700)",
                          }}
                        >
                          {item.year}
                        </div>
                        <h3
                          className="font-bold text-base mb-1"
                          style={{ color: "var(--color-primary-900)" }}
                        >
                          {item.title}
                        </h3>
                        <p
                          className="text-sm leading-relaxed"
                          style={{ color: "var(--color-primary-700)" }}
                        >
                          {item.desc}
                        </p>
                      </div>

                      {/* Dot */}
                      <div
                        className="absolute left-6 md:left-1/2 w-4 h-4 rounded-full border-2 border-white -translate-x-1/2 mt-1 flex-shrink-0"
                        style={{
                          background: "var(--color-primary-500)",
                          boxShadow: "0 0 0 4px var(--color-primary-100)",
                        }}
                      />

                      {/* Spacer for opposite side */}
                      <div className="hidden md:block md:w-[calc(50%-2rem)]" />
                    </div>
                  </FadeIn>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ── Team ── */}
      <section
        className="py-20"
        style={{ background: "var(--color-primary-50)" }}
      >
        <div className="w-full px-6">
          <FadeIn className="text-center mb-14">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--color-primary-500)" }}
            >
              The People
            </span>
            <h2
              className="text-3xl md:text-4xl font-extrabold mt-2"
              style={{ color: "var(--color-primary-900)" }}
            >
              Meet Our Team
            </h2>
            <p
              className="mt-3 text-sm max-w-xl mx-auto"
              style={{ color: "var(--color-primary-700)" }}
            >
              Passionate professionals united by a love for the land and a
              vision for Cameroon's agricultural future.
            </p>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.08}>
                <motion.div
                  whileHover={{ y: -5 }}
                  transition={{ duration: 0.25 }}
                  className="bg-white rounded-2xl p-6 text-center h-full"
                  style={{ border: "1px solid var(--color-primary-100)" }}
                >
                  {/* Avatar */}
                  <div
                    className="w-16 h-16 rounded-full mx-auto mb-4 flex items-center justify-center text-white font-bold text-lg shadow-md"
                    style={{ background: member.color }}
                  >
                    {member.initials}
                  </div>
                  <h3
                    className="font-bold text-sm"
                    style={{ color: "var(--color-primary-900)" }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className="text-xs font-semibold uppercase tracking-wide mt-0.5 mb-3"
                    style={{ color: "var(--color-primary-500)" }}
                  >
                    {member.role}
                  </p>
                  <p
                    className="text-xs leading-relaxed"
                    style={{ color: "var(--color-primary-700)" }}
                  >
                    {member.bio}
                  </p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Certifications ── */}
      <section className="py-20 bg-white">
        <div className="w-full px-6">
          <FadeIn className="text-center mb-14">
            <span
              className="text-xs font-bold uppercase tracking-widest"
              style={{ color: "var(--color-primary-500)" }}
            >
              Recognition
            </span>
            <h2
              className="text-3xl md:text-4xl font-extrabold mt-2"
              style={{ color: "var(--color-primary-900)" }}
            >
              Certifications & Awards
            </h2>
          </FadeIn>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {certifications.map((cert, i) => (
              <FadeIn key={cert.label} delay={i * 0.08}>
                <motion.div
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.2 }}
                  className="rounded-2xl p-6 text-center"
                  style={{
                    background: "var(--gradient-hero)",
                    color: "white",
                  }}
                >
                  <div className="text-3xl mb-3">{cert.icon}</div>
                  <p className="font-bold text-sm mb-1">{cert.label}</p>
                  <p className="text-xs opacity-70">{cert.body}</p>
                </motion.div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section
        className="py-20 text-white text-center relative overflow-hidden"
        style={{ background: "var(--gradient-hero)" }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 50%, var(--color-primary-300) 0%, transparent 60%), radial-gradient(circle at 80% 50%, var(--color-primary-400) 0%, transparent 60%)",
          }}
        />
        <div className="relative z-10 max-w-2xl mx-auto px-6">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-extrabold mb-4">
              Ready to Grow Together?
            </h2>
            <p className="text-base opacity-80 mb-8">
              Whether you're a family looking for fresh produce, a farmer
              seeking guidance, or a partner looking to invest — we'd love to
              hear from you.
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
                  className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-sm bg-white shadow-lg"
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
                  href="/services"
                  className="inline-flex items-center gap-2 rounded-xl px-7 py-3.5 font-semibold text-sm text-white"
                  style={{
                    background: "rgba(255,255,255,0.15)",
                    border: "1px solid rgba(255,255,255,0.25)",
                  }}
                >
                  Explore Our Services
                </Link>
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </section>
    </main>
  );
}
