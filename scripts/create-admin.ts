// scripts/create-admin.ts
// Creates an admin account, or resets the password of an existing one.
//   npm run admin:create
import "dotenv/config";
import { createInterface } from "node:readline/promises";
import { Writable } from "node:stream";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

let hidden = false;
const output = new Writable({
  write(chunk, _encoding, done) {
    if (!hidden) process.stdout.write(chunk);
    done();
  },
});

async function main() {
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is missing in .env");
  const rl = createInterface({ input: process.stdin, output, terminal: true });
  const askHidden = async (question: string) => {
    process.stdout.write(question);
    hidden = true;
    const answer = await rl.question("");
    hidden = false;
    process.stdout.write("\n");
    return answer;
  };

  const email = (await rl.question("Email: ")).trim().toLowerCase();
  const name = (await rl.question("Full name: ")).trim();
  const password = await askHidden("Password (hidden while you type): ");
  const again = await askHidden("Same password again: ");
  rl.close();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new Error("That email is not valid.");
  if (password.length < 10) throw new Error("Use at least 10 characters for the password.");
  if (Buffer.byteLength(password) > 72) throw new Error("Use a shorter password (72 characters at most).");
  if (password !== again) throw new Error("The two passwords are different.");

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: process.env.DATABASE_URL }),
  });
  try {
    const data = {
      name: name || "Admin",
      password: await bcrypt.hash(password, 12),
      role: "ADMIN" as const,
      active: true,
    };
    await prisma.user.upsert({
      where: { email },
      update: data,
      create: { email, ...data },
    });
    console.log(`\nDone. ${email} can now sign in at /auth/login`);
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error(`\nNot created: ${err.message}`);
  process.exit(1);
});
