"use client";

import { useState, useRef } from "react";
import { useEditor, EditorContent } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import { TextStyle, FontSize } from "@tiptap/extension-text-style";
import Color from "@tiptap/extension-color";
import Highlight from "@tiptap/extension-highlight";
import Link from "@tiptap/extension-link";
import Underline from "@tiptap/extension-underline";
import { Table, TableRow, TableHeader, TableCell } from "@tiptap/extension-table";
import { uploadBlogImage } from "@/utils/supabase/uploadImage";
import TextAlign from "@tiptap/extension-text-align";
import Youtube from "@tiptap/extension-youtube";
import { EditorToolbar } from "./EditorToolbar";

type Props = {
  initialContent?: string;
  name?: string;
};

export function TiptapEditor({ initialContent = "", name = "content" }: Props) {
  const [isHtmlMode, setIsHtmlMode] = useState(false);
  const [html, setHtml] = useState(initialContent);
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      TextStyle,
      Color,
      FontSize,
      Highlight.configure({ multicolor: true }),
      Underline,
      Link.configure({ openOnClick: false }),
      TextAlign.configure({
        types: ["heading", "paragraph", "tableCell", "tableHeader"],
      }),
      Table.configure({ resizable: true }),
      TableRow,
      TableHeader,
      TableCell,
      Youtube.configure({
        controls: true,
        nocookie: true,
      }),
    ],
    content: initialContent,
    immediatelyRender: false,
    onUpdate: ({ editor }) => {
      setHtml(editor.getHTML());
    },
  });

  const toggleMode = () => {
    if (isHtmlMode && editor) {
      editor.commands.setContent(html);
    }
    setIsHtmlMode((prev) => !prev);
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editor) return;

    try {
      setIsUploading(true);
      const url = await uploadBlogImage(file);
      editor.chain().focus().setImage({ src: url }).run();
    } catch (err) {
      alert(err instanceof Error ? err.message : "アップロードに失敗しました");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  return (
    <div className="rounded border bg-white">
      <div className="sticky top-0 z-10 flex items-start justify-between gap-3 rounded-t border-b bg-gray-50/95 px-3 py-2 shadow-xs backdrop-blur-xs">
        <div className={`flex-1 ${isHtmlMode ? "invisible pointer-events-none" : ""}`}>{editor && <EditorToolbar editor={editor} isUploading={isUploading} onClickImage={() => fileInputRef.current?.click()} />}</div>

        <button
          type="button"
          onClick={toggleMode}
          className={`inline-flex w-32 shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded border py-1 text-xs font-bold shadow-2xs transition active:translate-y-px ${
            isHtmlMode ? "border-emerald-700 bg-emerald-700 text-white hover:bg-emerald-800" : "border-slate-700 bg-slate-800 text-white hover:bg-slate-700"
          }`}
        >
          {isHtmlMode ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 opacity-90">
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-3.5 w-3.5 opacity-90">
              <polyline points="16 18 22 12 16 6" />
              <polyline points="8 6 2 12 8 18" />
            </svg>
          )}
          <span>{isHtmlMode ? "ビジュアル表示" : "HTML編集"}</span>
        </button>
      </div>

      <input ref={fileInputRef} type="file" accept="image/*" onChange={handleImageUpload} className="hidden" />
      <input type="hidden" name={name} value={html} />

      {isHtmlMode ? (
        <textarea value={html} onChange={(e) => setHtml(e.target.value)} rows={14} className="w-full p-3 font-mono text-sm focus:outline-none" />
      ) : (
        <EditorContent editor={editor} className="prose max-w-none p-4 [&_.ProseMirror]:min-h-[300px] [&_.ProseMirror]:focus:outline-none [&_img]:my-4 [&_img]:max-w-full [&_img]:rounded" />
      )}
    </div>
  );
}
