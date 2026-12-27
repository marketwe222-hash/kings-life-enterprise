// lib/visitor-id.ts — browser only. The random number that lets us count
// one person once. It holds nothing about them.
const KEY = "kl-visitor";
const OFF = "off";

/** The number, or null when this browser must not be counted. */
export function visitorId(): string | null {
  const nav = navigator as Navigator & { globalPrivacyControl?: boolean };
  if (nav.globalPrivacyControl || nav.doNotTrack === "1") return null;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === OFF) return null;
    if (saved) return saved;
    const id = crypto.randomUUID();
    localStorage.setItem(KEY, id);
    return id;
  } catch {
    return null; // Storage is blocked
  }
}

export function stopCounting() {
  localStorage.setItem(KEY, OFF);
}
