"use client";

// components/layout/footer.tsx — shown on every public page

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clock, LogIn, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { WHATSAPP_BOOKING_URL } from "@/lib/whatsapp";

const columns = [
  {
    title: "Explore",
    links: [
      ["About us", "/about"],
      ["Our farm", "/farm"],
      ["Products", "/products"],
      ["Blog", "/blog"],
      ["Contact", "/contact"],
    ],
  },
  {
    title: "Services",
    links: [
      ["Poultry farming", "/services/poultry"],
      ["Plantations", "/services/plantations"],
      ["Nurseries", "/services/nurseries"],
      ["Farm consultancy", "/services"],
    ],
  },
  {
    title: "Order",
    links: [
      ["Poultry & eggs", "/products?category=poultry"],
      ["Plantain & cassava", "/products?category=plantations"],
      ["Seedlings", "/products?category=nurseries"],
      ["Fertilizer", "/products?category=fertilizer"],
      ["Processed foods", "/products?category=processed"],
    ],
  },
] as const;

export function Footer() {
  const pathname = usePathname();
  if (/^\/(dashboard|auth)(\/|$)/.test(pathname)) return null;

  const link = "text-white/75 transition-colors hover:text-white hover:underline";
  const heading = "mb-4 text-base font-bold text-white";

  return (
    <footer className="relative bg-[var(--color-primary-900)] text-white">
      <div className="grid gap-10 px-6 pb-12 pt-14 sm:grid-cols-2 lg:grid-cols-[1.6fr_1fr_1fr_1fr_1.5fr]">
        <div className="sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/logo-badge.png" alt="" width={72} height={72} />
            <span className="text-2xl font-extrabold leading-tight">
              King&apos;s Life
              <span className="block text-sm font-bold tracking-[0.25em] text-white/75">SARL</span>
            </span>
          </Link>
          <p className="mt-5 max-w-sm leading-relaxed text-white/75">
            Modern agriculture for a better tomorrow. Poultry, plantations,
            nurseries and farm advice from Yaoundé, Cameroon.
          </p>
          <a
            href={WHATSAPP_BOOKING_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 font-bold text-[var(--color-primary-900)] transition-colors hover:bg-[var(--color-primary-100)]"
          >
            <MessageCircle size={18} /> Talk to us on WhatsApp
          </a>
        </div>

        {columns.map((column) => (
          <nav key={column.title} aria-label={column.title}>
            <h2 className={heading}>{column.title}</h2>
            <ul className="space-y-3">
              {column.links.map(([text, href]) => (
                <li key={text}>
                  <Link href={href} className={link}>{text}</Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        <div>
          <h2 className={heading}>Contact</h2>
          <ul className="space-y-4 text-white/75">
            <li className="flex gap-3">
              <Phone size={18} className="mt-1 shrink-0" aria-hidden="true" />
              <a href="tel:+237652220880" className={link}>+237 652 220 880</a>
            </li>
            <li className="flex gap-3">
              <Mail size={18} className="mt-1 shrink-0" aria-hidden="true" />
              <a href="mailto:kingslifeenterpriseltd@gmail.com" className={`${link} break-all`}>
                kingslifeenterpriseltd@gmail.com
              </a>
            </li>
            <li className="flex gap-3">
              <MapPin size={18} className="mt-1 shrink-0" aria-hidden="true" />
              <span>Obili, Yaoundé, Cameroon</span>
            </li>
            <li className="flex gap-3">
              <Clock size={18} className="mt-1 shrink-0" aria-hidden="true" />
              <span>Monday to Saturday, 7 am to 6 pm</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Extra space below, so the floating button never covers the last line */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 px-6 pb-24 pt-6 text-sm text-white/75">
        <p>© {new Date().getFullYear()} Kings Life SARL. All rights reserved.</p>
        <Link href="/privacy" className="hover:text-white hover:underline">Privacy</Link>
        <Link
          href="/auth/login"
          className="inline-flex items-center gap-2 rounded-lg border border-white/30 px-4 py-2 font-semibold text-white transition-colors hover:bg-white/10"
        >
          <LogIn size={16} /> Admin login
        </Link>
      </div>
    </footer>
  );
}
