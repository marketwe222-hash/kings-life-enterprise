"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, Eye, EyeOff, ImagePlus, RefreshCw, Trash2 } from "lucide-react";
import { IMAGE_TYPES, UploadError, uploadImage } from "@/components/dashboard/upload-image";
import { ImagePicker } from "@/components/dashboard/image-picker";
import { card, dangerButton, errorBox, input, plainButton, primaryButton } from "@/components/dashboard/styles";
import { addPhoto, deletePhoto, movePhoto, replacePhoto, saveCaption, setPhotoVisible } from "./actions";

type Photo = { id: string; src: string; caption: string; published: boolean };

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
        setBusy(`Uploading ${i + 1} of ${files.length}…`);
        await addPhoto((await uploadImage(file)).id);
      }
    });

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Gallery</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            Photos in the Farm Gallery on the homepage. Changes show at once.
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          <ImagePicker
            disabled={!!busy}
            onPick={(image) => run("Adding the photo…", () => addPhoto(image.id))}
          />
          <button type="button" className={primaryButton} disabled={!!busy} onClick={() => addRef.current?.click()}>
            <ImagePlus size={16} /> Upload photos
          </button>
        </div>
      </div>

      <input
        ref={addRef}
        type="file"
        accept={IMAGE_TYPES}
        multiple
        hidden
        aria-label="Add photos"
        onChange={(e) => {
          const files = [...(e.target.files ?? [])];
          e.target.value = "";
          if (files.length) addFiles(files);
        }}
      />
      <input
        ref={replaceRef}
        type="file"
        accept={IMAGE_TYPES}
        hidden
        aria-label="Replace photo"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          const id = replacing.current;
          if (file && id)
            run("Replacing the photo…", async () => {
              await replacePhoto(id, (await uploadImage(file)).id);
            });
        }}
      />

      {error && <p role="alert" className={errorBox}>{error}</p>}
      <p role="status" className="min-h-5 text-sm text-[var(--color-text-muted)]">{busy}</p>

      {photos.length === 0 ? (
        <p className={`${card} p-10 text-center text-sm text-[var(--color-text-muted)]`}>
          No photos yet, so the gallery is hidden on the homepage. Add one to show it.
        </p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {photos.map((photo, i) => (
            <li key={photo.id} className={`${card} overflow-hidden`}>
              <div className="relative aspect-[4/3] bg-[var(--color-primary-50)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.caption || "Gallery photo"}
                  className={`h-full w-full object-cover ${photo.published ? "" : "opacity-40"}`}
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
                    <RefreshCw size={14} /> Replace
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
                      if (confirm("Remove this photo from the gallery? It stays in Images."))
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
