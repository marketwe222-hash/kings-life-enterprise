// components/layout/blog-preview.tsx — latest posts on the homepage
import Link from "next/link";
import { getPosts, type PostCard as Post } from "@/lib/posts";
import { PostCard } from "./post-card";

export async function BlogPreview() {
  let posts: Post[] = [];
  try {
    posts = await getPosts(3);
  } catch (err) {
    console.error("Could not load the blog:", err);
  }

  return (
    <section id="blog" className="bg-white px-6 py-24">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-4xl font-black text-[var(--color-primary-900)]">
            Latest from the farm
          </h2>
          <p className="mt-2 text-gray-600">
            News, harvest updates and advice from our team.
          </p>
        </div>
        {posts.length > 0 && (
          <Link
            href="/blog"
            className="rounded-xl border border-[var(--color-primary-500)] px-5 py-2.5 text-sm font-bold text-[var(--color-primary-700)] hover:bg-[var(--color-primary-50)]"
          >
            See all posts
          </Link>
        )}
      </div>
      {posts.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      ) : (
        <p className="rounded-2xl bg-[var(--color-primary-50)] px-6 py-12 text-center text-[var(--color-primary-800)]">
          Our first stories are on the way. Check back soon.
        </p>
      )}
    </section>
  );
}
