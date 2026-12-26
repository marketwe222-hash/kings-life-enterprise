import Link from "next/link";
import type { PostCard as Post } from "@/lib/posts";

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--color-primary-100)] bg-white transition-shadow hover:shadow-lg"
    >
      <div className="aspect-[16/9] overflow-hidden bg-[var(--color-primary-50)]">
        {post.cover ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={post.cover}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-5xl" aria-hidden="true">
            🌱
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-sm text-[var(--color-primary-700)]">{post.date}</p>
        <h3 className="mt-2 text-xl font-bold leading-snug text-[var(--color-primary-900)] group-hover:underline">
          {post.title}
        </h3>
        <p className="mt-2 line-clamp-3 text-sm text-gray-600">{post.excerpt}</p>
      </div>
    </Link>
  );
}
