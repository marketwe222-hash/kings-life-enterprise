"use server";

import { TIMES, TOPICS, dayProblem } from "@/lib/booking";
import { prisma } from "@/lib/prisma";

export type BookingResult = { ok: true } | { ok: false; error: string };

export async function bookSession(form: FormData): Promise<BookingResult> {
  const get = (name: string, max: number) => {
    const value = form.get(name);
    return typeof value === "string" ? value.trim().slice(0, max) : "";
  };

  // Hidden field that only bots fill in.
  if (get("website", 100)) return { ok: true };

  const name = get("name", 100);
  const phone = get("phone", 30);
  const email = get("email", 200);
  const topic = get("topic", 100);
  const day = get("day", 10);
  const time = get("time", 20);
  const message = get("message", 2000);

  const fail = (error: string): BookingResult => ({ ok: false, error });
  if (name.length < 2) return fail("Please enter your name.");
  if (!/^\+?[\d\s().-]+$/.test(phone) || phone.replace(/\D/g, "").length < 8)
    return fail("Please enter a valid phone number.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return fail("Please check your email address.");
  if (!(TOPICS as readonly string[]).includes(topic))
    return fail("Please choose what you need help with.");
  if (!(TIMES as readonly string[]).includes(time))
    return fail("Please choose morning or afternoon.");
  const problem = dayProblem(day);
  if (problem) return fail(problem);

  try {
    const recent = await prisma.booking.count({
      where: { phone, createdAt: { gt: new Date(Date.now() - 3_600_000) } },
    });
    if (recent >= 3)
      return fail("We already have your requests. We will call you soon.");

    await prisma.booking.create({
      data: {
        name,
        phone,
        email: email || null,
        topic,
        preferredDate: new Date(`${day}T00:00:00Z`),
        preferredTime: time,
        message: message || null,
      },
    });
    return { ok: true };
  } catch (err) {
    console.error("Booking failed:", err);
    return fail("Your booking was not saved. Please try again, or call us.");
  }
}
