import { notFound } from "next/navigation";
import { db } from "@/prisma/db";
import { updatePost } from "@/app/admin/posts/actions";
import { PostForm } from "@/components/admin/PostForm";

type Props = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage({ params }: Props) {
  const { id } = await params;
  const post = await db.post.findUnique({ where: { id } });

  if (!post) {
    notFound();
  }

  const updatePostWithId = updatePost.bind(null, post.id);

  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">記事の編集</h1>
      <PostForm action={updatePostWithId} initialData={post} idleText="変更を更新する" pendingText="更新中..." />
    </div>
  );
}
