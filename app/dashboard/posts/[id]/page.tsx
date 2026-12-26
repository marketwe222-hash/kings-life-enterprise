import { notFound, redirect } from "next/navigation";
import { getAdmin } from "@/lib/admin";
import { imageUrl } from "@/lib/images";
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
    include: { cover: true },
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
        cover: post.cover && { id: post.cover.id, url: imageUrl(post.cover.key) },
      }}
    />
  );
}
