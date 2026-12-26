// Uploads a photo or a video from the dashboard and adds it to the library.
import { MAX_VIDEO_MB, type Media } from "@/lib/media";
import { IMAGE_TYPES, UploadError, uploadImage } from "./upload-image";

export const MEDIA_TYPES = `${IMAGE_TYPES},video/mp4,video/webm,video/quicktime`;

/** Opens the video, checks this browser can play it, and takes a still. */
async function readVideo(file: File) {
  const url = URL.createObjectURL(file);
  const video = document.createElement("video");
  video.muted = true;
  video.playsInline = true;
  video.preload = "auto";
  const wait = (event: string) =>
    new Promise<void>((done, stop) => {
      const timer = setTimeout(() => stop(new Error("timeout")), 20_000);
      video.addEventListener(event, () => { clearTimeout(timer); done(); }, { once: true });
      video.addEventListener("error", () => { clearTimeout(timer); stop(new Error("error")); }, { once: true });
    });
  try {
    const loaded = wait("loadeddata");
    video.src = url;
    await loaded;
    if (!video.videoWidth) throw new Error("no picture");
    if (Number.isFinite(video.duration) && video.duration > 0) {
      const seeked = wait("seeked");
      video.currentTime = Math.min(1, video.duration / 3);
      await seeked;
    }
    const scale = Math.min(1, 1280 / Math.max(video.videoWidth, video.videoHeight));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(video.videoWidth * scale);
    canvas.height = Math.round(video.videoHeight * scale);
    canvas.getContext("2d")!.drawImage(video, 0, 0, canvas.width, canvas.height);
    const still = await new Promise<Blob | null>((done) =>
      canvas.toBlob(done, "image/jpeg", 0.8),
    );
    return { still, width: video.videoWidth, height: video.videoHeight };
  } catch {
    throw new UploadError(
      `${file.name} can't be played in a web browser. Save it as MP4 (H.264) and try again. Sending it to yourself on WhatsApp also converts it.`,
    );
  } finally {
    video.removeAttribute("src");
    URL.revokeObjectURL(url);
  }
}

function send(url: string, file: Blob, type: string, onProgress: (percent: number) => void) {
  return new Promise<void>((done, stop) => {
    const request = new XMLHttpRequest();
    request.open("PUT", url);
    request.setRequestHeader("Content-Type", type);
    request.upload.onprogress = (e) =>
      e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    request.onload = () =>
      request.status < 300
        ? done()
        : stop(new UploadError(`Cloudflare refused the video (error ${request.status}).`));
    request.onerror = () =>
      stop(
        new UploadError(
          `The video could not be sent to Cloudflare. Check your connection. If it keeps failing, the bucket's CORS policy must allow PUT from ${location.origin}.`,
        ),
      );
    request.send(file);
  });
}

async function api(url: string, options: RequestInit) {
  const res = await fetch(url, options);
  const data = await res.json().catch(() => null);
  if (!res.ok || !data)
    throw new UploadError(data?.error ?? "The upload failed. Please try again.");
  return data;
}

export async function uploadMedia(
  file: File,
  onProgress: (percent: number) => void = () => {},
): Promise<Media> {
  if (!file.type.startsWith("video/")) return uploadImage(file);

  if (file.size > MAX_VIDEO_MB * 1024 * 1024)
    throw new UploadError(
      `${file.name} is too large (${MAX_VIDEO_MB} MB at most). Cut it shorter, or send it to yourself on WhatsApp to make it smaller.`,
    );
  const { still, width, height } = await readVideo(file);
  // Phones save MP4 video in a .mov file. It plays the same once it is named MP4.
  const type = file.type === "video/webm" ? "video/webm" : "video/mp4";
  const json = { "Content-Type": "application/json" };

  const { key, uploadUrl } = await api("/api/admin/videos", {
    method: "POST",
    headers: json,
    body: JSON.stringify({ type }),
  });
  await send(uploadUrl, file, type, onProgress);

  let poster: string | null = null;
  if (still) {
    const form = new FormData();
    form.append("file", still, "still.jpg");
    form.append("poster", "1");
    poster = (await api("/api/admin/images", { method: "POST", body: form })).id;
  }
  return api("/api/admin/videos", {
    method: "PUT",
    headers: json,
    body: JSON.stringify({ key, poster, width, height }),
  });
}
