"use client";

// app/dashboard/page.tsx
import { useAuth } from "@/contexts/auth-context";
import { Users, Activity, CheckCircle, TrendingUp } from "lucide-react";

const stats = [
  {
    label: "Total Users",
    value: "—",
    icon: Users,
    color: "text-primary-600",
    bg: "bg-primary-50 dark:bg-primary-950",
  },
  {
    label: "Active Sessions",
    value: "—",
    icon: Activity,
    color: "text-secondary-700",
    bg: "bg-secondary-50 dark:bg-secondary-950",
  },
  {
    label: "System Status",
    value: "OK",
    icon: CheckCircle,
    color: "text-primary-600",
    bg: "bg-primary-50 dark:bg-primary-950",
  },
  {
    label: "Growth This Month",
    value: "—",
    icon: TrendingUp,
    color: "text-secondary-700",
    bg: "bg-secondary-50 dark:bg-secondary-950",
  },
];

export default function DashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-text)]">
          Welcome back, {user?.name?.split(" ")[0]} 👋
        </h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          Here&apos;s what&apos;s happening in Kings Life today.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map(({ label, value, icon: Icon, color, bg }) => (
          <div
            key={label}
            className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-5 shadow-sm flex items-start gap-4"
          >
            <div className={`${bg} ${color} rounded-lg p-2.5 flex-shrink-0`}>
              <Icon size={18} />
            </div>
            <div>
              <p className="text-xs font-medium text-[var(--color-text-subtle)] uppercase tracking-wide">
                {label}
              </p>
              <p className={`mt-0.5 text-2xl font-bold ${color}`}>{value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] p-6">
        <h2 className="text-sm font-semibold text-[var(--color-text)] mb-4">
          Recent Activity
        </h2>
        <p className="text-sm text-[var(--color-text-muted)]">
          No recent activity yet.
        </p>
      </div>
    </div>
  );
}
