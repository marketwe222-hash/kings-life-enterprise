// lib/posts.ts — server only. Published blog posts for the public pages.
import { imageUrl } from "./images";
import { prisma } from "./prisma";

export type PostCard = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  cover: string | null;
};

const formatDate = (d: Date) =>
  d.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Africa/Douala",
  });

export async function getPosts(take?: number): Promise<PostCard[]> {
  const posts = await prisma.post.findMany({
    where: { published: true },
    orderBy: { publishedAt: "desc" },
    take,
    include: { cover: true },
  });
  return posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt || p.content.replace(/^## /gm, "").slice(0, 160),
    date: formatDate(p.publishedAt ?? p.createdAt),
    cover: p.cover ? imageUrl(p.cover.key) : null,
  }));
}

export async function getPost(slug: string) {
  const post = await prisma.post.findFirst({
    where: { slug, published: true },
    include: { cover: true, author: { select: { name: true } } },
  });
  if (!post) return null;
  return {
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    author: post.author?.name ?? null,
    date: formatDate(post.publishedAt ?? post.createdAt),
    cover: post.cover ? imageUrl(post.cover.key) : null,
  };
}
