"use server";

import { revalidatePath } from "next/cache";
import { requireAdmin } from "@/lib/admin";
import { deleteImageIfUnused } from "@/lib/gallery";
import { prisma } from "@/lib/prisma";

export type PostInput = {
  title: string;
  excerpt: string;
  content: string;
  coverId: string | null;
  published: boolean;
};

export type SaveResult = { ok: true; id: string } | { ok: false; error: string };

function refresh(slug: string) {
  revalidatePath("/");
  revalidatePath("/blog");
  revalidatePath(`/blog/${slug}`);
  revalidatePath("/dashboard/posts");
}

async function freeSlug(title: string) {
  const base =
    title
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 70) || "post";
  for (let n = 1; ; n++) {
    const slug = n === 1 ? base : `${base}-${n}`;
    if (!(await prisma.post.findUnique({ where: { slug } }))) return slug;
  }
}

export async function savePost(
  id: string | null,
  input: PostInput,
): Promise<SaveResult> {
  const admin = await requireAdmin();
  const title = String(input.title).trim().slice(0, 160);
  const content = String(input.content).trim().slice(0, 50_000);
  if (!title) return { ok: false, error: "Please add a title." };
  if (!content) return { ok: false, error: "Please write something first." };

  const published = input.published === true;
  const data = {
    title,
    content,
    excerpt: String(input.excerpt).trim().slice(0, 300),
    coverId: input.coverId ? String(input.coverId) : null,
    published,
  };

  if (!id) {
    const post = await prisma.post.create({
      data: {
        ...data,
        slug: await freeSlug(title),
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
      publishedAt: old.publishedAt ?? (published ? new Date() : null),
    },
  });
  if (old.coverId && old.coverId !== data.coverId)
    await deleteImageIfUnused(old.coverId);
  refresh(old.slug);
  return { ok: true, id: old.id };
}

export async function deletePost(id: string) {
  await requireAdmin();
  const post = await prisma.post.delete({ where: { id: String(id) } });
  if (post.coverId) await deleteImageIfUnused(post.coverId);
  refresh(post.slug);
}
