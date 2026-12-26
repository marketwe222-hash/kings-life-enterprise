// scripts/import-images.ts
// Prepares every photo in new-images/, uploads it to Cloudflare R2 and saves
// it in the database, so it appears in Dashboard > Images.
//   npm run images:import
//   npm run images:import -- --dry-run   show what would happen, change nothing
//   npm run images:import -- --gallery   also swap the stock photos in the
//                                        homepage gallery for the farm's own
// Photos in new-images/site/ are used on the pages, so they keep their file
// name in R2: site/palm-fruit-bunches.jpg becomes site/palm-fruit-bunches.webp
// Safe to run again: photos that are already saved are skipped.
import "dotenv/config";
import { createHash } from "node:crypto";
import { mkdir, readdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { replaceStockPhotos } from "../lib/gallery";
import { imageUrl } from "../lib/images";
import { prisma } from "../lib/prisma";
import { isR2Ready, putObject } from "../lib/r2";

const FOLDER = path.resolve(__dirname, "..", "new-images");
const MAX_SIDE = 1920;
const PHOTO = /\.(jpe?g|png|webp|avif|tiff?|gif|heic|heif)$/i;
const dryRun = process.argv.includes("--dry-run");

/** "broiler-chickens_01.jpg" → "Broiler chickens". Camera names give "". */
function describe(file: string) {
  const name = path
    .parse(file)
    .name.replace(/[-_.]+/g, " ")
    .replace(/\s*(\(\d+\)|\d+)\s*$/, "")
    .trim();
  if (/^(img|dsc[nf]?|pxl|photo|image|picture|screenshot|whatsapp|vid|mvimg|untitled)\b/i.test(name)) return "";
  if (!/\p{L}{3}/u.test(name)) return "";
  return (name[0].toUpperCase() + name.slice(1)).slice(0, 120);
}

async function main() {
  await mkdir(FOLDER, { recursive: true });
  const entries = await readdir(FOLDER, { recursive: true, withFileTypes: true });
  const files = entries
    .filter((e) => e.isFile() && !e.name.startsWith("."))
    .map((e) => path.join(e.parentPath, e.name))
    .sort();
  const photos = files.filter((f) => PHOTO.test(f));
  for (const f of files.filter((f) => !PHOTO.test(f)))
    console.log(`ignored   ${path.relative(FOLDER, f)} (not a photo)`);

  if (photos.length === 0) {
    console.log("There are no photos in the new-images folder.");
    return;
  }
  if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is missing in .env");
  if (!dryRun && !isR2Ready())
    throw new Error("Fill in all the R2 values in .env first, including NEXT_PUBLIC_R2_PUBLIC_URL.");

  let added = 0;
  let skipped = 0;
  const failed: string[] = [];

  for (const file of photos) {
    const name = path.relative(FOLDER, file);
    try {
      const original = await readFile(file);
      // The name comes from the photo itself, so the same photo is never
      // stored twice, even after it is renamed.
      const hash = createHash("sha256").update(original).digest("hex").slice(0, 32);
      const forPages = name.startsWith(`site${path.sep}`);
      const key = forPages
        ? `site/${path.parse(file).name}.webp`
        : `uploads/${hash}.webp`;
      const saved = await prisma.image.findUnique({ where: { key } });
      // size 0: listed in the gallery, but the file was never uploaded
      if (saved && saved.size > 0) {
        skipped++;
        console.log(`skipped   ${name} (already saved)`);
        continue;
      }
      // Turns the photo upright, shrinks it, and drops hidden data such as
      // the GPS position.
      const { data, info } = await sharp(original)
        .rotate()
        .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: "inside", withoutEnlargement: true })
        .webp({ quality: 82 })
        .toBuffer({ resolveWithObject: true });
      const sizes = `${Math.round(original.length / 1024)} KB → ${Math.round(data.length / 1024)} KB`;
      if (dryRun) {
        console.log(`would add ${name} (${sizes})`);
        continue;
      }
      await putObject(key, data, "image/webp");
      const details = {
        contentType: "image/webp",
        size: data.length,
        width: info.width,
        height: info.height,
      };
      await prisma.image.upsert({
        where: { key },
        update: details,
        create: { key, alt: describe(file), ...details },
      });
      added++;
      console.log(`added     ${name} (${sizes})\n          ${imageUrl(key)}`);
    } catch (err) {
      failed.push(name);
      const reason = /\.hei[cf]$/i.test(file)
        ? "iPhone HEIC photos can't be read. Save it as JPG and try again."
        : err instanceof Error
          ? err.message.split("\n").filter(Boolean).at(-1)
          : String(err);
      console.error(`FAILED    ${name}: ${reason}`);
    }
  }
  if (!dryRun)
    console.log(`\nAdded ${added}, already saved ${skipped}, failed ${failed.length}.`);
  if (process.argv.includes("--gallery") && !dryRun && !failed.length) {
    const swapped = await replaceStockPhotos();
    console.log(`Homepage gallery: ${swapped} stock photos replaced.`);
  }
  if (failed.length) process.exitCode = 1;
}

main()
  .catch((err) => {
    console.error(`\nStopped: ${err.message}`);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect())
  .finally(() => process.exit());
