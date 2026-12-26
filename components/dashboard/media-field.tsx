"use client";

// Photos and videos of a post or a product: upload, choose, reorder, remove.
import { ArrowLeft, ArrowRight, ImagePlus, X } from "lucide-react";
import type { Dispatch, SetStateAction } from "react";
import type { Media } from "@/lib/media";
import { ImagePicker } from "./image-picker";
import { MediaThumb } from "./media-thumb";
import { plainButton } from "./styles";
import { MEDIA_TYPES, uploadMedia } from "./upload-media";

export function MediaField({
  media,
  setMedia,
  busy,
  setBusy,
  run,
}: {
  media: Media[];
  setMedia: Dispatch<SetStateAction<Media[]>>;
  busy: string;
  setBusy: (message: string) => void;
  /** Runs the work, shows the message, and shows the error if it fails */
  run: (message: string, work: () => Promise<void>) => void;
}) {
  const add = (item: Media) =>
    setMedia((old) => (old.some((m) => m.id === item.id) ? old : [...old, item]));

  const move = (from: number, to: number) =>
    setMedia((old) => {
      const next = [...old];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });

  return (
    <>
      {media.length > 0 && (
        <ul className="mb-3 grid grid-cols-2 gap-3 sm:grid-cols-3">
          {media.map((item, i) => (
            <li key={item.id} className="overflow-hidden rounded-lg border border-[var(--color-border)]">
              <div className="aspect-video bg-[var(--color-primary-50)]">
                <MediaThumb media={{ ...item, alt: item.alt || `Item ${i + 1}` }} />
              </div>
              <div className="flex items-center justify-between gap-1 p-2">
                <span className="flex gap-1">
                  <button type="button" aria-label="Move earlier" className={plainButton} disabled={i === 0} onClick={() => move(i, i - 1)}>
                    <ArrowLeft size={14} />
                  </button>
                  <button type="button" aria-label="Move later" className={plainButton} disabled={i === media.length - 1} onClick={() => move(i, i + 1)}>
                    <ArrowRight size={14} />
                  </button>
                </span>
                <button type="button" aria-label={`Remove item ${i + 1}`} className={plainButton} onClick={() => setMedia(media.filter((m) => m.id !== item.id))}>
                  <X size={14} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
      <div className="flex flex-wrap gap-2">
        <label className={`${plainButton} cursor-pointer focus-within:ring-2 focus-within:ring-primary-500`}>
          <ImagePlus size={16} /> Upload photos or videos
          <input
            type="file"
            accept={MEDIA_TYPES}
            multiple
            className="sr-only"
            disabled={!!busy}
            onChange={(e) => {
              const files = [...(e.target.files ?? [])];
              e.target.value = "";
              if (files.length)
                run("Uploading…", async () => {
                  for (const [i, file] of files.entries()) {
                    const text = `Uploading ${i + 1} of ${files.length}`;
                    setBusy(`${text}…`);
                    add(await uploadMedia(file, (p) => setBusy(`${text}: ${p}%`)));
                  }
                });
            }}
          />
        </label>
        <ImagePicker disabled={!!busy} onPick={add} />
      </div>
      {busy.startsWith("Uploading") && (
        <p className="mt-2 text-sm text-[var(--color-text-muted)]">{busy}</p>
      )}
    </>
  );
}
