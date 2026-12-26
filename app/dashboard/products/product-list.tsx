"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowDown, ArrowUp, Eye, EyeOff, Pencil, Plus, Trash2 } from "lucide-react";
import { card, dangerButton, errorBox, plainButton, primaryButton } from "@/components/dashboard/styles";
import { deleteProduct, moveProduct, setProductVisible } from "./actions";

type Item = {
  id: string;
  slug: string;
  name: string;
  category: string;
  published: boolean;
  image: string | null;
};

export function ProductList({ products }: { products: Item[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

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
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Products</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Everything on the Products page, in this order. Changes show at once.
          </p>
        </div>
        <Link href="/dashboard/products/new" className={primaryButton}>
          <Plus size={16} /> Add product
        </Link>
      </div>
      {error && <p role="alert" className={errorBox}>{error}</p>}
      {products.length === 0 ? (
        <p className={`${card} p-10 text-center text-sm text-[var(--color-text-muted)]`}>
          No products yet. Add the first one.
        </p>
      ) : (
        <ul className={`${card} divide-y divide-[var(--color-border)]`}>
          {products.map((p, i) => (
            <li key={p.id} className="flex flex-wrap items-center gap-4 p-4">
              <div className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg bg-[var(--color-primary-50)] ${p.published ? "" : "opacity-40"}`}>
                {p.image && (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.image} alt="" loading="lazy" className="h-full w-full object-cover" />
                )}
              </div>
              <div className="min-w-40 flex-1">
                <Link href={`/dashboard/products/${p.id}`} className="font-medium text-[var(--color-text)] hover:underline">
                  {p.name}
                </Link>
                <p className="text-sm text-[var(--color-text-subtle)]">
                  {p.category}
                  {!p.published && " · Hidden from visitors"}
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" aria-label={`Move ${p.name} up`} className={plainButton} disabled={busy || i === 0} onClick={() => run(() => moveProduct(p.id, -1))}>
                  <ArrowUp size={14} />
                </button>
                <button type="button" aria-label={`Move ${p.name} down`} className={plainButton} disabled={busy || i === products.length - 1} onClick={() => run(() => moveProduct(p.id, 1))}>
                  <ArrowDown size={14} />
                </button>
                <Link href={`/dashboard/products/${p.id}`} className={plainButton}>
                  <Pencil size={14} /> Edit
                </Link>
                <button type="button" className={plainButton} disabled={busy} onClick={() => run(() => setProductVisible(p.id, !p.published))}>
                  {p.published ? <EyeOff size={14} /> : <Eye size={14} />}
                  {p.published ? "Hide" : "Show"}
                </button>
                <button
                  type="button"
                  className={dangerButton}
                  disabled={busy}
                  aria-label={`Delete ${p.name}`}
                  onClick={() => {
                    if (confirm(`Delete ${p.name}? This cannot be undone. To take it off the site for a while, use Hide.`))
                      run(() => deleteProduct(p.id));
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
