import { randomUUID } from "node:crypto";
import { getAdmin } from "@/lib/admin";
import { imageUrl } from "@/lib/images";
import { toMedia } from "@/lib/media";
import { prisma } from "@/lib/prisma";
import { isR2Ready, putObject } from "@/lib/r2";

const MAX_BYTES = 4 * 1024 * 1024;

// Looks at the file itself, not at the name or type the browser claims.
function detectType(b: Buffer) {
  if (b.length < 12) return null;
  if (b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff)
    return { type: "image/jpeg", ext: "jpg" };
  if (b.subarray(0, 8).equals(Buffer.from("89504e470d0a1a0a", "hex")))
    return { type: "image/png", ext: "png" };
  if (b.toString("latin1", 0, 4) === "RIFF" && b.toString("latin1", 8, 12) === "WEBP")
    return { type: "image/webp", ext: "webp" };
  return null;
}

const fail = (error: string, status: number) =>
  Response.json({ error }, { status });

const PAGE = 30;

/** The image library, newest first, for the "Choose from library" window. */
export async function GET(request: Request) {
  if (!(await getAdmin())) return fail("Please sign in as an admin.", 401);
  const query = new URL(request.url).searchParams;
  const cursor = query.get("after");
  const rows = await prisma.image.findMany({
    where: query.has("photos")
      ? { contentType: { startsWith: "image/" } }
      : undefined,
    orderBy: [{ createdAt: "desc" }, { id: "desc" }],
    take: PAGE + 1,
    ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
  });
  const images = rows.slice(0, PAGE).map(toMedia);
  return Response.json({
    images,
    next: rows.length > PAGE ? images[PAGE - 1].id : null,
  });
}

export async function POST(request: Request) {
  if (!(await getAdmin())) return fail("Please sign in as an admin.", 401);
  if (!isR2Ready())
    return fail(
      "Image storage is not set up. Fill in the R2 values in .env, including NEXT_PUBLIC_R2_PUBLIC_URL, then restart the site.",
      503,
    );
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BYTES + 100_000)
    return fail("The image is too large (4 MB at most).", 413);

  let file: FormDataEntryValue | null = null;
  let isPoster = false;
  try {
    const form = await request.formData();
    file = form.get("file");
    isPoster = form.has("poster");
  } catch {
    // handled below
  }
  if (!(file instanceof File)) return fail("No image was received.", 400);
  if (file.size > MAX_BYTES)
    return fail("The image is too large (4 MB at most).", 413);

  const body = Buffer.from(await file.arrayBuffer());
  const kind = detectType(body);
  if (!kind) return fail("Please use a JPG, PNG or WebP image.", 415);

  const key = `uploads/${isPoster ? "posters/" : ""}${randomUUID()}.${kind.ext}`;
  try {
    await putObject(key, body, kind.type);
  } catch (err) {
    console.error("R2 upload failed:", err);
    return fail("Cloudflare R2 refused the image. Check the R2 values in .env.", 502);
  }
  // The still of a video belongs to that video, not to the library.
  if (isPoster) return Response.json({ id: key, url: imageUrl(key) });

  const image = await prisma.image.create({
    data: { key, contentType: kind.type, size: body.length },
  });
  return Response.json(toMedia(image));
}
