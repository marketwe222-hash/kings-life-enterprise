// lib/admin.ts — server only. Call this first in everything only staff may do.
import { getServerSession } from "next-auth";
import { authOptions } from "./auth";
import { prisma } from "./prisma";

/** The signed-in admin, or null. Checked in the database on every call, so
 *  switching an account off takes effect immediately. */
export async function getAdmin() {
  const session = await getServerSession(authOptions);
  if (!session?.user?.id) return null;
  return prisma.user.findFirst({
    where: { id: session.user.id, role: "ADMIN", active: true },
    select: { id: true, name: true },
  });
}

export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) throw new Error("Not allowed");
  return admin;
}
