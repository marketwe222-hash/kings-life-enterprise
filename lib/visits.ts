// lib/visits.ts — server only. Counts visits and reads them for the dashboard.
import { prisma } from "./prisma";

const DAY = 86_400_000;
const PAUSE = 30 * 60_000; // A visit ends after 30 minutes without a new page
const KEEP_DAYS = 365;
const MAX_PAGES = 50;
const CAMEROON = 3_600_000; // UTC+1, all year

type NewVisit = {
  visitorId: string;
  page: string;
  country: string | null;
  region: string | null;
  city: string | null;
  device: string;
  source: string | null;
};

export async function recordVisit({ page, ...visit }: NewVisit) {
  const now = new Date();
  const current = await prisma.visit.findFirst({
    where: {
      visitorId: visit.visitorId,
      lastSeenAt: { gt: new Date(now.getTime() - PAUSE) },
    },
    orderBy: { lastSeenAt: "desc" },
    select: { id: true, pages: true },
  });
  if (current) {
    // Reloading the same page is not a new page
    const add = current.pages.at(-1) !== page && current.pages.length < MAX_PAGES;
    await prisma.visit.update({
      where: { id: current.id },
      data: { lastSeenAt: now, ...(add && { pages: { push: page } }) },
    });
    return;
  }
  await prisma.visit.create({ data: { ...visit, pages: [page] } });
  // Now and then, remove what is older than a year
  if (Math.random() < 0.02)
    await prisma.visit.deleteMany({
      where: { startedAt: { lt: new Date(now.getTime() - KEEP_DAYS * DAY) } },
    });
}

/** Midnight in Cameroon, `days - 1` days ago. 1 means today. */
function startOf(days: number) {
  const today = Math.floor((Date.now() + CAMEROON) / DAY) * DAY - CAMEROON;
  return new Date(today - (days - 1) * DAY);
}

/** Null when it can't be read, so the Overview page always opens. */
export async function visitorsToday(): Promise<number | null> {
  try {
    const rows = await prisma.visit.groupBy({
      by: ["visitorId"],
      where: { startedAt: { gte: startOf(1) } },
    });
    return rows.length;
  } catch (err) {
    console.error("Could not count today's visitors:", err);
    return null;
  }
}

const countries = new Intl.DisplayNames("en", { type: "region" });
const REGIONS: Record<string, string> = {
  AD: "Adamawa", CE: "Centre", EN: "Far North", ES: "East", LT: "Littoral",
  NO: "North", NW: "North-West", OU: "West", SU: "South", SW: "South-West",
};

function countryName(code: string | null) {
  if (!code) return "Unknown";
  try {
    return countries.of(code) ?? code;
  } catch {
    return code;
  }
}

function placeName(v: { country: string | null; region: string | null; city: string | null }) {
  const region = v.country === "CM" && v.region ? REGIONS[v.region] : null;
  const parts = [v.city, region, v.country && countryName(v.country)];
  return parts.filter((p, i) => p && parts.indexOf(p) === i).join(", ") || "Unknown";
}

const PAGES: Record<string, string> = {
  "/": "Homepage", "/about": "About us", "/farm": "Our farm", "/products": "Products",
  "/blog": "Blog", "/contact": "Contact", "/services": "Services", "/privacy": "Privacy",
};

/** "/products/farm-eggs" becomes "Products: farm eggs" */
function pageName(path: string) {
  if (PAGES[path]) return PAGES[path];
  const [first, ...rest] = path.split("/").filter(Boolean);
  const group = PAGES[`/${first}`];
  return group && rest.length ? `${group}: ${rest.join(" ").replace(/-/g, " ")}` : path;
}

type Count = { name: string; visitors: number };

