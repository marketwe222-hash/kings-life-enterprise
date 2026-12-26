// middleware.ts
import { NextResponse, type NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";

export default async function middleware(req: NextRequest) {
  const nextUrl = req.nextUrl;
  const token = await getToken({ req, secret: process.env.NEXTAUTH_SECRET });
  const isLoggedIn = !!token;

  const isAuthRoute = nextUrl.pathname.startsWith("/auth");
  const isDashboardRoute = nextUrl.pathname.startsWith("/dashboard");

  // Already logged in → skip login page, go to dashboard
  if (isLoggedIn && isAuthRoute) {
    return NextResponse.redirect(new URL("/dashboard", nextUrl));
  }

  // Not logged in → block dashboard
  if (!isLoggedIn && isDashboardRoute) {
    return NextResponse.redirect(new URL("/auth/login", nextUrl));
  }

  // Logged in, but not an admin → back to the public site
  if (isDashboardRoute && token?.role !== "ADMIN") {
    return NextResponse.redirect(new URL("/", nextUrl));
  }

  // Public pages (including "/") pass through freely
  return NextResponse.next();
}

export const config = {
  // Only run middleware on auth + dashboard routes — never on "/"
  matcher: ["/dashboard/:path*", "/auth/:path*"],
};
