"use client";

// app/dashboard/profile/page.tsx
import { useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import { Save, LogOut } from "lucide-react";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  const [name, setName] = useState(user?.name ?? "");
  const [email, setEmail] = useState(user?.email ?? "");
  const [saved, setSaved] = useState(false);

  function handleSave() {
    // TODO: PATCH /api/profile
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  }

  return (
    <div className="space-y-8 max-w-2xl">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-text)]">
          Profile
        </h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          Manage your account details.
        </p>
      </div>

      {/* Avatar + role */}
      <div className="flex items-center gap-4">
        <div className="h-14 w-14 rounded-full bg-secondary-700 flex items-center justify-center text-white text-xl font-semibold flex-shrink-0">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="font-semibold text-[var(--color-text)]">{user?.name}</p>
          <span className="inline-block mt-0.5 rounded-full bg-primary-50 dark:bg-primary-950 px-2 py-0.5 text-xs font-medium text-primary-700 dark:text-primary-400 capitalize">
            {user?.role?.toLowerCase()}
          </span>
        </div>
      </div>

      {/* Edit form */}
      <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6 space-y-5">
        <h2 className="text-sm font-semibold text-[var(--color-text)]">
          Account details
        </h2>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[var(--color-text)]">
            Full name
          </label>
          <input
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text)] focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[var(--color-text)]">
            Email
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-bg)] px-3 py-2 text-sm text-[var(--color-text)] focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
          />
        </div>

        <div className="space-y-1.5">
          <label className="block text-sm font-medium text-[var(--color-text)]">
            Role
          </label>
          <input
            disabled
            value={user?.role ?? ""}
            className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface-raised)] px-3 py-2 text-sm text-[var(--color-text-muted)] cursor-not-allowed"
          />
          <p className="text-xs text-[var(--color-text-subtle)]">
            Role can only be changed by a super admin.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="inline-flex items-center gap-1.5 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 transition-colors"
        >
          <Save size={14} />
          {saved ? "Saved!" : "Save changes"}
        </button>
      </section>

      {/* Sign out */}
      <section className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <h2 className="text-sm font-semibold text-[var(--color-text)] mb-3">
          Session
        </h2>
        <button
          onClick={() => logout()}
          className="inline-flex items-center gap-2 rounded-lg border border-[var(--color-border)] px-4 py-2 text-sm text-[var(--color-text-muted)] hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950 transition-colors"
        >
          <LogOut size={14} />
          Sign out
        </button>
      </section>
    </div>
  );
}
