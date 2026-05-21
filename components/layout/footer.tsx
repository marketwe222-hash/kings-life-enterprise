"use client";

// components/layout/footer.tsx
// Gettree dark green footer + Framer Motion scroll reveal

import Link from "next/link";
import { motion } from "framer-motion";

export function Footer() {
  return (
    <footer
      style={{
        background: "var(--color-primary-900)",
        borderTop: "1px solid var(--color-primary-800)",
      }}
    >
      {/* Wave transition from white sections above */}
      <div className="w-full overflow-hidden leading-none -mt-1">
        <svg
          viewBox="0 0 1440 60"
          preserveAspectRatio="none"
          className="w-full h-10 rotate-180"
          aria-hidden="true"
        >
          <path
            d="M0,30 C360,60 1080,0 1440,30 L1440,60 L0,60 Z"
            fill="white"
          />
        </svg>
      </div>

      <motion.div
        className="mx-auto max-w-6xl px-6 py-6 flex flex-col sm:flex-row items-center justify-between gap-4"
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-40px" }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      >
        {/* Brand */}
        <div
          className="flex items-center gap-2 text-sm"
          style={{ color: "rgba(255,255,255,0.70)" }}
        >
          <span
            className="h-5 w-5 rounded flex items-center justify-center text-white font-bold text-xs"
            style={{ background: "var(--color-primary-600)" }}
          >
            K
          </span>
          <span>
            © {new Date().getFullYear()} Kings Life Enterprise. All rights
            reserved.
          </span>
        </div>

        {/* Links */}
        <div
          className="flex items-center gap-4 text-xs"
          style={{ color: "rgba(255,255,255,0.45)" }}
        >
          {["Privacy", "Terms"].map((label) => (
            <motion.a
              key={label}
              href="#"
              whileHover={{ color: "#ffffff" }}
              className="transition-colors"
            >
              {label}
            </motion.a>
          ))}
          <motion.span whileHover={{ color: "#ffffff" }}>
            <Link href="/auth/login" className="transition-colors">
              Admin
            </Link>
          </motion.span>
        </div>
      </motion.div>
    </footer>
  );
}
