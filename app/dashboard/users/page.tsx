"use client";

// app/dashboard/users/page.tsx
import { useState } from "react";
import { Search, UserPlus, Shield, User } from "lucide-react";

// Placeholder data — replace with real Prisma fetch
const mockUsers = [
  {
    id: "1",
    name: "Obed King",
    email: "obed@kingslife.com",
    role: "ADMIN",
    active: true,
    createdAt: "2024-01-10",
  },
  {
    id: "2",
    name: "Sarah Mensah",
    email: "sarah@kingslife.com",
    role: "USER",
    active: true,
    createdAt: "2024-03-22",
  },
  {
    id: "3",
    name: "James Osei",
    email: "james@kingslife.com",
    role: "USER",
    active: false,
    createdAt: "2024-05-01",
  },
];

export default function UsersPage() {
  const [search, setSearch] = useState("");

  const filtered = mockUsers.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">
            Users
          </h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Manage admin and staff accounts.
          </p>
        </div>
        <button className="inline-flex items-center gap-2 rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white hover:bg-primary-700 transition-colors">
          <UserPlus size={15} />
          Add user
        </button>
      </div>

      {/* Search */}
      <div className="relative max-w-sm">
        <Search
          size={15}
          className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-subtle)]"
        />
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search users…"
          className="w-full rounded-lg border border-[var(--color-border)] bg-[var(--color-surface)] pl-9 pr-3 py-2 text-sm text-[var(--color-text)] placeholder:text-[var(--color-text-subtle)] focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20 transition-all"
        />
      </div>

      {/* Table */}
      <div className="rounded-xl border border-[var(--color-border)] bg-[var(--color-surface)] overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-[var(--color-border)] bg-[var(--color-surface-raised)]">
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-text-subtle)] uppercase tracking-wide">
                Name
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-text-subtle)] uppercase tracking-wide hidden sm:table-cell">
                Email
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-text-subtle)] uppercase tracking-wide">
                Role
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-text-subtle)] uppercase tracking-wide hidden md:table-cell">
                Status
              </th>
              <th className="px-4 py-3 text-left text-xs font-medium text-[var(--color-text-subtle)] uppercase tracking-wide hidden lg:table-cell">
                Joined
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--color-border)]">
            {filtered.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-[var(--color-surface-raised)] transition-colors"
              >
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2.5">
                    <div className="h-7 w-7 rounded-full bg-secondary-700 flex items-center justify-center text-white text-xs font-semibold flex-shrink-0">
                      {user.name.charAt(0)}
                    </div>
                    <span className="font-medium text-[var(--color-text)]">
                      {user.name}
                    </span>
                  </div>
                </td>
                <td className="px-4 py-3 text-[var(--color-text-muted)] hidden sm:table-cell">
                  {user.email}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                      user.role === "ADMIN"
                        ? "bg-primary-50 text-primary-700 dark:bg-primary-950 dark:text-primary-400"
                        : "bg-secondary-50 text-secondary-700 dark:bg-secondary-950 dark:text-secondary-400"
                    }`}
                  >
                    {user.role === "ADMIN" ? (
                      <Shield size={10} />
                    ) : (
                      <User size={10} />
                    )}
                    {user.role}
                  </span>
                </td>
                <td className="px-4 py-3 hidden md:table-cell">
                  <span
                    className={`inline-block h-2 w-2 rounded-full ${user.active ? "bg-primary-500" : "bg-[var(--color-text-subtle)]"}`}
                  />
                  <span className="ml-1.5 text-[var(--color-text-muted)]">
                    {user.active ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-3 text-[var(--color-text-muted)] hidden lg:table-cell">
                  {user.createdAt}
                </td>
              </tr>
            ))}
            {filtered.length === 0 && (
              <tr>
                <td
                  colSpan={5}
                  className="px-4 py-8 text-center text-sm text-[var(--color-text-muted)]"
                >
                  No users found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
