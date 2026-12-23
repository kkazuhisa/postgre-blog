import Link from "next/link";
import { db } from "@/prisma/db";
import { deletePost } from "./posts/actions";

export default async function AdminDashboardPage() {
  const posts = await db.post.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      published: true,
      createdAt: true,
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">記事管理一覧</h1>
        <Link href="/admin/posts/new" className="rounded bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800">
          新規記事を作成
        </Link>
      </div>
      {posts.length === 0 ? (
        <div className="rounded-lg border bg-white p-8 text-center text-gray-500">まだ記事がありません。「新規記事を作成」から最初の投稿を作成しましょう。</div>
      ) : (
        <div className="overflow-hidden rounded-lg border bg-white shadow-sm">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-gray-50 text-gray-600">
              <tr>
                <th className="px-4 py-3 font-medium">タイトル</th>
                <th className="px-4 py-3 font-medium">ステータス</th>
                <th className="px-4 py-3 font-medium">作成日</th>
                <th className="px-4 py-3 text-right font-medium">操作</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {posts.map((post) => {
                const deletePostWithId = deletePost.bind(null, post.id);

                return (
                  <tr key={post.id} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-gray-900">
                      <Link href={`/admin/posts/${post.id}/edit`} className="hover:underline">
                        {post.title}
                      </Link>
                      <div className="text-xs text-gray-400">/{post.slug}</div>
                    </td>
                    <td className="px-4 py-3">
                      {post.published ? <span className="inline-flex rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-800">公開中</span> : <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">下書き</span>}
                    </td>
                    <td className="px-4 py-3 text-gray-500">{new Date(post.createdAt).toLocaleDateString("ja-JP")}</td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-3">
                        <Link href={`/admin/posts/${post.id}/edit`} className="text-blue-600 hover:underline">
                          編集
                        </Link>
                        <form action={deletePostWithId}>
                          <button type="submit" className="text-red-600 hover:underline">
                            削除
                          </button>
                        </form>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
