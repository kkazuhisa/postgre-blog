"use server";

import { revalidatePath, revalidateTag } from "next/cache";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import { sanitizeBlogHtml } from "@/utils/sanitize";
import { db } from "@/prisma/db";

// 認証チェック用ヘルパー
async function requireUser() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return user;
}

// フォームデータのパース＆サニタイズ共通ヘルパー
function parsePostFormData(formData: FormData) {
  const title = formData.get("title") as string;
  const slug = formData.get("slug") as string;
  const excerpt = (formData.get("excerpt") as string) || null;
  const coverImage = (formData.get("coverImage") as string) || null;
  const rawContent = formData.get("content") as string;
  const published = formData.get("published") === "on";
  const category = (formData.get("category") as string)?.trim() || null;
  const rawTags = (formData.get("tags") as string) || "";
  const tags = rawTags
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);

  const content = sanitizeBlogHtml(rawContent);

  return {
    title,
    slug,
    excerpt,
    coverImage,
    category,
    tags,
    content,
    published,
  };
}

// キャッシュ一括パージ用ヘルパー
function revalidateBlogCache(slug?: string) {
  revalidateTag("posts", "max");
  revalidatePath("/");
  revalidatePath("/posts");
  revalidatePath("/admin");
  if (slug) {
    revalidatePath(`/posts/${slug}`);
  }
}

// 1. 記事の新規作成
export async function createPost(formData: FormData) {
  await requireUser();
  const data = parsePostFormData(formData);

  await db.post.create({ data });

  revalidateBlogCache(data.slug);
  redirect("/admin");
}

// 2. 記事の更新
export async function updatePost(id: string, formData: FormData) {
  await requireUser();
  const data = parsePostFormData(formData);

  await db.post.update({
    where: { id },
    data,
  });

  revalidateBlogCache(data.slug);
  redirect("/admin");
}

// 3. 記事の削除
export async function deletePost(id: string) {
  await requireUser();

  const deleted = await db.post.delete({
    where: { id },
    select: { slug: true },
  });

  revalidateBlogCache(deleted.slug);
}
