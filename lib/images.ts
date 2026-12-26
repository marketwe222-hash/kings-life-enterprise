// lib/images.ts
// Every site image goes through these helpers.
// With NEXT_PUBLIC_R2_PUBLIC_URL set, images load from Cloudflare R2.
// Without it, they load from their original source, so the site still works.

const R2_URL = (process.env.NEXT_PUBLIC_R2_PUBLIC_URL ?? "")
  .trim()
  .replace(/\/+$/, "");

// Sizes stored in R2. Keep in sync with scripts/upload-images-to-r2.mjs
const WIDTHS = [600, 900, 1920];

/**
 * A photo on a page. `id` is either
 *  - one of the farm's own photos: photo("palm-nursery-rows"), added to R2 by
 *    "npm run images:import" from new-images/site/
 *  - or a stock photo: photo("photo-1500382017468-9049fed747ef", 900)
 */
export function photo(id: string, width = 900): string {
  if (!id.startsWith("photo-")) return `${R2_URL}/site/${id}.webp`;
  if (!R2_URL) {
    return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=80`;
  }
  const size = WIDTHS.find((w) => w >= width) ?? WIDTHS[WIDTHS.length - 1];
  return `${R2_URL}/photos/${id}-${size}.webp`;
}

/** A file from public/images, e.g. localImage("plantation.png") */
export function localImage(file: string): string {
  return R2_URL ? `${R2_URL}/images/${file}` : `/images/${file}`;
}

/** An image saved in the database, by its path inside the R2 bucket. */
export function imageUrl(key: string): string {
  if (R2_URL) return `${R2_URL}/${key}`;
  // Without R2, the original stock photos can still be shown.
  const stock = key.match(/^photos\/(photo-[\w-]+)-(\d+)\.webp$/);
  if (stock) return photo(stock[1], Number(stock[2]));
  if (key.startsWith("images/")) return `/${key}`;
  return "";
}
