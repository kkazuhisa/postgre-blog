import Link from "next/link";
import { formatDate } from "@/utils/date";
import { DeletePostButton } from "@/components/admin/DeletePostButton";
import { deletePost } from "@/app/admin/posts/actions";

export type AdminPostItem = {
  id: string;
  title: string;
  slug: string;
  category: string | null;
  published: boolean;
  createdAt: Date;
};

type Props = {
  post: AdminPostItem;
};

export function AdminPostRow({ post }: Props) {
  return (
    <tr className="border-b transition hover:bg-gray-50">
      <td className="px-4 py-3">
        <div className="font-medium text-gray-900">{post.title}</div>
        <div className="mt-0.5 flex flex-wrap items-center gap-2 text-xs text-gray-500">
          <span>/{post.slug}</span>
          {post.category && <span className="rounded bg-gray-100 px-1.5 py-0.5 text-gray-600">{post.category}</span>}
        </div>
      </td>

      <td className="px-4 py-3">{post.published ? <span className="inline-flex rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-medium text-emerald-800">公開中</span> : <span className="inline-flex rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">下書き</span>}</td>

      <td className="px-4 py-3 text-sm text-gray-600">{formatDate(post.createdAt)}</td>

      <td className="px-4 py-3">
        <div className="flex items-center justify-end gap-2">
          {post.published && (
            <Link href={`/posts/${post.slug}`} target="_blank" className="rounded border bg-white px-2.5 py-1 text-xs text-gray-600 hover:bg-gray-50">
              表示
            </Link>
          )}
          <Link href={`/admin/posts/${post.id}/edit`} className="rounded border bg-white px-2.5 py-1 text-xs font-medium text-gray-700 hover:bg-gray-50">
            編集
          </Link>
          <DeletePostButton action={deletePost.bind(null, post.id)} postTitle={post.title} />
        </div>
      </td>
    </tr>
  );
}
