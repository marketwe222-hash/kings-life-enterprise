"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ImagePlus, RefreshCw, Trash2 } from "lucide-react";
import { MediaThumb } from "@/components/dashboard/media-thumb";
import { UploadError } from "@/components/dashboard/upload-image";
import { MEDIA_TYPES, uploadMedia } from "@/components/dashboard/upload-media";
import type { GalleryPhoto } from "@/lib/gallery";
import { ImagePicker } from "@/components/dashboard/image-picker";
import { card, dangerButton, errorBox, input, plainButton, primaryButton } from "@/components/dashboard/styles";
import { addPhoto, deletePhoto, movePhoto, replacePhoto, saveCaption, setPhotoVisible } from "./actions";

type Photo = GalleryPhoto & { published: boolean };

export function GalleryManager({ photos }: { photos: Photo[] }) {
  const router = useRouter();
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const addRef = useRef<HTMLInputElement>(null);
  const replaceRef = useRef<HTMLInputElement>(null);
  const replacing = useRef<string | null>(null);

  async function run(message: string, work: () => Promise<void>) {
    setError("");
    setBusy(message);
    try {
      await work();
    } catch (err) {
      setError(
        err instanceof UploadError
          ? err.message
          : "That did not work. Please try again.",
      );
    } finally {
      setBusy("");
      router.refresh();
    }
  }

  const addFiles = (files: File[]) =>
    run("Uploading…", async () => {
      for (const [i, file] of files.entries()) {
        const label = `Uploading ${i + 1} of ${files.length}`;
        setBusy(`${label}…`);
        const media = await uploadMedia(file, (p) => setBusy(`${label}: ${p}%`));
        await addPhoto(media.id);
      }
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Gallery</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            The Farm Gallery on the homepage and on Our Farm. To swap a photo or
            video, press <strong>Change</strong> under it.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ImagePicker
            disabled={!!busy}
            onPick={(image) => run("Adding the photo…", () => addPhoto(image.id))}
          />
          <button type="button" className={primaryButton} disabled={!!busy} onClick={() => addRef.current?.click()}>
            <ImagePlus size={16} /> Upload photos or videos
          </button>
        </div>
      </div>

      <input
        ref={addRef}
        type="file"
        accept={MEDIA_TYPES}
        multiple
        hidden
        aria-label="Add photos or videos"
        onChange={(e) => {
          const files = [...(e.target.files ?? [])];
          e.target.value = "";
          if (files.length) addFiles(files);
        }}
      />
      <input
        ref={replaceRef}
        type="file"
        accept={MEDIA_TYPES}
        hidden
        aria-label="Replace photo"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          const id = replacing.current;
          if (file && id)
            run("Uploading…", async () => {
              const media = await uploadMedia(file, (p) => setBusy(`Uploading: ${p}%`));
              await replacePhoto(id, media.id);
            });
        }}
      />

      {error && <p role="alert" className={errorBox}>{error}</p>}
      <p role="status" className="min-h-5 text-sm text-[var(--color-text-muted)]">{busy}</p>

      {photos.length === 0 ? (
        <p className={`${card} p-10 text-center text-sm text-[var(--color-text-muted)]`}>
          The gallery is empty, so it is hidden on the site. Add a photo or video to show it.
        </p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {photos.map((photo, i) => (
            <li key={photo.id} className={`${card} overflow-hidden`}>
              <div className="relative aspect-[4/3] bg-[var(--color-primary-50)]">
                <MediaThumb
                  media={{ ...photo, alt: photo.caption || "Gallery item" }}
                  className={photo.published ? "" : "opacity-40"}
                />
                {!photo.published && (
                  <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
                    Hidden
                  </span>
                )}
              </div>
              <div className="space-y-3 p-4">
                <input
                  key={photo.caption}
                  defaultValue={photo.caption}
                  maxLength={120}
                  aria-label={`Caption of photo ${i + 1}`}
                  placeholder="Caption"
                  className={input}
                  onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                  onBlur={(e) => {
                    const caption = e.target.value.trim();
                    if (caption !== photo.caption)
                      run("Saving the caption…", () => saveCaption(photo.id, caption));
                  }}
                />
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={plainButton} disabled={!!busy || i === 0} aria-label="Move earlier" onClick={() => run("Moving…", () => movePhoto(photo.id, -1))}>
                    <ArrowLeft size={14} />
                  </button>
                  <button type="button" className={plainButton} disabled={!!busy || i === photos.length - 1} aria-label="Move later" onClick={() => run("Moving…", () => movePhoto(photo.id, 1))}>
                    <ArrowRight size={14} />
                  </button>
                  <button
                    type="button"
                    className={plainButton}
                    disabled={!!busy}
                    onClick={() => {
                      replacing.current = photo.id;
                      replaceRef.current?.click();
                    }}
                  >
                    <RefreshCw size={14} /> Change
                  </button>
                  <button type="button" className={plainButton} disabled={!!busy} onClick={() => run("Saving…", () => setPhotoVisible(photo.id, !photo.published))}>
                    {photo.published ? <EyeOff size={14} /> : <Eye size={14} />}
                    {photo.published ? "Hide" : "Show"}
                  </button>
                  <button
                    type="button"
                    className={dangerButton}
                    disabled={!!busy}
                    onClick={() => {
                      if (confirm("Remove this from the gallery? It stays in Photos & videos."))
                        run("Removing…", () => deletePhoto(photo.id));
                    }}
                  >
                    <Trash2 size={14} /> Remove
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
