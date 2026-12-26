"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, ExternalLink, ImagePlus, Trash2, X } from "lucide-react";
import { MediaThumb } from "@/components/dashboard/media-thumb";
import { UploadError } from "@/components/dashboard/upload-image";
import { MEDIA_TYPES, uploadMedia } from "@/components/dashboard/upload-media";
import type { Media } from "@/lib/media";
import { ImagePicker } from "@/components/dashboard/image-picker";
import { card, dangerButton, errorBox, input, plainButton, primaryButton } from "@/components/dashboard/styles";
import { deletePost, savePost } from "../actions";

type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  published: boolean;
  media: Media[];
};

export function PostEditor({ post }: { post: Post | null }) {
  const router = useRouter();
  const [title, setTitle] = useState(post?.title ?? "");
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [media, setMedia] = useState<Media[]>(post?.media ?? []);
  const [busy, setBusy] = useState("");
  const [note, setNote] = useState("");
  const [error, setError] = useState("");

  async function run(message: string, work: () => Promise<void>) {
    setError("");
    setNote("");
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
    }
  }

  const add = (item: Media) =>
    setMedia((old) => (old.some((m) => m.id === item.id) ? old : [...old, item]));

  const move = (from: number, to: number) =>
    setMedia((old) => {
      const next = [...old];
      [next[from], next[to]] = [next[to], next[from]];
      return next;
    });

  const save = (published: boolean) =>
    run("Saving…", async () => {
      const result = await savePost(post?.id ?? null, {
        title,
        excerpt,
        content,
        mediaIds: media.map((m) => m.id),
        published,
      });
      if (!result.ok) return setError(result.error);
      setNote(published ? "Published. It is on the site now." : "Saved as a draft.");
      if (post) router.refresh();
      else router.replace("/dashboard/posts");
    });

  const label = "block text-sm font-medium text-[var(--color-text)] mb-1.5";

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Link href="/dashboard/posts" className={plainButton} aria-label="Back to all posts">
            <ArrowLeft size={16} />
          </Link>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">
            {post ? "Edit post" : "New post"}
          </h1>
        </div>
        {post?.published && (
          <a href={`/blog/${post.slug}`} target="_blank" rel="noopener noreferrer" className={plainButton}>
            <ExternalLink size={14} /> View on site
          </a>
        )}
      </div>

      <div className={`${card} space-y-5 p-6`}>
        <div>
          <label className={label} htmlFor="title">Title</label>
          <input id="title" value={title} maxLength={160} onChange={(e) => setTitle(e.target.value)} className={input} />
        </div>
        <div>
          <span className={label}>Photos and videos (optional)</span>
          <p className="mb-3 text-xs text-[var(--color-text-subtle)]">
            Add as many as you like, or none. The first one is shown at the top of the post.
          </p>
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
        </div>
        <div>
          <label className={label} htmlFor="excerpt">Short summary (optional)</label>
          <textarea id="excerpt" rows={2} maxLength={300} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className={input} />
          <p className="mt-1 text-xs text-[var(--color-text-subtle)]">Shown on the blog cards. If empty, the start of the text is used.</p>
        </div>
        <div>
          <label className={label} htmlFor="content">Text (optional if you add a photo or video)</label>
          <textarea id="content" rows={16} value={content} onChange={(e) => setContent(e.target.value)} className={input} />
          <p className="mt-1 text-xs text-[var(--color-text-subtle)]">
            Leave an empty line between paragraphs. Start a line with ## to make it a heading.
          </p>
        </div>
      </div>

      {error && <p role="alert" className={errorBox}>{error}</p>}
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" className={primaryButton} disabled={!!busy} onClick={() => save(true)}>
          {post?.published ? "Save changes" : "Publish"}
        </button>
        <button type="button" className={plainButton} disabled={!!busy} onClick={() => save(false)}>
          {post?.published ? "Unpublish" : "Save as draft"}
        </button>
        {post && (
          <button
            type="button"
            className={dangerButton}
            disabled={!!busy}
            onClick={() => {
              if (confirm("Delete this post? This cannot be undone."))
                run("Deleting…", async () => {
                  await deletePost(post.id);
                  router.replace("/dashboard/posts");
                });
            }}
          >
            <Trash2 size={14} /> Delete
          </button>
        )}
        <span role="status" className="text-sm text-[var(--color-text-muted)]">{busy || note}</span>
      </div>
    </div>
  );
}
