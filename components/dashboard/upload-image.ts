import type { Media } from "@/lib/media";

// Shrinks a photo in the browser, then sends it to the server, which stores
// it in Cloudflare R2. A 10 MB phone photo becomes a few hundred KB.
/** An upload problem with a message that is safe and useful to show. */
export class UploadError extends Error {}

const MAX_SIDE = 1920;

async function shrink(file: File): Promise<Blob> {
  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new UploadError(`${file.name} can't be opened. Please use a JPG, PNG or WebP image.`);
  }
  const scale = Math.min(1, MAX_SIDE / Math.max(bitmap.width, bitmap.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(bitmap.width * scale));
  canvas.height = Math.max(1, Math.round(bitmap.height * scale));
  const ctx = canvas.getContext("2d")!;
  const encode = (type: string) =>
    new Promise<Blob | null>((done) => canvas.toBlob(done, type, 0.82));

  ctx.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
  let blob = await encode("image/webp");
  if (blob?.type !== "image/webp") {
    // Older Safari can't write WebP. JPG has no transparency, so use white.
    ctx.globalCompositeOperation = "destination-over";
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    blob = await encode("image/jpeg");
  }
  bitmap.close();
  if (!blob) throw new UploadError(`${file.name} could not be prepared for upload.`);
  return blob;
}

export async function uploadImage(file: File): Promise<Media> {
  const body = new FormData();
  body.append("file", await shrink(file), "photo");
  const res = await fetch("/api/admin/images", { method: "POST", body });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new UploadError(data?.error ?? "The upload failed. Please try again.");
  return data;
}

export const IMAGE_TYPES = "image/jpeg,image/png,image/webp";
