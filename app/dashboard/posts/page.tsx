import Link from "next/link";
import { redirect } from "next/navigation";
import { Plus } from "lucide-react";
import { card, primaryButton } from "@/components/dashboard/styles";
import { getAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";

export default async function PostsPage() {
  if (!(await getAdmin())) redirect("/auth/login");
  const posts = await prisma.post.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold text-[var(--color-text)]">Blog</h1>
          <p className="mt-1 text-sm text-[var(--color-text-muted)]">
            The three newest published posts also show on the homepage.
          </p>
        </div>
        <Link href="/dashboard/posts/new" className={primaryButton}>
          <Plus size={16} /> New post
        </Link>
      </div>
      {posts.length === 0 ? (
        <p className={`${card} p-10 text-center text-sm text-[var(--color-text-muted)]`}>
          No posts yet. Write the first one to fill the blog.
        </p>
      ) : (
        <ul className={`${card} divide-y divide-[var(--color-border)]`}>
          {posts.map((post) => (
            <li key={post.id}>
              <Link
                href={`/dashboard/posts/${post.id}`}
                className="flex items-center justify-between gap-4 px-5 py-4 hover:bg-[var(--color-surface-raised)]"
              >
                <span className="min-w-0">
                  <span className="block truncate font-medium text-[var(--color-text)]">{post.title}</span>
                  <span className="text-sm text-[var(--color-text-subtle)]">
                    {(post.publishedAt ?? post.createdAt).toLocaleDateString("en-GB", { dateStyle: "medium", timeZone: "Africa/Douala" })}
                  </span>
                </span>
                <span
                  className={`shrink-0 rounded-full px-3 py-1 text-xs font-medium ${
                    post.published
                      ? "bg-primary-100 text-primary-800"
                      : "bg-[var(--color-warning-bg)] text-[var(--color-warning)]"
                  }`}
                >
                  {post.published ? "Published" : "Draft"}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
