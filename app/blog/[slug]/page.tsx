import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { getPost } from "@/lib/posts";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };
const load = cache(getPost);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await load((await params).slug);
  if (!post) return { title: "Post not found | Kings Life SARL" };
  return {
    title: `${post.title} | Kings Life SARL`,
    description: post.excerpt || post.content.slice(0, 160),
    openGraph: post.cover ? { images: [post.cover] } : undefined,
  };
}

export default async function PostPage({ params }: Props) {
  const post = await load((await params).slug);
  if (!post) notFound();
  const [first, ...more] = post.media;

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1 pb-20">
        {first &&
          (first.video ? (
            <div className="bg-[var(--color-primary-950)] px-4 py-6">
              <video src={first.url} poster={first.poster ?? undefined} controls playsInline preload="metadata" className="mx-auto max-h-[75vh] w-full max-w-5xl rounded-xl" />
            </div>
          ) : (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={first.url} alt={first.alt} className="h-[45vh] min-h-64 w-full object-cover" />
          ))}
        {/* Long text stays in a readable column */}
        <article className="mx-auto max-w-3xl px-6 pt-12">
          <Link href="/blog" className="text-sm font-semibold text-[var(--color-primary-700)] hover:underline">
            ← All posts
          </Link>
          <h1 className="mt-5 text-4xl font-black leading-tight text-[var(--color-primary-900)]">
            {post.title}
          </h1>
          <p className="mt-3 text-sm text-gray-600">
            {post.date}
            {post.author && ` · ${post.author}`}
          </p>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-gray-800">
            {post.content
              .replace(/\r\n/g, "\n")
              .replace(/^(## .*)$/gm, "\n$1\n")
              .split(/\n{2,}/)
              .filter((part) => part.trim())
              .map((part, i) =>
                part.trim().startsWith("## ") ? (
                  <h2 key={i} className="pt-4 text-2xl font-bold text-[var(--color-primary-900)]">
                    {part.trim().slice(3)}
                  </h2>
                ) : (
                  <p key={i} className="whitespace-pre-line break-words">{part.trim()}</p>
                ),
              )}
          </div>
        </article>
        {more.length > 0 && (
          <div className={`mx-auto mt-12 grid max-w-5xl gap-4 px-6 ${more.length > 1 ? "sm:grid-cols-2" : ""}`}>
            {more.map((m) =>
              m.video ? (
                <video key={m.id} src={m.url} poster={m.poster ?? undefined} controls playsInline preload="metadata" className="aspect-video w-full rounded-xl bg-black" />
              ) : (
                <a key={m.id} href={m.url} target="_blank" rel="noopener noreferrer">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={m.url} alt={m.alt} loading="lazy" className="aspect-video w-full rounded-xl object-cover" />
                </a>
              ),
            )}
          </div>
        )}
      </main>
    </div>
  );
}
