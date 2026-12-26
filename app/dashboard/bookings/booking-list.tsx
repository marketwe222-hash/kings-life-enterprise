"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { BookingStatus } from "@prisma/client";
import { Mail, Phone, Trash2 } from "lucide-react";
import { card, dangerButton, errorBox, input } from "@/components/dashboard/styles";
import { deleteBooking, setBookingStatus } from "./actions";

type Booking = {
  id: string;
  status: BookingStatus;
  name: string;
  phone: string;
  email: string | null;
  topic: string;
  message: string | null;
  day: string;
  time: string;
  received: string;
};

const LABELS: Record<BookingStatus, string> = {
  NEW: "New",
  CONFIRMED: "Confirmed",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

export function BookingList({ bookings }: { bookings: Booking[] }) {
  const router = useRouter();
  const [filter, setFilter] = useState<BookingStatus | "ALL">("ALL");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const shown = bookings.filter((b) => filter === "ALL" || b.status === filter);

  async function run(work: () => Promise<void>) {
    setBusy(true);
    setError("");
    try {
      await work();
    } catch {
      setError("That did not work. Please try again.");
    } finally {
      setBusy(false);
      router.refresh();
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Bookings</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Consultation requests from the website. Call the customer to confirm.
          </p>
        </div>
        <select
          aria-label="Show bookings"
          value={filter}
          onChange={(e) => setFilter(e.target.value as BookingStatus | "ALL")}
          className={`${input} !w-auto`}
        >
          <option value="ALL">All bookings</option>
          {Object.entries(LABELS).map(([value, text]) => (
            <option key={value} value={value}>{text}</option>
          ))}
        </select>
      </div>
      {error && <p role="alert" className={errorBox}>{error}</p>}
      {shown.length === 0 ? (
        <p className={`${card} p-10 text-center text-sm text-[var(--color-text-muted)]`}>
          {bookings.length ? "No bookings with this status." : "No bookings yet. New requests appear here."}
        </p>
      ) : (
        <ul className="space-y-4">
          {shown.map((b) => (
            <li key={b.id} className={`${card} flex flex-col gap-4 p-5 md:flex-row md:items-start md:justify-between`}>
              <div className="min-w-0 space-y-1">
                <p className="font-semibold text-[var(--color-text)]">{b.name}</p>
                <p className="text-sm text-[var(--color-text)]">{b.topic} · {b.day}, {b.time.toLowerCase()}</p>
                <p className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
                  <a className="inline-flex items-center gap-1.5 text-[var(--color-link)] hover:underline" href={`tel:${b.phone.replace(/[^\d+]/g, "")}`}>
                    <Phone size={14} /> {b.phone}
                  </a>
                  {b.email && (
                    <a className="inline-flex items-center gap-1.5 text-[var(--color-link)] hover:underline" href={`mailto:${b.email}`}>
                      <Mail size={14} /> {b.email}
                    </a>
                  )}
                </p>
                {b.message && (
                  <p className="whitespace-pre-line break-words pt-1 text-sm text-[var(--color-text-muted)]">{b.message}</p>
                )}
                <p className="pt-1 text-xs text-[var(--color-text-subtle)]">Received {b.received}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <select
                  aria-label={`Status of ${b.name}'s booking`}
                  value={b.status}
                  disabled={busy}
                  onChange={(e) => run(() => setBookingStatus(b.id, e.target.value as BookingStatus))}
                  className={`${input} !w-auto`}
                >
                  {Object.entries(LABELS).map(([value, text]) => (
                    <option key={value} value={value}>{text}</option>
                  ))}
                </select>
                <button
                  type="button"
                  className={dangerButton}
                  disabled={busy}
                  aria-label={`Delete ${b.name}'s booking`}
                  onClick={() => {
                    if (confirm(`Delete ${b.name}'s booking? This cannot be undone.`)) run(() => deleteBooking(b.id));
                  }}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
