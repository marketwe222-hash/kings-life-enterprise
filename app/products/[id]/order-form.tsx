"use client";

import { useState } from "react";
import { MessageCircle, Phone } from "lucide-react";
import { whatsappLink } from "@/lib/whatsapp";

export function OrderForm({
  name,
  variants,
  minOrder,
}: {
  name: string;
  variants: string[];
  minOrder: string | null;
}) {
  const [variant, setVariant] = useState(variants[0] ?? "");
  const [quantity, setQuantity] = useState("");
  const [notes, setNotes] = useState("");

  const details = [
    `Product: ${name}`,
    variant && `Type: ${variant}`,
    quantity.trim() && `Quantity: ${quantity.trim()}`,
    notes.trim() && `Notes: ${notes.trim()}`,
  ].filter(Boolean);
  const message = `Hello Kings Life SARL, I would like to order:\n\n${details.join("\n")}`;

  const label = "mb-1.5 block font-semibold text-[var(--color-primary-900)]";
  const field =
    "w-full rounded-xl border border-[var(--color-primary-200)] bg-white px-4 py-3 text-[var(--color-primary-900)] outline-none focus:border-[var(--color-primary-500)]";

  return (
    <div className="mt-8 space-y-5">
      {variants.length > 0 && <fieldset>
        <legend className={label}>Choose a type</legend>
        <div className="flex flex-wrap gap-2">
          {variants.map((v) => (
            <label
              key={v}
              className="cursor-pointer rounded-full border border-[var(--color-primary-300)] px-4 py-2 font-semibold text-[var(--color-primary-800)] transition-colors hover:bg-[var(--color-primary-50)] has-[:checked]:border-[var(--color-primary-700)] has-[:checked]:bg-[var(--color-primary-700)] has-[:checked]:text-white has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-[var(--color-primary-400)]"
            >
              <input
                type="radio"
                name="variant"
                value={v}
                checked={variant === v}
                onChange={() => setVariant(v)}
                className="sr-only"
              />
              {v}
            </label>
          ))}
        </div>
      </fieldset>}

      <div>
        <label className={label} htmlFor="quantity">How many?</label>
        <input
          id="quantity"
          value={quantity}
          maxLength={60}
          onChange={(e) => setQuantity(e.target.value)}
          placeholder={minOrder ? `At least ${minOrder}` : ""}
          className={field}
        />
      </div>

      <div>
        <label className={label} htmlFor="notes">Delivery place or notes (optional)</label>
        <textarea
          id="notes"
          rows={2}
          value={notes}
          maxLength={500}
          onChange={(e) => setNotes(e.target.value)}
          className={field}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <a
          href={whatsappLink(message)}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--color-primary-600)] px-6 py-4 text-lg font-bold text-white transition-colors hover:bg-[var(--color-primary-700)]"
        >
          <MessageCircle size={20} /> Order on WhatsApp
        </a>
        <a
          href="tel:+237652220880"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--color-primary-300)] px-6 py-4 font-bold text-[var(--color-primary-800)] transition-colors hover:bg-[var(--color-primary-50)]"
        >
          <Phone size={18} /> Call us
        </a>
      </div>
      <p className="text-sm text-gray-600">
        WhatsApp opens with your order written. Press send and we will confirm the
        price and delivery.
      </p>
    </div>
  );
}
