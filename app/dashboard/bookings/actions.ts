"use server";

import { revalidatePath } from "next/cache";
import { BookingStatus } from "@prisma/client";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

export async function setBookingStatus(id: string, status: BookingStatus) {
  await requireAdmin();
  if (!Object.values(BookingStatus).includes(status))
    throw new Error("Unknown status");
  await prisma.booking.update({ where: { id: String(id) }, data: { status } });
  revalidatePath("/dashboard/bookings");
}

export async function deleteBooking(id: string) {
  await requireAdmin();
  await prisma.booking.delete({ where: { id: String(id) } });
  revalidatePath("/dashboard/bookings");
}
