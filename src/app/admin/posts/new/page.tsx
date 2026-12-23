import Link from "next/link";
import { createPost } from "../actions";
import { TiptapEditor } from "@/components/admin/TiptapEditor";
import { CoverImageUpload } from "@/components/admin/CoverImageUpload";
import { SubmitButton } from "@/components/admin/SubmitButton";

export default function NewPostPage() {
  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">新規記事の作成</h1>
        <Link href="/admin" className="text-sm text-gray-600 hover:underline">
          ← 一覧へ戻る
        </Link>
      </div>

      <form action={createPost} className="space-y-5 rounded-lg border bg-white p-6 shadow-sm">
        <div>
          <label htmlFor="title" className="block text-sm font-medium text-gray-700">
            タイトル *
          </label>
          <input id="title" name="title" type="text" required className="mt-1 w-full rounded border px-3 py-2" />
        </div>

        <div>
          <label htmlFor="slug" className="block text-sm font-medium text-gray-700">
            スラッグ（URL末尾の半角英数字） *
          </label>
          <input id="slug" name="slug" type="text" required placeholder="my-first-post" className="mt-1 w-full rounded border px-3 py-2" />
        </div>
        <div>
          <label htmlFor="excerpt" className="block text-sm font-medium text-gray-700">
            概要（一覧表示用の短い説明文・任意）
          </label>
          <textarea id="excerpt" name="excerpt" rows={2} className="mt-1 w-full rounded border px-3 py-2" />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
              カテゴリ（任意）
            </label>
            <input id="category" name="category" type="text" placeholder="例: 開発メモ" className="mt-1 w-full rounded border px-3 py-2" />
          </div>

          <div>
            <label htmlFor="tags" className="block text-sm font-medium text-gray-700">
              タグ（カンマ区切り・任意）
            </label>
            <input id="tags" name="tags" type="text" placeholder="例: Next.js, Prisma, Supabase" className="mt-1 w-full rounded border px-3 py-2" />
          </div>
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">アイキャッチ画像（任意）</label>
          <CoverImageUpload name="coverImage" />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-gray-700">本文 *</label>
          <TiptapEditor name="content" />
        </div>

        <div className="flex items-center gap-2">
          <input id="published" name="published" type="checkbox" className="h-4 w-4 rounded border-gray-300" />
          <label htmlFor="published" className="text-sm font-medium text-gray-700">
            すぐに公開する（チェックを外すと下書き保存）
          </label>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <Link href="/admin" className="rounded border px-4 py-2 text-sm text-gray-700 hover:bg-gray-50">
            キャンセル
          </Link>
          <SubmitButton idleText="記事を保存する" pendingText="保存中..." />
        </div>
      </form>
    </div>
  );
}
