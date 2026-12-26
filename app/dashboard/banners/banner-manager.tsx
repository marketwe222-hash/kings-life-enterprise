"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, Eye, EyeOff, ImagePlus, RefreshCw, Trash2 } from "lucide-react";
import { ImagePicker } from "@/components/dashboard/image-picker";
import { card, dangerButton, errorBox, input, plainButton, primaryButton } from "@/components/dashboard/styles";
import { IMAGE_TYPES, UploadError, uploadImage } from "@/components/dashboard/upload-image";
import type { BannerPage } from "@/lib/banners";
import { addSlide, deleteSlide, moveSlide, saveSlideText, setPageBanner, setSlideImage, setSlideVisible } from "./actions";

type Slide = { id: string; title: string; text: string; published: boolean; image: string };
type Page = { page: BannerPage; label: string; path: string; image: string };

const LAST = "The homepage needs at least one visible slide.";

export function BannerManager({ slides, pages }: { slides: Slide[]; pages: Page[] }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const target = useRef<(imageId: string) => Promise<void>>(null);
  const [busy, setBusy] = useState("");
  const [error, setError] = useState("");

  async function run(message: string, work: () => Promise<void>) {
    setError("");
    setBusy(message);
    try {
      await work();
    } catch (err) {
      setError(err instanceof UploadError ? err.message : "That did not work. Please try again.");
    } finally {
      setBusy("");
      router.refresh();
    }
  }

  const upload = (use: (imageId: string) => Promise<void>) => {
    target.current = use;
    fileRef.current?.click();
  };

  return (
    <div className="space-y-10">
      <input
        ref={fileRef}
        type="file"
        accept={IMAGE_TYPES}
        hidden
        aria-label="Upload banner photo"
        onChange={(e) => {
          const file = e.target.files?.[0];
          e.target.value = "";
          const use = target.current;
          if (file && use)
            run("Uploading the photo…", async () => use((await uploadImage(file)).id));
        }}
      />

      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-semibold text-[var(--color-text)]">Banners</h1>
            <p className="mt-1 text-sm text-[var(--color-text-muted)]">
              The slides at the top of the homepage. Wide photos look best.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <ImagePicker photosOnly disabled={!!busy} onPick={(m) => run("Adding the slide…", () => addSlide(m.id))} />
            <button type="button" className={primaryButton} disabled={!!busy} onClick={() => upload(addSlide)}>
              <ImagePlus size={16} /> Add a slide
            </button>
          </div>
        </div>
        {error && <p role="alert" className={errorBox}>{error}</p>}
        <p role="status" className="min-h-5 text-sm text-[var(--color-text-muted)]">{busy}</p>

        <ul className="grid gap-5 lg:grid-cols-2">
          {slides.map((slide, i) => (
            <li key={slide.id} className={`${card} overflow-hidden`}>
              <div className="relative aspect-[2/1] bg-[var(--color-primary-50)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={slide.image} alt={slide.title} className={`h-full w-full object-cover ${slide.published ? "" : "opacity-40"}`} />
                {!slide.published && (
                  <span className="absolute left-3 top-3 rounded-full bg-black/70 px-3 py-1 text-xs font-medium text-white">
                    Hidden
                  </span>
                )}
              </div>
              <div className="space-y-4 p-4">
                <SlideText
                  key={`${slide.title}|${slide.text}`}
                  slide={slide}
                  number={i + 1}
                  busy={!!busy}
                  onSave={(title, text) =>
                    run("Saving…", async () => {
                      if (!(await saveSlideText(slide.id, title, text))) setError("Please write a title.");
                    })
                  }
                />
                <div className="flex flex-wrap gap-2">
                  <button type="button" aria-label="Move earlier" className={plainButton} disabled={!!busy || i === 0} onClick={() => run("Moving…", () => moveSlide(slide.id, -1))}>
                    <ArrowLeft size={14} />
                  </button>
                  <button type="button" aria-label="Move later" className={plainButton} disabled={!!busy || i === slides.length - 1} onClick={() => run("Moving…", () => moveSlide(slide.id, 1))}>
                    <ArrowRight size={14} />
                  </button>
                  <button type="button" className={plainButton} disabled={!!busy} onClick={() => upload((id) => setSlideImage(slide.id, id))}>
                    <RefreshCw size={14} /> Change photo
                  </button>
                  <ImagePicker photosOnly disabled={!!busy} onPick={(m) => run("Changing the photo…", () => setSlideImage(slide.id, m.id))} />
                  <button
                    type="button"
                    className={plainButton}
                    disabled={!!busy}
                    onClick={() =>
                      run("Saving…", async () => {
                        if (!(await setSlideVisible(slide.id, !slide.published))) setError(LAST);
                      })
                    }
                  >
                    {slide.published ? <EyeOff size={14} /> : <Eye size={14} />}
                    {slide.published ? "Hide" : "Show"}
                  </button>
                  <button
                    type="button"
                    className={dangerButton}
                    disabled={!!busy}
                    onClick={() => {
                      if (confirm(`Delete the slide “${slide.title}”? The photo stays in Photos & videos.`))
                        run("Deleting…", async () => {
                          if (!(await deleteSlide(slide.id))) setError(LAST);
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
      </section>

      <section className="space-y-5">
        <div>
          <h2 className="text-xl font-semibold text-[var(--color-text)]">Photo at the top of other pages</h2>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">Changes show at once.</p>
        </div>
        <ul className="grid gap-5 sm:grid-cols-2">
          {pages.map((p) => (
            <li key={p.page} className={`${card} overflow-hidden`}>
              <div className="aspect-[2/1] bg-[var(--color-primary-50)]">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={p.image} alt={`${p.label} banner`} className="h-full w-full object-cover" />
              </div>
              <div className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-semibold text-[var(--color-text)]">{p.label}</h3>
                  <a href={p.path} target="_blank" rel="noopener noreferrer" className={plainButton}>
                    <ExternalLink size={14} /> View page
                  </a>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button type="button" className={plainButton} disabled={!!busy} aria-label={`Change the ${p.label} photo`} onClick={() => upload((id) => setPageBanner(p.page, id))}>
                    <RefreshCw size={14} /> Change photo
                  </button>
                  <ImagePicker photosOnly disabled={!!busy} onPick={(m) => run("Changing the photo…", () => setPageBanner(p.page, m.id))} />
                </div>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

function SlideText({
  slide,
  number,
  busy,
  onSave,
}: {
  slide: Slide;
  number: number;
  busy: boolean;
  onSave: (title: string, text: string) => void;
}) {
  const [title, setTitle] = useState(slide.title);
  const [text, setText] = useState(slide.text);
  const changed = title !== slide.title || text !== slide.text;
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        onSave(title, text);
      }}
    >
      <input value={title} maxLength={80} required aria-label={`Title of slide ${number}`} placeholder="Title" className={`${input} font-semibold`} onChange={(e) => setTitle(e.target.value)} />
      <textarea value={text} maxLength={200} rows={2} aria-label={`Text of slide ${number}`} placeholder="Short text under the title (optional)" className={input} onChange={(e) => setText(e.target.value)} />
      {changed && (
        <button type="submit" className={primaryButton} disabled={busy}>
          Save text
        </button>
      )}
    </form>
  );
}
