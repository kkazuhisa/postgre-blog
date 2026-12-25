import Link from "next/link";
import { TiptapEditor } from "@/components/admin/TiptapEditor";
import { SubmitButton } from "@/components/admin/SubmitButton";

export type PostFormInitialData = {
  title: string;
  slug: string;
  excerpt: string | null;
  coverImage: string | null;
  category: string | null;
  tags: string[];
  content: string;
  published: boolean;
};

type Props = {
  action: (formData: FormData) => Promise<void>;
  initialData?: PostFormInitialData;
  idleText: string;
  pendingText: string;
};

export function PostForm({ action, initialData, idleText, pendingText }: Props) {
  return (
    <form action={action} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-gray-700">
          タイトル *
        </label>
        <input id="title" name="title" type="text" required defaultValue={initialData?.title ?? ""} className="mt-1 w-full rounded border bg-white px-3 py-2" />
      </div>

      <div>
        <label htmlFor="slug" className="block text-sm font-medium text-gray-700">
          スラッグ（URL末尾の英数字） *
        </label>
        <input id="slug" name="slug" type="text" required placeholder="my-first-post" defaultValue={initialData?.slug ?? ""} className="mt-1 w-full rounded border bg-white px-3 py-2" />
      </div>

      <div>
        <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700">
          概要（一覧に表示）
        </label>
        <textarea id="excerpt" name="excerpt" rows={2} defaultValue={initialData?.excerpt ?? ""} className="mt-1 w-full rounded border bg-white px-3 py-2" />
      </div>

      <div>
        <label htmlFor="coverImage" className="block text-sm font-medium text-gray-700">
          アイキャッチ画像URL（任意）
        </label>
        <input id="coverImage" name="coverImage" type="url" placeholder="https://..." defaultValue={initialData?.coverImage ?? ""} className="mt-1 w-full rounded border bg-white px-3 py-2" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="category" className="block text-sm font-medium text-gray-700">
            カテゴリ（任意）
          </label>
          <input id="category" name="category" type="text" placeholder="例: 開発メモ" defaultValue={initialData?.category ?? ""} className="mt-1 w-full rounded border bg-white px-3 py-2" />
        </div>

        <div>
          <label htmlFor="tags" className="block text-sm font-medium text-gray-700">
            タグ（カンマ区切り・任意）
          </label>
          <input id="tags" name="tags" type="text" placeholder="例: Next.js, Prisma, Supabase" defaultValue={initialData?.tags.join(", ") ?? ""} className="mt-1 w-full rounded border bg-white px-3 py-2" />
        </div>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">本文 *</label>
        <TiptapEditor initialContent={initialData?.content ?? ""} />
      </div>

      <div className="flex items-center gap-2">
        <input id="published" name="published" type="checkbox" defaultChecked={initialData?.published ?? false} className="h-4 w-4 rounded border-gray-300" />
        <label htmlFor="published" className="text-sm font-medium text-gray-700">
          公開する（チェックを外すと下書き保存）
        </label>
      </div>

      <div className="flex items-center gap-4 pt-2">
        <SubmitButton idleText={idleText} pendingText={pendingText} />
        <Link href="/admin" className="rounded border bg-white px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
          キャンセル
        </Link>
      </div>
    </form>
  );
}
