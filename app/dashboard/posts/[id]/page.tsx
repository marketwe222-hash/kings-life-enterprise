import { notFound, redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin";
import { toMedia } from "@/lib/media";
import { prisma } from "@/lib/prisma";
import { PostEditor } from "./post-editor";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  if (!(await getAdmin())) redirect("/auth/login");
  const { id } = await params;
  if (id === "new") return <PostEditor key="new" post={null} />;

  const post = await prisma.post.findUnique({
    where: { id },
    include: {
      cover: true,
      media: { orderBy: { sortOrder: "asc" }, include: { image: true } },
    },
  });
  if (!post) notFound();
  return (
    <PostEditor
      key={post.id}
      post={{
        id: post.id,
        slug: post.slug,
        title: post.title,
        excerpt: post.excerpt,
        content: post.content,
        published: post.published,
        media: post.media.length
          ? post.media.map((m) => toMedia(m.image))
          : post.cover
            ? [toMedia(post.cover)]
            : [],
      }}
    />
  );
}
