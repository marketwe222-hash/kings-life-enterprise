"use client";

// app/dashboard/content/page.tsx
import { useState } from "react";
import { Save, Eye } from "lucide-react";

const sections = ["Hero", "Services", "About", "Contact"] as const;
type Section = (typeof sections)[number];

const defaultContent: Record<Section, { heading: string; body: string }> = {
  Hero: {
    heading: "Building businesses that last.",
    body: "Kings Life Enterprise delivers world-class consulting...",
  },
  Services: {
    heading: "What we do",
    body: "Comprehensive enterprise services crafted around your unique business challenges.",
  },
  About: {
    heading: "A legacy of corporate excellence",
    body: "Founded over a decade ago, Kings Life Enterprise has grown...",
  },
  Contact: {
    heading: "Ready to grow?",
    body: "Let's talk about how Kings Life Enterprise can help you achieve your next milestone.",
  },
};

export default function ContentEditorPage() {
  const [active, setActive] = useState<Section>("Hero");
  const [content, setContent] = useState(defaultContent);
  const [saved, setSaved] = useState(false);

  function handleSave() {
    // TODO: persist to DB via API route
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">
            Content Editor
          </h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Edit the public landing page copy.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] px-3 py-2 text-sm text-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)] transition-colors"
          >
            <Eye size={14} /> Preview
          </a>
          <button
            onClick={handleSave}
            className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 transition-colors"
          >
            <Save size={14} />
            {saved ? "Saved!" : "Save"}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-[200px_1fr] gap-6">
        {/* Section tabs */}
        <div className="flex md:flex-col gap-1">
          {sections.map((s) => (
            <button
              key={s}
              onClick={() => setActive(s)}
              className={`rounded-lg px-3 py-2 text-sm font-medium text-left transition-colors ${
                active === s
                  ? "bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-400"
                  : "text-[var(--color-text-muted)] hover:bg-[var(--color-surface-raised)] hover:text-[var(--color-text)]"
              }`}
            >
              {s}
            </button>
          ))}
        </div>

        {/* Editor panel */}
        <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-5">
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-[var(--color-text)]">
              Heading
            </label>
            <input
              value={content[active].heading}
              onChange={(e) =>
                setContent((prev) => ({
                  ...prev,
                  [active]: { ...prev[active], heading: e.target.value },
                }))
              }
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text)] focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
            />
          </div>
          <div className="space-y-1.5">
            <label className="block text-sm font-medium text-[var(--color-text)]">
              Body text
            </label>
            <textarea
              rows={6}
              value={content[active].body}
              onChange={(e) =>
                setContent((prev) => ({
                  ...prev,
                  [active]: { ...prev[active], body: e.target.value },
                }))
              }
              className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text)] focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
            />
          </div>

          {/* Live preview */}
          <div className="rounded-lg bg-[var(--color-surface-raised)] border border-[var(--color-border)] p-4">
            <p className="text-xs text-[var(--color-text-subtle)] mb-2 uppercase tracking-wide font-medium">
              Preview
            </p>
            <p className="font-bold text-[var(--color-text)]">
              {content[active].heading}
            </p>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              {content[active].body}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
