"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";
import { prisma } from "@/lib/prisma";
import { freeSlug } from "@/lib/slug";

export type PostInput = {
  title: string;
  excerpt: string;
  content: string;
  /** Photos and videos, in order */
  mediaIds: string[];
  published: boolean;
};

export type SaveResult = { ok: true; id: string } | { ok: false; error: string };

function refresh(slug: string) {
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/dashboard/posts");
}

export async function savePost(
  id: string | null,
  input: PostInput,
): Promise<SaveResult> {
  const admin = await requireAdmin();
  const title = String(input.title).trim().slice(0, 160);
  const content = String(input.content).trim().slice(0, 50_000);
  if (!title) return { ok: false, error: "Please add a title." };
  const mediaIds = [...new Set(input.mediaIds.map(String))].slice(0, 20);
  if (!content && mediaIds.length === 0)
    return { ok: false, error: "Please write something, or add a photo or video." };

  const published = input.published === true;
  const data = {
    title,
    content,
    excerpt: String(input.excerpt).trim().slice(0, 300),
    coverId: mediaIds[0] ?? null,
    published,
  };

  const media = mediaIds.map((imageId, sortOrder) => ({ imageId, sortOrder }));

  if (!id) {
    const post = await prisma.post.create({
      data: {
        ...data,
        media: { create: media },
        slug: await freeSlug(title, (slug) => prisma.post.findUnique({ where: { slug } })),
        authorId: admin.id,
        publishedAt: published ? new Date() : null,
      },
    });
    refresh(post.slug);
    return { ok: true, id: post.id };
  }

  const old = await prisma.post.findUnique({ where: { id: String(id) } });
  if (!old) return { ok: false, error: "This post no longer exists." };
  // The web address never changes, so links people shared keep working.
  await prisma.post.update({
    where: { id: old.id },
    data: {
      ...data,
      media: { deleteMany: {}, create: media },
      publishedAt: old.publishedAt ?? (published ? new Date() : null),
    },
  });
  refresh(old.slug);
  return { ok: true, id: old.id };
}

export async function deletePost(id: string) {
  await requireAdmin();
  const post = await prisma.post.delete({ where: { id: String(id) } });
  refresh(post.slug);
}
