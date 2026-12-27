"use client";

import { useState } from "react";
import { stopCounting } from "@/lib/visitor-id";

export function StopCounting() {
  const [message, setMessage] = useState("");
  return (
    <div>
      <button
        type="button"
        className="rounded-xl border border-[var(--color-primary-600)] px-5 py-2.5 text-base font-bold text-[var(--color-primary-700)] hover:bg-[var(--color-primary-50)]"
        onClick={() => {
          try {
            stopCounting();
            setMessage("Done. Visits from this browser are no longer counted.");
          } catch {
            setMessage("Your browser blocks storage, so your visits are not counted.");
          }
        }}
      >
        Don&apos;t count my visits
      </button>
      <p role="status" className="mt-2 text-base">{message}</p>
    </div>
  );
}
