import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { recordVisit } from "@/lib/visits";

const BOT = /bot|crawl|spider|slurp|preview|facebookexternalhit|whatsapp\/|headless|lighthouse|curl|wget|python/i;
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;

const done = () => new NextResponse(null, { status: 204 });

/** Vercel sends place names encoded, e.g. "Yaound%C3%A9". */
function place(value: string | null) {
  if (!value) return null;
  try {
    return decodeURIComponent(value).slice(0, 100);
  } catch {
    return null;
  }
}

/** "facebook.com" out of the full address, or null for our own pages. */
function sourceOf(from: unknown, ownHost: string) {
  try {
    const host = new URL(String(from)).hostname.replace(/^(www|m|l|lm)\./, "");
    return host && host !== ownHost.replace(/^www\./, "").split(":")[0]
      ? host.slice(0, 100)
      : null;
  } catch {
    return null;
  }
}

export async function POST(req: NextRequest) {
  // Only the live site counts, not a developer's computer or a preview.
  if (process.env.VERCEL_ENV !== "production") return done();

  const agent = req.headers.get("user-agent") ?? "";
  if (!agent || BOT.test(agent)) return done();
  if (req.headers.get("sec-fetch-site") === "cross-site") return done();

  const body = await req.json().catch(() => null);
  const visitorId = String(body?.visitor ?? "");
  const page = String(body?.page ?? "");
  if (!UUID.test(visitorId) || !/^\/[\w/-]{0,150}$/.test(page)) return done();

  try {
    // The team's own visits would spoil the numbers.
    const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
    if (token?.role === "ADMIN") return done();

    await recordVisit({
      visitorId,
      page,
      country: place(req.headers.get("x-vercel-ip-country")),
      region: place(req.headers.get("x-vercel-ip-country-region")),
      city: place(req.headers.get("x-vercel-ip-city")),
      device: /ipad|tablet|android(?!.*mobile)/i.test(agent)
        ? "Tablet"
        : /mobi|iphone|android/i.test(agent)
          ? "Phone"
          : "Computer",
      source: sourceOf(body.from, req.headers.get("host") ?? ""),
    });
  } catch (err) {
    console.error("Could not count the visit:", err);
  }
  return done();
}
