"use client";

// app/dashboard/settings/page.tsx
import { useState } from "react";
import { Save } from "lucide-react";

export default function SettingsPage() {
  const [siteName, setSiteName] = useState("Kings Life Enterprise");
  const [siteEmail, setSiteEmail] = useState("kingslifefarms@gmail.com");
  const [saved, setSaved] = useState(false);

  function handleSave() {
    // TODO: persist via API
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-text)]">
          Settings
        </h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          Manage your site configuration.
        </p>
      </div>

      {/* General */}
      <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-5">
        <h2 className="text-sm font-semibold text-[var(--color-text)]">
          General
        </h2>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[var(--color-text)]">
            Site name
          </label>
          <input
            value={siteName}
            onChange={(e) => setSiteName(e.target.value)}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text)] focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[var(--color-text)]">
            Contact email
          </label>
          <input
            type="email"
            value={siteEmail}
            onChange={(e) => setSiteEmail(e.target.value)}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text)] focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
          />
        </div>

        <button
          onClick={handleSave}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 transition-colors"
        >
          <Save size={14} />
          {saved ? "Saved!" : "Save changes"}
        </button>
      </section>

      {/* Danger zone */}
      <section className="rounded-xl border border-red-200 dark:border-red-900 bg-[var(--color-surface)] p-6 space-y-4">
        <h2 className="text-sm font-semibold text-[var(--color-danger)]">
          Danger zone
        </h2>
        <p className="text-sm text-[var(--color-text-muted)]">
          Destructive actions here cannot be undone. Proceed with caution.
        </p>
        <button className="rounded-lg border border-red-300 dark:border-red-800 px-4 py-2 text-sm font-medium text-[var(--color-danger)] hover:bg-[var(--color-danger-bg)] transition-colors">
          Reset all content
        </button>
      </section>
    </div>
  );
}
