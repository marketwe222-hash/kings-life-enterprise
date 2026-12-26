// prisma.config.ts
import path from "node:path";
import { defineConfig } from "prisma/config";
import dotenv from "dotenv";

dotenv.config();

// Prisma's commands (migrate, studio) need a direct connection to Neon, so
// this removes "-pooler" from the host name. The website itself still uses
// the pooled DATABASE_URL (see lib/prisma.ts).
function directUrl() {
  const source = process.env.DIRECT_URL || process.env.DATABASE_URL;
  if (!source) return undefined;

  const url = new URL(source);
  if (url.hostname.endsWith(".neon.tech")) {
    url.hostname = url.hostname.replace("-pooler.", ".");
    // Neon sleeps when idle; give it time to wake up.
    if (!url.searchParams.has("connect_timeout")) {
      url.searchParams.set("connect_timeout", "30");
    }
  }
  return url.toString();
}

export default defineConfig({
  schema: path.join(__dirname, "prisma", "schema.prisma"),

  datasource: {
    url: directUrl()!,
  },

  migrations: {
    seed: "npm run seed",
  },
});
