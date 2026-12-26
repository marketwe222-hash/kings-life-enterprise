"use client";

// components/booking/booking-popup.tsx
// "Book a consultation" button that stays in the corner and opens WhatsApp,
// and a small card that opens by itself from time to time. The card also
// offers a form, whose requests go to Dashboard > Bookings.

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, MessageCircle, X } from "lucide-react";
import { bookSession } from "@/app/actions/booking";
import { MAX_DAYS_AHEAD, TIMES, TOPICS, cameroonDay, dayProblem } from "@/lib/booking";
import { WHATSAPP_BOOKING_URL } from "@/lib/whatsapp";

// ── When the card opens by itself. Change these numbers to taste. ─────
const FIRST_AFTER_SECONDS = 20;
const REPEAT_EVERY_MINUTES = 4;
const QUIET_DAYS_AFTER_BOOKING = 7;

const BOOKED_KEY = "kings-life-booked-at";

function bookedRecently() {
  try {
    const at = Number(localStorage.getItem(BOOKED_KEY));
    return Date.now() - at < QUIET_DAYS_AFTER_BOOKING * 86_400_000;
  } catch {
    return false;
  }
}

/** True while opening the card would interrupt the visitor. */
function isBusy() {
  const el = document.activeElement;
  const typing =
    el instanceof HTMLElement && el.matches("input, textarea, select, iframe");
  return typing || document.hidden || document.body.style.overflow === "hidden";
}

type View = "closed" | "invite" | "form" | "done";

