import Link from "next/link";
import { db } from "@/prisma/db";
import { AdminPostRow } from "@/components/admin/AdminPostRow";

export default async function AdminDashboardPage() {
  const posts = await db.post.findMany({
    orderBy: { createdAt: "desc" },
    select: {
      id: true,
      title: true,
      slug: true,
      category: true,
      published: true,
      createdAt: true,
    },
  });

  return (
    <div className="mx-auto max-w-5xl px-4 py-8">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">記事管理</h1>
        <Link href="/admin/posts/new" className="rounded bg-black px-4 py-2 text-sm font-medium text-white hover:bg-gray-800">
          + 新規作成
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-lg border bg-white p-8 text-center text-gray-500">まだ記事がありません。「+ 新規作成」から最初の記事を投稿してください。</div>
      ) : (
        <div className="overflow-x-auto rounded-lg border bg-white shadow-2xs">
          <table className="w-full text-left text-sm">
            <thead className="border-b bg-gray-50 text-xs font-semibold text-gray-600">
              <tr>
                <th className="px-4 py-3">タイトル / スラッグ</th>
                <th className="px-4 py-3">ステータス</th>
                <th className="px-4 py-3">作成日</th>
                <th className="px-4 py-3 text-right">操作</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <AdminPostRow key={post.id} post={post} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
