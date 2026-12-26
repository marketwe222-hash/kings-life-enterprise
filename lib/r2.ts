// lib/r2.ts — server only. Uploads and deletes files in Cloudflare R2.
import {
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

let client: S3Client | undefined;

function config() {
  const env = (name: string) => process.env[name]?.trim() ?? "";
  const accountId = env("R2_ACCOUNT_ID");
  return {
    // R2_ENDPOINT is optional, e.g. for a bucket created in the EU jurisdiction
    endpoint:
      env("R2_ENDPOINT") ||
      (accountId && `https://${accountId}.r2.cloudflarestorage.com`),
    accessKeyId: env("R2_ACCESS_KEY_ID"),
    secretAccessKey: env("R2_SECRET_ACCESS_KEY"),
    bucket: env("R2_BUCKET_NAME"),
    publicUrl: env("NEXT_PUBLIC_R2_PUBLIC_URL"),
  };
}

export function isR2Ready() {
  return Object.values(config()).every(Boolean);
}

function r2() {
  const c = config();
  client ??= new S3Client({
    region: "auto",
    endpoint: c.endpoint,
    forcePathStyle: true,
    requestChecksumCalculation: "WHEN_REQUIRED",
    credentials: {
      accessKeyId: c.accessKeyId,
      secretAccessKey: c.secretAccessKey,
    },
  });
  return { client, Bucket: c.bucket };
}

export async function putObject(Key: string, Body: Buffer, ContentType: string) {
  const { client, Bucket } = r2();
  await client.send(
    new PutObjectCommand({
      Bucket,
      Key,
      Body,
      ContentType,
      // Every upload gets a new name, so browsers may keep it.
      CacheControl: "public, max-age=31536000, immutable",
    }),
  );
}

export async function deleteObject(Key: string) {
  const { client, Bucket } = r2();
  await client.send(new DeleteObjectCommand({ Bucket, Key }));
}

/** An address the browser may send one file to, for the next 30 minutes.
 *  Videos go straight to R2 because they are too big for the web server. */
export async function signedUploadUrl(Key: string, ContentType: string) {
  const { client, Bucket } = r2();
  return getSignedUrl(
    client,
    new PutObjectCommand({ Bucket, Key, ContentType }),
    { expiresIn: 1800 },
  );
}

/** Size, type and first bytes of a file, to check what was really uploaded. */
export async function inspectObject(Key: string) {
  const { client, Bucket } = r2();
  const head = await client.send(new HeadObjectCommand({ Bucket, Key }));
  const start = await client.send(
    new GetObjectCommand({ Bucket, Key, Range: "bytes=0-15" }),
  );
  return {
    size: head.ContentLength ?? 0,
    type: head.ContentType ?? "",
    start: Buffer.from((await start.Body?.transformToByteArray()) ?? []),
  };
}
