"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import DOMPurify from "isomorphic-dompurify";
import { createClient } from "@/utils/supabase/server";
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

// HTMLサニタイズ用ヘルパー（iframe等の埋め込みも許可する場合の設定）
function sanitizeHtml(dirty: string) {
  return DOMPurify.sanitize(dirty, {
    ADD_TAGS: ["iframe"],
    ADD_ATTR: ["allow", "allowfullscreen", "frameborder", "scrolling", "target"],
  });
}

// 1. 記事の新規作成
export async function createPost(formData: FormData) {
  await requireUser();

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

  const content = sanitizeHtml(rawContent);

  await db.post.create({
    data: {
      title,
      slug,
      excerpt,
      coverImage,
      category,
      tags,
      content,
      published,
    },
  });

  revalidatePath("/posts");
  revalidatePath("/admin");
  redirect("/admin");
}

// 2. 記事の更新
export async function updatePost(id: string, formData: FormData) {
  await requireUser();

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

  const content = sanitizeHtml(rawContent);

  await db.post.update({
    where: { id },
    data: {
      title,
      slug,
      excerpt,
      coverImage,
      category,
      tags,
      content,
      published,
    },
  });

  revalidatePath("/posts");
  revalidatePath(`/posts/${slug}`);
  revalidatePath("/admin");
  redirect("/admin");
}

// 3. 記事の削除
export async function deletePost(id: string) {
  await requireUser();

  await db.post.delete({
    where: { id },
  });

  revalidatePath("/posts");
  revalidatePath("/admin");
}
