// lib/posts.ts — server only. Published blog posts for the public pages.
import { stillUrl, toMedia } from "./media";
import { prisma } from "./prisma";

export type PostCard = {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  /** Picture for the card. A video without a still has none. */
  cover: string | null;
  hasVideo: boolean;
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
    include: {
      cover: true,
      media: { where: { image: { contentType: { startsWith: "video/" } } } },
    },
  });
  return posts.map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt || p.content.replace(/^## /gm, "").slice(0, 160),
    date: formatDate(p.publishedAt ?? p.createdAt),
    cover: stillUrl(p.cover),
    hasVideo: p.media.length > 0,
  }));
}

export async function getPost(slug: string) {
  const post = await prisma.post.findFirst({
    where: { slug, published: true },
    include: {
      cover: true,
      author: { select: { name: true } },
      media: { orderBy: { sortOrder: "asc" }, include: { image: true } },
    },
  });
  if (!post) return null;
  return {
    title: post.title,
    excerpt: post.excerpt,
    content: post.content,
    author: post.author?.name ?? null,
    date: formatDate(post.publishedAt ?? post.createdAt),
    cover: stillUrl(post.cover),
    // Posts written before videos were possible only have a cover
    media: post.media.length
      ? post.media.map((m) => toMedia(m.image))
      : post.cover
        ? [toMedia(post.cover)]
        : [],
  };
}
