import type { Metadata } from "next";
import { Footer } from "@/components/layout/footer";
import { PostCard } from "@/components/layout/post-card";
import { getPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog | Kings Life SARL",
  description: "News, harvest updates and advice from Kings Life SARL.",
};

// Always read from the database, so the site can be built without one.
export const dynamic = "force-dynamic";

export default async function BlogPage() {
  const posts = await getPosts();
  return (
    <div className="flex min-h-screen flex-col bg-white">
      <main className="flex-1">
        <header className="bg-[var(--color-primary-900)] px-6 py-20 text-white">
          <h1 className="text-4xl font-black md:text-5xl">Latest from the farm</h1>
          <p className="mt-3 text-white/80">
            News, harvest updates and advice from our team.
          </p>
        </header>
        <div className="px-6 py-16">
          {posts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => (
                <PostCard key={post.slug} post={post} />
              ))}
            </div>
          ) : (
            <p className="py-12 text-center text-[var(--color-primary-800)]">
              Our first stories are on the way. Check back soon.
            </p>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
