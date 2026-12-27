"use client";

import { useState } from "react";
import { createClient } from "@/utils/supabase/client";

type Options = {
  folder: "covers" | "posts";
  maxSizeMB?: number;
};

export function useImageUpload({ folder, maxSizeMB = 5 }: Options) {
  const [isUploading, setIsUploading] = useState(false);

  const uploadImage = async (file: File): Promise<string | null> => {
    if (!file.type.startsWith("image/")) {
      alert("画像ファイル（JPEG / PNG / WebP / GIF など）を選択してください。");
      return null;
    }

    const maxBytes = maxSizeMB * 1024 * 1024;
    if (file.size > maxBytes) {
      alert(`ファイルサイズが大きすぎます（上限: ${maxSizeMB}MB まで）。`);
      return null;
    }

    setIsUploading(true);
    try {
      const supabase = createClient();
      const ext = file.name.split(".").pop() || "png";
      const fileName = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 9)}.${ext}`;

      const { error: uploadError } = await supabase.storage.from("blog-images").upload(fileName, file, { upsert: false });

      if (uploadError) {
        alert(`アップロードに失敗しました: ${uploadError.message}`);
        return null;
      }

      const { data } = supabase.storage.from("blog-images").getPublicUrl(fileName);

      return data.publicUrl;
    } finally {
      setIsUploading(false);
    }
  };

  return { uploadImage, isUploading };
}
