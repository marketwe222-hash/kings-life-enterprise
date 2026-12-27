import Link from "next/link";
import { redirect } from "next/navigation";
import { card, plainButton } from "@/components/dashboard/styles";
import { getAdmin } from "@/lib/admin";
import { cn } from "@/lib/utils";
import { getVisitorReport } from "@/lib/visits";
import { DailyChart } from "./daily-chart";

const RANGES = [
  { days: 1, label: "Today" },
  { days: 7, label: "7 days" },
  { days: 30, label: "30 days" },
  { days: 90, label: "90 days" },
];
const muted = "text-[var(--color-text-muted)]";

function Ranking({ title, rows }: { title: string; rows: { name: string; visitors: number }[] }) {
  const most = Math.max(1, ...rows.map((r) => r.visitors));
  return (
    <section className={`${card} p-5`}>
      <h2 className="mb-4 font-semibold text-[var(--color-text)]">{title}</h2>
      {rows.length === 0 ? (
        <p className={`text-sm ${muted}`}>Nothing yet.</p>
      ) : (
        <ul className="space-y-3">
          {rows.map((r) => (
            <li key={r.name} className="text-sm">
              <div className="flex justify-between gap-4 text-[var(--color-text)]">
                <span className="min-w-0 break-words">{r.name}</span>
                <span className="font-medium tabular-nums">{r.visitors.toLocaleString("en")}</span>
              </div>
              <div className="mt-1.5 h-1.5" aria-hidden="true">
                <div className="h-full rounded-r bg-primary-500 dark:bg-primary-400" style={{ width: `${(r.visitors / most) * 100}%` }} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default async function VisitorsPage({
  searchParams,
}: {
  searchParams: Promise<{ days?: string }>;
}) {
  if (!(await getAdmin())) redirect("/auth/login");
  const wanted = Number((await searchParams).days);
  const days = RANGES.some((r) => r.days === wanted) ? wanted : 30;
  const report = await getVisitorReport(days);

  if (!report)
    return (
      <div className={`${card} p-8`}>
        <h1 className="text-xl font-semibold text-[var(--color-text)]">Visitors is not set up yet</h1>
        <p className={`mt-2 text-sm ${muted}`}>
          The database needs one more table. Run <code>npx prisma migrate dev --name add_visits</code> in the
          project folder, then reload this page.
        </p>
      </div>
    );

  const { total } = report;
  const tiles = [
    ["Unique visitors", total.visitors, "Each phone or computer counted once"],
    ["Visits", total.visits, "The same person can visit again"],
    ["Pages opened", total.pages, "In all visits together"],
    ["Came back", total.returning, "Visitors who had been here before"],
  ] as const;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Visitors</h1>
          <p className={`mt-1 text-sm ${muted}`}>
            Who visits the site and from where. Your own visits don&apos;t count while you are signed in.
          </p>
        </div>
        <nav aria-label="Period" className="flex flex-wrap gap-2">
          {RANGES.map((r) => (
            <Link
              key={r.days}
              href={`/dashboard/visitors?days=${r.days}`}
              aria-current={r.days === days ? "page" : undefined}
              className={cn(plainButton, r.days === days && "border-primary-600 bg-primary-600 text-white hover:bg-primary-700 hover:text-white")}
            >
              {r.label}
            </Link>
          ))}
        </nav>
      </div>

      <dl className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {tiles.map(([label, value, help]) => (
          <div key={label} className={`${card} p-5`}>
            <dt className={`text-sm ${muted}`}>{label}</dt>
            <dd className="mt-1 text-3xl font-semibold text-[var(--color-text)]">{value.toLocaleString("en")}</dd>
            <dd className="mt-1 text-xs text-[var(--color-text-subtle)]">{help}</dd>
          </div>
        ))}
      </dl>

      {total.visits === 0 ? (
        <p className={`${card} p-10 text-center text-sm ${muted}`}>
          No visits in this period. Counting starts when the live site has this update.
        </p>
      ) : (
        <>
          {days > 1 && (
            <section className={`${card} p-5`}>
              <h2 className="mb-4 font-semibold text-[var(--color-text)]">Unique visitors each day</h2>
              <DailyChart days={report.daily} />
            </section>
          )}
          <div className="grid gap-4 lg:grid-cols-2">
            <Ranking title="Countries" rows={report.countries} />
            <Ranking title="Towns and cities" rows={report.cities} />
            <Ranking title="Pages they look at" rows={report.pages} />
            <div className="space-y-4">
              <Ranking title="Where they come from" rows={report.sources} />
              <Ranking title="What they use" rows={report.devices} />
            </div>
          </div>
          <p className="text-xs text-[var(--color-text-subtle)]">
            These lists count unique visitors. Places come from the internet connection, so they are approximate:
            mobile networks can show a big city for people in other towns.
          </p>
          <section className={card}>
            <h2 className="p-5 pb-3 font-semibold text-[var(--color-text)]">Latest visits</h2>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[44rem] text-left text-sm">
                <thead className={`border-b border-[var(--color-border)] ${muted}`}>
                  <tr>
                    {["When", "Place", "Device", "Came from", "Pages opened"].map((h) => (
                      <th key={h} scope="col" className="px-5 py-2 font-medium">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--color-border)] text-[var(--color-text)]">
                  {report.recent.map((v) => (
                    <tr key={v.id} className="align-top">
                      <td className="whitespace-nowrap px-5 py-3">{v.when}</td>
                      <td className="px-5 py-3">{v.place}</td>
                      <td className="px-5 py-3">{v.device}</td>
                      <td className="px-5 py-3">{v.source}</td>
                      <td className="px-5 py-3">
                        {v.pages.slice(0, 6).join(" → ")}
                        {v.pages.length > 6 && ` and ${v.pages.length - 6} more`}
                        {v.minutes > 0 && <span className={muted}> ({v.minutes} min)</span>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </>
      )}
    </div>
  );
}
