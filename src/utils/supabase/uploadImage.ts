import { createClient } from "@/utils/supabase/client";

export async function uploadBlogImage(file: File): Promise<string> {
  const supabase = createClient();

  // 拡張子を取得し、重複しないランダムなファイル名を生成
  const fileExt = file.name.split(".").pop();
  const fileName = `${Date.now()}-${Math.random().toString(36).substring(2, 9)}.${fileExt}`;
  const filePath = `posts/${fileName}`;

  // Supabase Storage（blog-images バケット）へアップロード
  const { error: uploadError } = await supabase.storage.from("blog-images").upload(filePath, file, {
    cacheControl: "3600",
    upsert: false,
  });

  if (uploadError) {
    throw new Error(`画像のアップロードに失敗しました: ${uploadError.message}`);
  }

  // 公開 URL を取得して返却
  const { data } = supabase.storage.from("blog-images").getPublicUrl(filePath);

  return data.publicUrl;
}
