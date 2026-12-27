import Link from "next/link";
import { redirect } from "next/navigation";
import { CalendarDays, ChartColumn, Images, Newspaper, PanelTop, ShoppingBasket } from "lucide-react";
import { card } from "@/components/dashboard/styles";
import { getAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { visitorsToday } from "@/lib/visits";

export default async function DashboardPage() {
  const admin = await getAdmin();
  if (!admin) redirect("/auth/login");
  const [newBookings, visitors] = await Promise.all([
    prisma.booking.count({ where: { status: "NEW" } }),
    visitorsToday(),
  ]);

  const tasks = [
    {
      href: "/dashboard/visitors",
      icon: ChartColumn,
      title:
        visitors === null
          ? "Visitors"
          : `${visitors} ${visitors === 1 ? "visitor" : "visitors"} today`,
      text: "Who visits the site, where they are and what they look at.",
    },
    {
      href: "/dashboard/banners",
      icon: PanelTop,
      title: "Change the banners",
      text: "The big photos and titles at the top of the homepage and other pages.",
    },
    {
      href: "/dashboard/gallery",
      icon: Images,
      title: "Change the gallery",
      text: "Add, swap or remove photos and videos on the homepage and Our Farm.",
    },
    {
      href: "/dashboard/products",
      icon: ShoppingBasket,
      title: "Manage products",
      text: "Add products, change their photos and descriptions, or hide them.",
    },
    {
      href: "/dashboard/posts/new",
      icon: Newspaper,
      title: "Write a blog post",
      text: "Share news with text, photos or videos.",
    },
    {
      href: "/dashboard/bookings",
      icon: CalendarDays,
      title: newBookings
        ? `${newBookings} new ${newBookings === 1 ? "booking" : "bookings"}`
        : "Bookings",
      text: newBookings
        ? "Customers are waiting for your call."
        : "No new requests from the booking form.",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-[var(--color-text)]">
          Welcome back{admin.name ? `, ${admin.name.split(" ")[0]}` : ""}
        </h1>
        <p className="mt-1 text-sm text-[var(--color-text-muted)]">
          What would you like to do?
        </p>
      </div>
      <ul className="grid gap-4 sm:grid-cols-2">
        {tasks.map(({ href, icon: Icon, title, text }) => (
          <li key={href}>
            <Link href={href} className={`${card} flex h-full items-start gap-4 p-5 transition-shadow hover:shadow-md`}>
              <span className="rounded-lg bg-primary-50 p-3 text-primary-600 dark:bg-primary-950">
                <Icon size={22} />
              </span>
              <span>
                <span className="block font-semibold text-[var(--color-text)]">{title}</span>
                <span className="mt-1 block text-sm text-[var(--color-text-muted)]">{text}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
