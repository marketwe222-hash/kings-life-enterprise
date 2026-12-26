import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { cache } from "react";
import { Footer } from "@/components/layout/footer";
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

  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1 pb-20">
        {post.cover && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={post.cover} alt="" className="h-[45vh] min-h-64 w-full object-cover" />
        )}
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
      </main>
      <Footer />
    </div>
  );
}
