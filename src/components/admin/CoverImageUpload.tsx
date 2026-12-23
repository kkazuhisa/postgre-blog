"use client";

import { useState } from "react";
import { uploadBlogImage } from "@/utils/supabase/uploadImage";

type Props = {
  initialUrl?: string;
  name?: string;
};

export function CoverImageUpload({ initialUrl = "", name = "coverImage" }: Props) {
  const [imageUrl, setImageUrl] = useState(initialUrl);
  const [isUploading, setIsUploading] = useState(false);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    try {
      setIsUploading(true);
      const url = await uploadBlogImage(file);
      setImageUrl(url);
    } catch (err) {
      alert(err instanceof Error ? err.message : "アップロードに失敗しました");
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="space-y-3">
      <input type="hidden" name={name} value={imageUrl} />

      <div className="flex items-center gap-3">
        <input type="file" accept="image/*" disabled={isUploading} onChange={handleFileChange} className="text-sm text-gray-600 file:mr-3 file:rounded file:border-0 file:bg-gray-100 file:px-3 file:py-1.5 file:text-sm file:font-medium hover:file:bg-gray-200" />
        {isUploading && <span className="text-xs text-gray-500">アップロード中...</span>}
      </div>

      {imageUrl && (
        <div className="relative inline-block">
          <img src={imageUrl} alt="アイキャッチプレビュー" className="h-40 w-auto rounded border object-cover" />
          <button type="button" onClick={() => setImageUrl("")} className="mt-1 block text-xs text-red-600 hover:underline">
            画像を削除
          </button>
        </div>
      )}
    </div>
  );
}
