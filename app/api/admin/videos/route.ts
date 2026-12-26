import { randomUUID } from "node:crypto";
import { getAdmin } from "@/lib/admin";
import { MAX_VIDEO_MB, toMedia } from "@/lib/media";
import { prisma } from "@/lib/prisma";
import { deleteObject, inspectObject, isR2Ready, signedUploadUrl } from "@/lib/r2";

// A video is uploaded in three steps:
//   1. POST here gives the browser an address in R2
//   2. the browser sends the file there
//   3. PUT here checks what arrived and adds it to the library

const TYPES: Record<string, string> = { "video/mp4": "mp4", "video/webm": "webm" };
const KEY = /^uploads\/[0-9a-f-]{36}\.(mp4|webm)$/;
const POSTER = /^uploads\/posters\/[0-9a-f-]{36}\.(webp|jpg|png)$/;

const fail = (error: string, status: number) =>
  Response.json({ error }, { status });

export async function POST(request: Request) {
  if (!(await getAdmin())) return fail("Please sign in as an admin.", 401);
  if (!isR2Ready())
    return fail("Storage is not set up. Fill in the R2 values in .env first.", 503);
  const { type } = await request.json().catch(() => ({}));
  const ext = Object.hasOwn(TYPES, type) ? TYPES[type] : null;
  if (!ext) return fail("Please use an MP4 or WebM video.", 415);
  const key = `uploads/${randomUUID()}.${ext}`;
  return Response.json({ key, uploadUrl: await signedUploadUrl(key, type) });
}

export async function PUT(request: Request) {
  if (!(await getAdmin())) return fail("Please sign in as an admin.", 401);
  const body = await request.json().catch(() => ({}));
  const key = String(body.key);
  if (!KEY.test(key)) return fail("Unknown video.", 400);
  if (await prisma.image.findUnique({ where: { key } }))
    return fail("This video is already saved.", 409);

  let file;
  try {
    file = await inspectObject(key);
  } catch (err) {
    console.error("Video not found in R2:", err);
    return fail("The video did not reach Cloudflare. Please try again.", 502);
  }
  const isMp4 = file.start.toString("latin1", 4, 8) === "ftyp";
  const isWebm = file.start.subarray(0, 4).toString("hex") === "1a45dfa3";
  const tooBig = file.size > MAX_VIDEO_MB * 1024 * 1024;
  if (tooBig || !(isMp4 || isWebm) || !Object.hasOwn(TYPES, file.type)) {
    await deleteObject(key);
    return tooBig
      ? fail(`The video is too large (${MAX_VIDEO_MB} MB at most).`, 413)
      : fail("Please use an MP4 or WebM video.", 415);
  }

  const size = (n: unknown) =>
    Number.isInteger(n) && Number(n) > 0 && Number(n) < 20_000 ? Number(n) : null;
  const video = await prisma.image.create({
    data: {
      key,
      contentType: file.type,
      size: file.size,
      posterKey: POSTER.test(String(body.poster)) ? String(body.poster) : null,
      width: size(body.width),
      height: size(body.height),
    },
  });
  return Response.json(toMedia(video));
}
