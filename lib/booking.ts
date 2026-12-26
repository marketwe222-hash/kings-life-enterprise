// lib/booking.ts — shared by the booking form and the server.
export const TOPICS = [
  "Starting a farm",
  "Poultry farming",
  "Plantations & crops",
  "Nursery & seedlings",
  "Farm visit",
  "Something else",
] as const;

export const TIMES = ["Morning", "Afternoon"] as const;

/** A day as "YYYY-MM-DD" in Cameroon, `offset` days from today. */
export function cameroonDay(offset = 0) {
  return new Date(Date.now() + offset * 86_400_000).toLocaleDateString("en-CA", {
    timeZone: "Africa/Douala",
  });
}

export const MAX_DAYS_AHEAD = 90;

/** Why a day can't be booked, or null if it can. */
export function dayProblem(day: string): string | null {
  const date = new Date(`${day}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day) || Number.isNaN(date.getTime()))
    return "Please choose a day.";
  if (day <= cameroonDay()) return "Please choose a day from tomorrow onwards.";
  if (day > cameroonDay(MAX_DAYS_AHEAD))
    return `Please choose a day in the next ${MAX_DAYS_AHEAD} days.`;
  if (date.getUTCDay() === 0)
    return "We are closed on Sundays. Please choose another day.";
  return null;
}
