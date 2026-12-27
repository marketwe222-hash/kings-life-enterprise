"use client";

// Tells the server which public page was opened. See lib/visits.ts.
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { visitorId } from "@/lib/visitor-id";

export function VisitCounter() {
  const pathname = usePathname();

  useEffect(() => {
    if (/^\/(dashboard|auth)(\/|$)/.test(pathname)) return;
    const visitor = visitorId();
    if (!visitor) return;
    fetch("/api/visit", {
      method: "POST",
      keepalive: true,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ visitor, page: pathname, from: document.referrer }),
    }).catch(() => {}); // Counting must never disturb the visitor
  }, [pathname]);

  return null;
}
