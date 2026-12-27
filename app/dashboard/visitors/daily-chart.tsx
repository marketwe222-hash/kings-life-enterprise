"use client";

import { useState } from "react";

type Day = { label: string; visitors: number; visits: number };

/** A round number at or above the highest day */
function topOf(most: number) {
  if (most <= 4) return 4;
  const size = 10 ** Math.floor(Math.log10(most));
  return [1, 2, 4, 5, 6, 8, 10].map((n) => n * size).find((n) => n >= most && n % 2 === 0) ?? most;
}

export function DailyChart({ days }: { days: Day[] }) {
  const [active, setActive] = useState<number | null>(null);
  const top = topOf(Math.max(...days.map((d) => d.visitors)));
  const every = Math.ceil(days.length / 6);
  const shown = active === null ? null : days[active];

  return (
    <div>
      <div className="flex gap-3">
        <div className="flex h-48 flex-col justify-between text-right text-xs tabular-nums text-[var(--color-text-subtle)]" aria-hidden="true">
          {[top, top / 2, 0].map((n) => <span key={n} className="-my-2">{n.toLocaleString("en")}</span>)}
        </div>
        <div className="relative h-48 min-w-0 flex-1">
          <div className="absolute inset-0 flex flex-col justify-between" aria-hidden="true">
            {[0, 1, 2].map((n) => <div key={n} className="border-t border-primary-100 dark:border-primary-900" />)}
          </div>
          <div className="relative flex h-full" onMouseLeave={() => setActive(null)}>
            {days.map((d, i) => (
              <div
                key={d.label}
                className={`flex h-full min-w-0 flex-1 items-end justify-center px-px ${i === active ? "bg-primary-500/10" : ""}`}
                onMouseEnter={() => setActive(i)}
                onClick={() => setActive(i)}
              >
                <div
                  className="w-full max-w-6 rounded-t bg-primary-500 dark:bg-primary-400"
                  style={{ height: `${(d.visitors / top) * 100}%` }}
                />
              </div>
            ))}
          </div>
          {shown && active !== null && (
            <div
              className="pointer-events-none absolute top-0 z-10 whitespace-nowrap rounded-lg bg-primary-950 px-3 py-2 text-xs text-white shadow-lg"
              style={
                active < days.length / 2
                  ? { left: `${((active + 1) / days.length) * 100}%` }
                  : { right: `${((days.length - active) / days.length) * 100}%` }
              }
            >
              <span className="block text-sm font-semibold">{shown.visitors} unique</span>
              {shown.label} · {shown.visits} {shown.visits === 1 ? "visit" : "visits"}
            </div>
          )}
        </div>
      </div>
      <div className="mt-2 flex pl-8 text-xs text-[var(--color-text-subtle)]" aria-hidden="true">
        {days.map((d, i) => (
          <span key={d.label} className="relative h-4 min-w-0 flex-1">
            {(days.length - 1 - i) % every === 0 && (
              <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap">{d.label}</span>
            )}
          </span>
        ))}
      </div>
      <details className="mt-3 text-sm text-[var(--color-text-muted)]">
        <summary className="cursor-pointer">Show the numbers</summary>
        <div className="mt-2 max-h-64 overflow-y-auto">
          <table className="w-full max-w-sm text-left">
            <thead>
              <tr>{["Day", "Unique visitors", "Visits"].map((h) => <th key={h} scope="col" className="py-1 font-medium">{h}</th>)}</tr>
            </thead>
            <tbody className="tabular-nums">
              {[...days].reverse().map((d) => (
                <tr key={d.label}><td className="py-1">{d.label}</td><td>{d.visitors}</td><td>{d.visits}</td></tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </div>
  );
}
