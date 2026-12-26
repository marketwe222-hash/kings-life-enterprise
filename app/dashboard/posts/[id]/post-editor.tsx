"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, ExternalLink, Trash2 } from "lucide-react";
import { IMAGE_TYPES, UploadError, uploadImage } from "@/components/dashboard/upload-image";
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
  cover: { id: string; url: string } | null;
};

export function PostEditor({ post }: { post: Post | null }) {
  const router = useRouter();
  const [title, setTitle] = useState(post?.title ?? "");
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [cover, setCover] = useState(post?.cover ?? null);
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

  const save = (published: boolean) =>
    run("Saving…", async () => {
      const result = await savePost(post?.id ?? null, {
        title,
        excerpt,
        content,
        coverId: cover?.id ?? null,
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
          <span className={label}>Cover photo (optional)</span>
          {cover && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={cover.url} alt="Cover" className="mb-3 aspect-[16/9] w-full max-w-md rounded-lg object-cover" />
          )}
          <div className="flex flex-wrap gap-2">
            <label className={`${plainButton} cursor-pointer focus-within:ring-2 focus-within:ring-primary-500`}>
              {cover ? "Upload another" : "Upload photo"}
              <input
                type="file"
                accept={IMAGE_TYPES}
                className="sr-only"
                disabled={!!busy}
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  e.target.value = "";
                  if (file) run("Uploading the photo…", async () => setCover(await uploadImage(file)));
                }}
              />
            </label>
            <ImagePicker disabled={!!busy} onPick={(image) => setCover(image)} />
            {cover && (
              <button type="button" className={plainButton} onClick={() => setCover(null)}>
                Remove photo
              </button>
            )}
          </div>
        </div>
        <div>
          <label className={label} htmlFor="excerpt">Short summary (optional)</label>
          <textarea id="excerpt" rows={2} maxLength={300} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} className={input} />
          <p className="mt-1 text-xs text-[var(--color-text-subtle)]">Shown on the blog cards. If empty, the start of the text is used.</p>
        </div>
        <div>
          <label className={label} htmlFor="content">Text</label>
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
