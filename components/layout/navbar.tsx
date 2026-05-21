"use client";

// components/layout/navbar.tsx
// Kings Life Enterprise - Yaoundé, Cameroon

import Link from "next/link";
import { useState, useEffect } from "react";
import { Menu, X, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";

const EASE = [0.22, 1, 0.36, 1] as [number, number, number, number];

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  {
    href: "/services",
    label: "Services",
    submenu: [
      { href: "/services/poultry", label: "🐔 Poultry Farming" },
      { href: "/services/plantations", label: "🌿 Plantations" },
      { href: "/services/nurseries", label: "🌱 Nurseries" },
      { href: "/services/consultation", label: "📋 Farm Consultancy" },
    ],
  },
  { href: "/farm", label: "Our Farm" },
  { href: "/products", label: "Products" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => {
      const currentScrollY = window.scrollY;

      setScrolled(currentScrollY > 24);

      if (currentScrollY > lastScrollY && currentScrollY > 100) {
        setVisible(false);
      } else {
        setVisible(true);
      }

      setLastScrollY(currentScrollY);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [lastScrollY]);

  const isActive = (href: string) => pathname === href;

  return (
    <motion.header
      className="sticky top-0 z-30"
      initial={{ y: 0 }}
      animate={{ y: visible ? 0 : -120 }}
      transition={{ duration: 0.3, ease: EASE }}
    >
      {/* ── Top bar ── */}
      <motion.div
        className="hidden md:flex items-center justify-between px-6 py-1.5 text-xs text-white"
        style={{ background: "var(--color-primary-900)" }}
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE }}
      >
        <div className="flex items-center gap-4 opacity-90">
          <span className="flex items-center gap-1.5">
            {/* Leaf / organic icon */}
            <svg
              width="12"
              height="12"
              fill="currentColor"
              viewBox="0 0 24 24"
              aria-hidden="true"
            >
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20C19 20 22 3 22 3c-1 2-8 2-8 2 2-4 8-3 8-3C22 3 17 8 17 8z" />
            </svg>
            Certified Organic Farm
          </span>
          <span className="opacity-40">•</span>
          <span>📍 Obili, Yaoundé, Cameroon</span>
          <span className="opacity-40">•</span>
          <span>🕐 Mon – Sat, 07 am – 06 pm</span>
        </div>
        <div className="flex items-center gap-3">
          <a
            href="mailto:kingslifeenterpriseltd@gmail.com"
            className="opacity-75 hover:opacity-100 transition-opacity"
          >
            ✉ kingslifeenterpriseltd@gmail.com
          </a>
          <span className="opacity-40">•</span>
          <a
            href="#"
            className="opacity-75 hover:opacity-100 transition-opacity"
          >
            EN
          </a>
        </div>
      </motion.div>

      {/* ── Main nav ── */}
      <motion.div
        className={cn(
          "transition-shadow duration-500 border-b",
          scrolled
            ? "shadow-md border-[var(--color-primary-200)]"
            : "border-[var(--color-primary-100)]",
        )}
        style={{
          background: scrolled ? "rgba(255,255,255,0.97)" : "#ffffff",
          backdropFilter: scrolled ? "blur(12px)" : "none",
        }}
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: EASE, delay: 0.1 }}
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          {/* Logo */}
          <motion.div whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}>
            <Link href="/" className="flex items-center gap-2.5">
              <span
                className="h-9 w-9 rounded-lg flex items-center justify-center text-white font-bold text-sm shadow-md"
                style={{ background: "var(--gradient-primary)" }}
              >
                K
              </span>
              <div>
                <p
                  className="font-bold text-sm leading-tight"
                  style={{ color: "var(--color-primary-900)" }}
                >
                  Kings Life
                </p>
                <p
                  className="text-[10px] leading-tight tracking-wide uppercase"
                  style={{ color: "var(--color-primary-600)" }}
                >
                  Enterprise
                </p>
              </div>
            </Link>
          </motion.div>

          {/* Desktop nav links */}
          <nav className="hidden lg:flex items-center gap-1 text-sm">
            {links.map(({ href, label, submenu }, i) => (
              <div
                key={href}
                className="relative"
                onMouseEnter={() => submenu && setActiveDropdown(href)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.15 + i * 0.07,
                    duration: 0.4,
                    ease: EASE,
                  }}
                >
                  <Link
                    href={href}
                    className={cn(
                      "px-4 py-2 rounded-lg font-medium flex items-center gap-1 transition-colors",
                      isActive(href)
                        ? "text-[var(--color-primary-600)] bg-[var(--color-primary-50)]"
                        : "text-[var(--color-primary-800)]",
                    )}
                    onMouseEnter={(e) =>
                      !isActive(href) &&
                      (e.currentTarget.style.background =
                        "var(--color-primary-50)")
                    }
                    onMouseLeave={(e) =>
                      !isActive(href) &&
                      (e.currentTarget.style.background = "transparent")
                    }
                  >
                    {label}
                    {submenu && <ChevronDown size={14} />}
                  </Link>
                </motion.div>

                {/* Dropdown */}
                {submenu && (
                  <AnimatePresence>
                    {activeDropdown === href && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2, ease: EASE }}
                        className="absolute top-full left-0 mt-1 w-56 bg-white rounded-xl shadow-lg border overflow-hidden"
                        style={{ borderColor: "var(--color-primary-200)" }}
                      >
                        {submenu.map((item, idx) => (
                          <Link
                            key={item.href}
                            href={item.href}
                            className="block px-4 py-3 text-sm hover:bg-[var(--color-primary-50)] transition-colors"
                            style={{ color: "var(--color-primary-800)" }}
                          >
                            <motion.div
                              initial={{ opacity: 0, x: -10 }}
                              animate={{ opacity: 1, x: 0 }}
                              transition={{ delay: idx * 0.05 }}
                            >
                              {item.label}
                            </motion.div>
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                )}
              </div>
            ))}
          </nav>

          {/* Right: phone + CTA */}
          <motion.div
            className="hidden lg:flex items-center gap-4"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, ease: EASE, delay: 0.25 }}
          >
            <a
              href="tel:+237652220880"
              className="flex items-center gap-2 text-sm"
            >
              <div
                className="h-9 w-9 rounded-full flex items-center justify-center"
                style={{ background: "var(--color-primary-100)" }}
              >
                <svg
                  width="15"
                  height="15"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  style={{ color: "var(--color-primary-700)" }}
                  aria-hidden="true"
                >
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.69 12 19.79 19.79 0 0 1 1.61 3.18 2 2 0 0 1 3.6 1h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L7.91 8.6a16 16 0 0 0 6 6l.94-.94a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 21.73 16z" />
                </svg>
              </div>
              <div>
                <p
                  className="text-[10px] uppercase tracking-wide"
                  style={{ color: "var(--color-primary-500)" }}
                >
                  Call Us
                </p>
                <p
                  className="font-bold text-sm"
                  style={{ color: "var(--color-primary-900)" }}
                >
                  +237 652 220 880
                </p>
              </div>
            </a>

            <motion.div
              whileHover={{ scale: 1.04, y: -1 }}
              whileTap={{ scale: 0.97 }}
            >
              <Link
                href="/contact"
                className="rounded-xl px-5 py-2.5 text-sm font-semibold text-white shadow-md flex items-center gap-1.5"
                style={{ background: "var(--gradient-primary)" }}
              >
                Book Consultation
                <svg
                  width="14"
                  height="14"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
          </motion.div>

          {/* Mobile toggle */}
          <motion.button
            className="lg:hidden p-1.5 rounded-lg border"
            style={{
              borderColor: "var(--color-primary-200)",
              color: "var(--color-primary-800)",
            }}
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            whileTap={{ scale: 0.93 }}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={open ? "close" : "open"}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex"
              >
                {open ? <X size={20} /> : <Menu size={20} />}
              </motion.span>
            </AnimatePresence>
          </motion.button>
        </div>
      </motion.div>

      {/* ── Mobile menu ── */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
            className="lg:hidden overflow-hidden border-t"
            style={{
              background: "white",
              borderColor: "var(--color-primary-100)",
            }}
          >
            <div className="px-6 py-4 space-y-2 max-h-[calc(100vh-120px)] overflow-y-auto">
              {links.map(({ href, label, submenu }, i) => (
                <div key={href}>
                  <motion.div
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.06, duration: 0.3, ease: EASE }}
                  >
                    <Link
                      href={href}
                      onClick={() => !submenu && setOpen(false)}
                      className={cn(
                        "block px-3 py-2 rounded-lg text-sm font-medium",
                        isActive(href)
                          ? "bg-[var(--color-primary-50)] text-[var(--color-primary-700)]"
                          : "text-[var(--color-primary-800)]",
                      )}
                    >
                      {label}
                    </Link>
                  </motion.div>

                  {/* Mobile submenu */}
                  {submenu && (
                    <div className="ml-4 mt-1 space-y-1">
                      {submenu.map((item, idx) => (
                        <motion.div
                          key={item.href}
                          initial={{ x: -12, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{
                            delay: i * 0.06 + idx * 0.04,
                            duration: 0.25,
                          }}
                        >
                          <Link
                            href={item.href}
                            onClick={() => setOpen(false)}
                            className="block px-3 py-2 rounded-lg text-xs text-[var(--color-primary-700)] hover:bg-[var(--color-primary-50)]"
                          >
                            {item.label}
                          </Link>
                        </motion.div>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              <motion.div
                initial={{ x: -16, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{
                  delay: links.length * 0.06,
                  duration: 0.3,
                  ease: EASE,
                }}
              >
                <Link
                  href="/contact"
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-2.5 text-center text-sm font-semibold mt-3 text-white"
                  style={{ background: "var(--gradient-primary)" }}
                >
                  Book Consultation
                </Link>
              </motion.div>

              {/* Mobile contact info */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="pt-4 mt-4 border-t space-y-2"
                style={{ borderColor: "var(--color-primary-100)" }}
              >
                <a
                  href="tel:+237652220880"
                  className="text-sm text-[var(--color-primary-700)] flex items-center gap-2 hover:text-[var(--color-primary-900)]"
                >
                  📞 +237 652 220 880
                </a>
                <a
                  href="mailto:kingslifeenterpriseltd@gmail.com"
                  className="text-sm text-[var(--color-primary-700)] flex items-center gap-2 hover:text-[var(--color-primary-900)]"
                >
                  ✉ kingslifeenterpriseltd@gmail.com
                </a>
                <p className="text-xs text-[var(--color-primary-500)] flex items-center gap-2">
                  📍 Obili, Yaoundé, Cameroon
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