export function BookingPopup() {
  const pathname = usePathname();
  const [view, setView] = useState<View>("closed");
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const nameRef = useRef<HTMLInputElement>(null);
  const buttonRef = useRef<HTMLAnchorElement>(null);
  const opened = useRef(false);

  // Not in the dashboard, and not on a product's own page, where the
  // visitor is busy ordering.
  const isPublicPage = !/^\/(dashboard|auth|products\/.+)(\/|$)/.test(pathname);

  useEffect(() => {
    if (!isPublicPage || view !== "closed") return;
    let timer: ReturnType<typeof setTimeout>;
    const plan = (ms: number) => {
      timer = setTimeout(() => {
        if (bookedRecently()) return;
        if (isBusy()) return plan(15_000);
        opened.current = true;
        setView("invite");
      }, ms);
    };
    plan(
      opened.current ? REPEAT_EVERY_MINUTES * 60_000 : FIRST_AFTER_SECONDS * 1000,
    );
    return () => clearTimeout(timer);
  }, [isPublicPage, view]);

  const close = useCallback(() => {
    opened.current = true;
    setView("closed");
    setError("");
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  // Any link to "#book" on the site opens the card.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = e.target instanceof Element ? e.target : null;
      if (!el?.closest('a[href$="#book"]')) return;
      e.preventDefault();
      setView("invite");
    };
    // "true": run before the page's own link handling
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  useEffect(() => {
    if (view === "closed") return;
    if (view === "form") nameRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, close]);

  if (!isPublicPage) return null;

  function rememberBooking() {
    try {
      localStorage.setItem(BOOKED_KEY, String(Date.now()));
    } catch {
      // Private browsing: the card may simply open again later.
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const problem = dayProblem(String(form.get("day")));
    if (problem) return setError(problem);

    setError("");
    setSending(true);
    try {
      const result = await bookSession(form);
      if (!result.ok) return setError(result.error);
      rememberBooking();
      setView("done");
    } catch {
      setError("We could not reach the server. Check your connection and try again.");
    } finally {
      setSending(false);
    }
  }

  const field =
    "w-full rounded-xl border border-[var(--color-primary-200)] bg-white px-3 py-2.5 text-sm text-[var(--color-primary-900)] outline-none focus:border-[var(--color-primary-500)]";
  const label = "block text-xs font-semibold text-[var(--color-primary-800)] mb-1";
  const primary =
    "rounded-xl px-4 py-3 text-sm font-bold text-white bg-[var(--color-primary-600)] hover:bg-[var(--color-primary-700)] transition-colors disabled:opacity-60";

  return (
    <div className="fixed bottom-4 right-4 left-4 sm:left-auto z-40 flex flex-col items-end gap-3 pointer-events-none">
      <AnimatePresence>
        {view !== "closed" && (
          <motion.div
            key="card"
            role="dialog"
            aria-labelledby="booking-title"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 24 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-auto w-full sm:w-96 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-2xl bg-white shadow-2xl border border-[var(--color-primary-100)]"
          >
            <div className="flex items-start justify-between gap-3 bg-[var(--color-primary-900)] px-5 py-4 text-white">
              <h2 id="booking-title" className="text-lg font-bold leading-snug">
                {view === "done" ? "Request received" : "Talk to a farm expert"}
              </h2>
              <button
                type="button"
                onClick={close}
                aria-label="Close"
                className="-m-1 rounded-lg p-1 hover:bg-white/15"
              >
                <X size={20} />
              </button>
            </div>

            {view === "invite" && (
              <div className="p-5">
                <p className="text-sm text-[var(--color-primary-900)]">
                  Planning a farm, or want more from the one you have? Book a
                  consultation with our team and choose the day that suits you.
                </p>
                <a
                  href={WHATSAPP_BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    rememberBooking();
                    close();
                  }}
                  className={`${primary} mt-4 flex w-full items-center justify-center gap-2`}
                >
                  <MessageCircle size={18} />
                  Book on WhatsApp
                </a>
                <div className="mt-2 flex justify-between text-sm font-semibold text-[var(--color-primary-800)]">
                  <button
                    type="button"
                    onClick={() => setView("form")}
                    className="rounded-lg px-2 py-2 hover:bg-[var(--color-primary-50)]"
                  >
                    Use the form instead
                  </button>
                  <button
                    type="button"
                    onClick={close}
                    className="rounded-lg px-2 py-2 hover:bg-[var(--color-primary-50)]"
                  >
                    Not now
                  </button>
                </div>
              </div>
            )}

            {view === "form" && (
              <form onSubmit={submit} className="space-y-3 p-5">
                <div>
                  <label className={label} htmlFor="bk-name">Your name</label>
                  <input ref={nameRef} id="bk-name" name="name" required maxLength={100} autoComplete="name" className={field} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={label} htmlFor="bk-phone">Phone</label>
                    <input id="bk-phone" name="phone" type="tel" required maxLength={30} autoComplete="tel" placeholder="+237 6XX XXX XXX" className={field} />
                  </div>
                  <div>
                    <label className={label} htmlFor="bk-email">Email (optional)</label>
                    <input id="bk-email" name="email" type="email" maxLength={200} autoComplete="email" className={field} />
                  </div>
                </div>
                <div>
                  <label className={label} htmlFor="bk-topic">What do you need help with?</label>
                  <select id="bk-topic" name="topic" required defaultValue="" className={field}>
                    <option value="" disabled>Choose one</option>
                    {TOPICS.map((t) => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className={label} htmlFor="bk-day">Day (Mon to Sat)</label>
                    <input id="bk-day" name="day" type="date" required min={cameroonDay(1)} max={cameroonDay(MAX_DAYS_AHEAD)} className={field} />
                  </div>
                  <div>
                    <label className={label} htmlFor="bk-time">Time</label>
                    <select id="bk-time" name="time" className={field}>
                      {TIMES.map((t) => <option key={t}>{t}</option>)}
                    </select>
                  </div>
                </div>
                <div>
                  <label className={label} htmlFor="bk-message">Anything we should know? (optional)</label>
                  <textarea id="bk-message" name="message" rows={2} maxLength={2000} className={field} />
                </div>
                <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
                {error && (
                  <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>
                )}
                <button type="submit" disabled={sending} className={`${primary} w-full`}>
                  {sending ? "Sending…" : "Request this session"}
                </button>
              </form>
            )}

            {view === "done" && (
              <div className="p-5 text-center" role="status">
                <CheckCircle2 size={40} className="mx-auto text-[var(--color-primary-500)]" />
                <p className="mt-3 text-sm text-[var(--color-primary-900)]">
                  Thank you. Our team will call you to confirm the day and time.
                </p>
                <button type="button" onClick={close} className={`${primary} mt-4 w-full`}>
                  Close
                </button>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      <a
        ref={buttonRef}
        href={WHATSAPP_BOOKING_URL}
        target="_blank"
        rel="noopener noreferrer"
        onClick={rememberBooking}
        className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[var(--color-primary-600)] px-5 py-3 text-sm font-bold text-white shadow-xl ring-2 ring-white/70 hover:bg-[var(--color-primary-700)] transition-colors"
      >
        <MessageCircle size={18} />
        Book a consultation
      </a>
    </div>
  );
}
