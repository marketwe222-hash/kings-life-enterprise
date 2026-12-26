import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { BookingList } from "./booking-list";

export default async function BookingsPage() {
  if (!(await getAdmin())) redirect("/auth/login");
  const bookings = await prisma.booking.findMany({
    orderBy: { createdAt: "desc" },
    take: 300,
  });
  return (
    <BookingList
      bookings={bookings.map((b) => ({
        id: b.id,
        status: b.status,
        name: b.name,
        phone: b.phone,
        email: b.email,
        topic: b.topic,
        message: b.message,
        time: b.preferredTime,
        // A plain calendar day, stored at midnight UTC
        day: b.preferredDate.toLocaleDateString("en-GB", {
          weekday: "long", day: "numeric", month: "long", timeZone: "UTC",
        }),
        received: b.createdAt.toLocaleString("en-GB", {
          dateStyle: "medium", timeStyle: "short", timeZone: "Africa/Douala",
        }),
      }))}
    />
  );
}
