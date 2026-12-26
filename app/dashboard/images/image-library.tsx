"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, ImagePlus, Images, Trash2 } from "lucide-react";
import { MediaThumb } from "@/components/dashboard/media-thumb";
import { UploadError } from "@/components/dashboard/upload-image";
import { MEDIA_TYPES, uploadMedia } from "@/components/dashboard/upload-media";
import type { Media } from "@/lib/media";
import { card, dangerButton, errorBox, input, plainButton, primaryButton } from "@/components/dashboard/styles";
import { addPhoto } from "../gallery/actions";
import { deleteImage, refreshImages, saveDescription } from "./actions";

type LibraryImage = Media & { info: string; usedIn: string[] };

export function ImageLibrary({ images, total }: { images: LibraryImage[]; total: number }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  async function run(message: string, work: () => Promise<void>) {
    setError("");
    setBusy(message);
    try {
      await work();
    } catch (err) {
      setError(
        err instanceof UploadError ? err.message : "That did not work. Please try again.",
      );
    } finally {
      setBusy("");
      router.refresh();
    }
  }

  async function copy(image: LibraryImage) {
    try {
      await navigator.clipboard.writeText(new URL(image.url, location.href).href);
      setCopied(image.id);
      setTimeout(() => setCopied(""), 2000);
    } catch {
      setError("The link could not be copied. Open it and copy the address from the browser.");
    }
  }

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Photos &amp; videos</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            {total} {total === 1 ? "file" : "files"} ready to use in the gallery, the products and the blog.
          </p>
        </div>
        <button type="button" className={primaryButton} disabled={!!busy} onClick={() => fileRef.current?.click()}>
          <ImagePlus size={16} /> Upload photos or videos
        </button>
      </div>
      <input
        ref={fileRef}
        type="file"
        accept={MEDIA_TYPES}
        multiple
        hidden
        aria-label="Upload images"
        onChange={(e) => {
          const files = [...(e.target.files ?? [])];
          e.target.value = "";
          if (files.length)
            run("Uploading…", async () => {
              for (const [i, file] of files.entries()) {
                const label = `Uploading ${i + 1} of ${files.length}`;
                setBusy(`${label}…`);
                await uploadMedia(file, (p) => setBusy(`${label}: ${p}%`));
              }
              await refreshImages();
            });
        }}
      />
      {error && <p role="alert" className={errorBox}>{error}</p>}
      <p role="status" className="min-h-5 text-sm text-[var(--color-text-muted)]">{busy}</p>

      {images.length === 0 ? (
        <p className={`${card} p-10 text-center text-sm text-[var(--color-text-muted)]`}>
          Nothing here yet. Upload something, or run the import for the new-images folder.
        </p>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-4">
          {images.map((image, i) => (
            <li key={image.id} className={`${card} overflow-hidden`}>
              <a href={image.url} target="_blank" rel="noopener noreferrer" className="block aspect-[4/3] bg-[var(--color-primary-50)]">
                <MediaThumb media={{ ...image, alt: image.alt || `Item ${i + 1}` }} className="object-contain" />
              </a>
              <div className="space-y-3 p-4">
                <input
                  key={image.alt}
                  defaultValue={image.alt}
                  maxLength={120}
                  placeholder="What does it show?"
                  aria-label={`Description of image ${i + 1}`}
                  className={input}
                  onKeyDown={(e) => e.key === "Enter" && e.currentTarget.blur()}
                  onBlur={(e) => {
                    const alt = e.target.value.trim();
                    if (alt !== image.alt) run("Saving…", () => saveDescription(image.id, alt));
                  }}
                />
                <p className="flex flex-wrap items-center gap-2 text-xs text-[var(--color-text-subtle)]">
                  {image.info}
                  {image.usedIn.map((place) => (
                    <span key={place} className="rounded-full bg-primary-100 px-2.5 py-0.5 font-medium text-primary-800">
                      {place}
                    </span>
                  ))}
                </p>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={plainButton} onClick={() => copy(image)}>
                    {copied === image.id ? <Check size={14} /> : <Copy size={14} />}
                    {copied === image.id ? "Copied" : "Copy link"}
                  </button>
                  {!image.usedIn.includes("Gallery") && (
                    <button type="button" className={plainButton} disabled={!!busy} onClick={() => run("Adding to the gallery…", () => addPhoto(image.id))}>
                      <Images size={14} /> Add to gallery
                    </button>
                  )}
                  <button
                    type="button"
                    className={dangerButton}
                    disabled={!!busy || image.usedIn.length > 0}
                    title={image.usedIn.length ? `Still used: ${image.usedIn.join(", ")}` : undefined}
                    onClick={() => {
                      if (confirm("Delete this for good? Any page using its link will lose it."))
                        run("Deleting…", async () => {
                          if (!(await deleteImage(image.id)))
                            setError("This is still used on the site, so it was not deleted.");
                        });
                    }}
                  >
                    <Trash2 size={14} /> Delete
                  </button>
                </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
