"use client";

import { useState, useRef } from "react";
import { createClient } from "@/utils/supabase/client";

type Props = {
  defaultValue?: string | null;
};

export function CoverImageField({ defaultValue }: Props) {
  const [imageUrl, setImageUrl] = useState(defaultValue ?? "");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "png";
      const fileName = `covers/${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${ext}`;

      const { error: uploadError } = await supabase.storage.from("blog-images").upload(fileName, file, { upsert: false });

      if (uploadError) {
        alert(`アップロードに失敗しました: ${uploadError.message}`);
        return;
      }

      const { data } = supabase.storage.from("blog-images").getPublicUrl(fileName);

      setImageUrl(data.publicUrl);
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <div className="space-y-2">
      <label htmlFor="coverImage" className="block text-sm font-medium text-gray-700">
        アイキャッチ画像（アップロードまたはURL入力・任意）
      </label>

      <div className="flex flex-wrap items-center gap-2">
        <input id="coverImage" name="coverImage" type="url" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://... または右のボタンからアップロード" className="min-w-[240px] flex-1 rounded border bg-white px-3 py-2 text-sm" />

        <input ref={fileInputRef} type="file" accept="image/*" onChange={handleFileChange} className="hidden" />

        <button type="button" disabled={isUploading} onClick={() => fileInputRef.current?.click()} className="cursor-pointer rounded border border-gray-300 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-2xs transition hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50">
          {isUploading ? "アップロード中..." : "画像をアップロード"}
        </button>

        {imageUrl && (
          <button type="button" onClick={() => setImageUrl("")} className="cursor-pointer rounded border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-600 hover:bg-red-100">
            クリア
          </button>
        )}
      </div>

      {imageUrl && (
        <div className="mt-2 overflow-hidden rounded-lg border bg-gray-50 p-2">
          <img src={imageUrl} alt="アイキャッチプレビュー" className="aspect-video max-h-48 rounded object-cover" />
        </div>
      )}
    </div>
  );
}
