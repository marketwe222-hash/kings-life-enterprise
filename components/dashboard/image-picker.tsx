"use client";

// "Choose from library" button and the window it opens.
import { useRef, useState } from "react";
import { FolderOpen, X } from "lucide-react";
import { errorBox, plainButton } from "./styles";

type LibraryImage = { id: string; url: string; alt: string };

export function ImagePicker({
  onPick,
  disabled,
}: {
  onPick: (image: LibraryImage) => void;
  disabled?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [images, setImages] = useState<LibraryImage[]>([]);
  const [next, setNext] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function load(after: string | null) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch(
        `/api/admin/images${after ? `?after=${encodeURIComponent(after)}` : ""}`,
      );
      if (!res.ok) throw new Error();
      const data = await res.json();
      setImages((old) => (after ? [...old, ...data.images] : data.images));
      setNext(data.next);
    } catch {
      setError("The images could not be loaded. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <button
        type="button"
        className={plainButton}
        disabled={disabled}
        onClick={() => {
          setImages([]);
          setNext(null);
          dialog.current?.showModal();
          load(null);
        }}
      >
        <FolderOpen size={16} /> Choose from library
      </button>
      <dialog
        ref={dialog}
        aria-label="Choose an image"
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="m-auto w-[min(56rem,calc(100vw-2rem))] rounded-xl border border-[var(--color-border)] bg-white dark:bg-primary-950 p-0 text-[var(--color-text)] backdrop:bg-black/60"
      >
        <div className="flex items-center justify-between border-b border-[var(--color-border)] px-5 py-4">
          <h2 className="text-lg font-semibold">Choose an image</h2>
          <button type="button" aria-label="Close" className={plainButton} onClick={() => dialog.current?.close()}>
            <X size={16} />
          </button>
        </div>
        <div className="max-h-[65vh] space-y-4 overflow-y-auto p-5">
          {error && <p role="alert" className={errorBox}>{error}</p>}
          <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4">
            {images.map((image, i) => (
              <li key={image.id}>
                <button
                  type="button"
                  aria-label={`Use ${image.alt || `image ${i + 1}`}`}
                  className="block aspect-square w-full overflow-hidden rounded-lg border-2 border-transparent hover:border-primary-500"
                  onClick={() => {
                    dialog.current?.close();
                    onPick(image);
                  }}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={image.url} alt="" loading="lazy" className="h-full w-full object-cover" />
                </button>
              </li>
            ))}
          </ul>
          <p role="status" className="text-center text-sm text-[var(--color-text-muted)]">
            {loading ? "Loading…" : !error && images.length === 0 ? "No images yet. Upload some first." : ""}
          </p>
          {next && !loading && (
            <button type="button" className={`${plainButton} mx-auto flex`} onClick={() => load(next)}>
              Show more
            </button>
          )}
        </div>
      </dialog>
    </>
  );
}
