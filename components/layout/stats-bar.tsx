// components/layout/stats-bar.tsx

const stats = [
  { value: "12+", label: "Years of excellence" },
  { value: "300+", label: "Clients served" },
  { value: "98%", label: "Client satisfaction" },
  { value: "40+", label: "Expert consultants" },
];

export function StatsBar() {
  return (
    <section className="px-6 py-4">
      <div className="mx-auto max-w-6xl glass rounded-2xl px-8 py-10 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
        {stats.map(({ value, label }) => (
          <div key={label}>
            <p className="text-3xl font-bold gradient-text">{value}</p>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              {label}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