/** Everything for Dashboard > Visitors, or null before the table exists. */
export async function getVisitorReport(days: number) {
  const since = startOf(days);
  const where = { startedAt: { gte: since } };
  try {
    await prisma.visit.findFirst({ select: { id: true } });
  } catch (err) {
    if ((err as { code?: string }).code === "P2021") return null;
    throw err;
  }

  type Total = { visitors: number; visits: number; pages: number; returning: number };
  type Place = { country: string | null; region: string | null; city: string | null; visitors: number };
  const [[total], daily, byCountry, byCity, byPage, bySource, byDevice, recent] = await Promise.all([
    prisma.$queryRaw<Total[]>`
      SELECT count(DISTINCT v."visitorId")::int AS visitors,
             count(*)::int AS visits,
             coalesce(sum(cardinality(v."pages")), 0)::int AS pages,
             count(DISTINCT v."visitorId") FILTER (WHERE EXISTS (
               SELECT 1 FROM "Visit" e
               WHERE e."visitorId" = v."visitorId" AND e."startedAt" < v."startedAt"
             ))::int AS returning
      FROM "Visit" v WHERE v."startedAt" >= ${since}`,
    prisma.$queryRaw<{ day: string; visitors: number; visits: number }[]>`
      SELECT to_char("startedAt" + interval '1 hour', 'YYYY-MM-DD') AS day,
             count(DISTINCT "visitorId")::int AS visitors, count(*)::int AS visits
      FROM "Visit" WHERE "startedAt" >= ${since} GROUP BY 1`,
    prisma.$queryRaw<{ country: string | null; visitors: number }[]>`
      SELECT "country", count(DISTINCT "visitorId")::int AS visitors
      FROM "Visit" WHERE "startedAt" >= ${since} GROUP BY 1 ORDER BY 2 DESC, 1 LIMIT 10`,
    prisma.$queryRaw<Place[]>`
      SELECT "country", "region", "city", count(DISTINCT "visitorId")::int AS visitors
      FROM "Visit" WHERE "startedAt" >= ${since} AND "city" IS NOT NULL
      GROUP BY 1, 2, 3 ORDER BY 4 DESC, 3 LIMIT 10`,
    prisma.$queryRaw<Count[]>`
      SELECT p AS name, count(DISTINCT "visitorId")::int AS visitors
      FROM "Visit", unnest("pages") AS p WHERE "startedAt" >= ${since}
      GROUP BY 1 ORDER BY 2 DESC, 1 LIMIT 10`,
    prisma.$queryRaw<Count[]>`
      SELECT coalesce("source", 'Direct or unknown') AS name, count(DISTINCT "visitorId")::int AS visitors
      FROM "Visit" WHERE "startedAt" >= ${since} GROUP BY 1 ORDER BY 2 DESC, 1 LIMIT 10`,
    prisma.$queryRaw<Count[]>`
      SELECT "device" AS name, count(DISTINCT "visitorId")::int AS visitors
      FROM "Visit" WHERE "startedAt" >= ${since} GROUP BY 1 ORDER BY 2 DESC, 1`,
    prisma.visit.findMany({ where, orderBy: { startedAt: "desc" }, take: 50 }),
  ]);

  return {
    total,
    daily: Array.from({ length: days }, (_, i) => {
      const date = new Date(since.getTime() + i * DAY + CAMEROON);
      const found = daily.find((d) => d.day === date.toISOString().slice(0, 10));
      return {
        label: date.toLocaleDateString("en-GB", { day: "numeric", month: "short", timeZone: "UTC" }),
        visitors: found?.visitors ?? 0,
        visits: found?.visits ?? 0,
      };
    }),
    countries: byCountry.map((c) => ({ name: countryName(c.country), visitors: c.visitors })),
    cities: byCity.map((c) => ({ name: placeName(c), visitors: c.visitors })),
    pages: byPage.map((p) => ({ ...p, name: pageName(p.name) })),
    sources: bySource,
    devices: byDevice,
    recent: recent.map((v) => ({
      id: v.id,
      when: v.startedAt.toLocaleString("en-GB", {
        day: "numeric", month: "short", hour: "2-digit", minute: "2-digit", timeZone: "Africa/Douala",
      }),
      place: placeName(v),
      device: v.device,
      source: v.source ?? "Direct or unknown",
      pages: v.pages.map(pageName),
      minutes: Math.round((v.lastSeenAt.getTime() - v.startedAt.getTime()) / 60_000),
    })),
  };
}
