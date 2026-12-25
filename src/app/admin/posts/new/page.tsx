import { createPost } from "@/app/admin/posts/actions";
import { PostForm } from "@/components/admin/PostForm";

export default function NewPostPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-8">
      <h1 className="mb-6 text-2xl font-bold text-gray-900">新規記事の作成</h1>
      <PostForm action={createPost} idleText="記事を保存する" pendingText="保存中..." />
    </div>
  );
}
