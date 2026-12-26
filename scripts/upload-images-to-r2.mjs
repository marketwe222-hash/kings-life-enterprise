// scripts/upload-images-to-r2.mjs
// Copies every image the site uses into Cloudflare R2.
//   npm run images:upload              upload what is missing
//   npm run images:upload -- --force   upload everything again
//   npm run images:upload -- --dry-run list the images, upload nothing
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import {
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
dotenv.config({ path: path.join(ROOT, ".env"), quiet: true });

const force = process.argv.includes("--force");
const dryRun = process.argv.includes("--dry-run");

// Keep in sync with lib/images.ts
const WIDTHS = [600, 900, 1920];
const TYPES = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
  ".gif": "image/gif",
};

/** Everything the pages use: stock photo ids and files from public/images. */
async function findImages() {
  const ids = new Set();
  const localFiles = new Set();
  for (const dir of ["app", "components", "lib"]) {
    const files = await readdir(path.join(ROOT, dir), {
      recursive: true,
      withFileTypes: true,
    });
    for (const f of files) {
      if (!f.isFile() || !/\.tsx?$/.test(f.name)) continue;
      const text = await readFile(path.join(f.parentPath ?? f.path, f.name), "utf8");
      for (const [id] of text.matchAll(/photo-\d+-[0-9a-f]+/g)) ids.add(id);
      for (const [, name] of text.matchAll(/(?:localImage\("|"images\/)([\w-]+\.\w+)"/g)) localFiles.add(name);
    }
  }
  return { ids: [...ids].sort(), localFiles: [...localFiles].sort() };
}

const jobs = [];
const { ids, localFiles } = await findImages();
for (const id of ids) {
  for (const w of WIDTHS) {
    jobs.push({
      key: `photos/${id}-${w}.webp`,
      type: "image/webp",
      load: async () => {
        const res = await fetch(
          `https://images.unsplash.com/${id}?fm=webp&fit=crop&w=${w}&q=80`,
          { signal: AbortSignal.timeout(60_000) },
        );
        if (!res.ok) throw new Error(`Unsplash answered ${res.status}`);
        const type = res.headers.get("content-type") ?? "";
        if (!type.startsWith("image/")) throw new Error("Unsplash sent no image");
        return Buffer.from(await res.arrayBuffer());
      },
    });
  }
}
for (const file of localFiles) {
  const type = TYPES[path.extname(file).toLowerCase()];
  if (!type) continue;
  jobs.push({
    key: `images/${file}`,
    type,
    load: () => readFile(path.join(ROOT, "public/images", file)),
  });
}

if (dryRun) {
  for (const j of jobs) console.log(j.key);
  console.log(`\n${jobs.length} files would be uploaded.`);
  process.exit(0);
}

const required = [
  "R2_ACCOUNT_ID",
  "R2_ACCESS_KEY_ID",
  "R2_SECRET_ACCESS_KEY",
  "R2_BUCKET_NAME",
];
const missing = required.filter((name) => !process.env[name]?.trim());
if (missing.length) {
  console.error(`Missing in .env: ${missing.join(", ")}`);
  process.exit(1);
}

const Bucket = process.env.R2_BUCKET_NAME.trim();
const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID.trim()}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID.trim(),
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY.trim(),
  },
});

async function exists(Key) {
  try {
    await r2.send(new HeadObjectCommand({ Bucket, Key }));
    return true;
  } catch (err) {
    if (err?.$metadata?.httpStatusCode === 404) return false;
    throw err;
  }
}

let uploaded = 0;
let skipped = 0;
const failed = [];
const queue = [...jobs];

async function worker() {
  for (let job = queue.shift(); job; job = queue.shift()) {
    try {
      if (!force && (await exists(job.key))) {
        skipped++;
        continue;
      }
      await r2.send(
        new PutObjectCommand({
          Bucket,
          Key: job.key,
          Body: await job.load(),
          ContentType: job.type,
          CacheControl: "public, max-age=86400",
        }),
      );
      uploaded++;
      console.log(`uploaded  ${job.key}`);
    } catch (err) {
      failed.push(job.key);
      console.error(`FAILED    ${job.key}: ${err.message || err.name}`);
    }
  }
}
await Promise.all(Array.from({ length: 4 }, worker));

console.log(
  `\nUploaded ${uploaded}, already there ${skipped}, failed ${failed.length}.`,
);
if (failed.length) process.exitCode = 1;
