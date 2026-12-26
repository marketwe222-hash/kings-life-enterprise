// lib/media.ts — one photo or video, as the pages and the dashboard use it
import { imageUrl } from "./images";

export type Media = {
  id: string;
  url: string;
  alt: string;
  video: boolean;
  /** Still picture of a video */
  poster: string | null;
};

export function toMedia(row: {
  id: string;
  key: string;
  alt: string;
  contentType: string;
  posterKey: string | null;
}): Media {
  return {
    id: row.id,
    url: imageUrl(row.key),
    alt: row.alt,
    video: row.contentType.startsWith("video/"),
    poster: row.posterKey ? imageUrl(row.posterKey) : null,
  };
}

/** The picture that stands for a photo or video on a card. */
export function stillUrl(
  row: { key: string; contentType: string; posterKey: string | null } | null,
) {
  if (!row) return null;
  if (!row.contentType.startsWith("video/")) return imageUrl(row.key);
  return row.posterKey ? imageUrl(row.posterKey) : null;
}

export const MAX_VIDEO_MB = 100;
