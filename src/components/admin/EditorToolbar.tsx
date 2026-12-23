"use client";

import type { Editor } from "@tiptap/react";

type Props = {
  editor: Editor;
  isUploading: boolean;
  onClickImage: () => void;
};

export function EditorToolbar({ editor, isUploading, onClickImage }: Props) {
  const btn = (active: boolean) => `cursor-pointer rounded border px-2.5 py-1 text-xs font-medium shadow-2xs transition active:translate-y-px ${active ? "border-gray-900 bg-gray-900 text-white" : "border-gray-300 bg-white text-gray-700 hover:bg-gray-100"}`;

  const setLink = () => {
    const prevUrl = editor.getAttributes("link").href ?? "";
    const url = window.prompt("リンク先のURLを入力してください", prevUrl);
    if (url === null) return;
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();
      return;
    }
    editor.chain().focus().extendMarkRange("link").setLink({ href: url }).run();
  };

  const addYoutubeVideo = () => {
    const url = window.prompt("YouTube動画のURLを入力してください");
    if (!url) return;

    editor.commands.setYoutubeVideo({
      src: url,
      width: 640,
      height: 360,
    });
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {/* 見出し H2 / H3 / H4 */}
      {([2, 3, 4] as const).map((level) => (
        <button key={level} type="button" onClick={() => editor.chain().focus().toggleHeading({ level }).run()} className={btn(editor.isActive("heading", { level }))}>
          H{level}
        </button>
      ))}

      <span className="mx-0.5 h-5 w-px bg-gray-300" />

      {/* 太字・下線・打ち消し線 */}
      <button type="button" onClick={() => editor.chain().focus().toggleBold().run()} className={btn(editor.isActive("bold"))}>
        B
      </button>
      <button type="button" onClick={() => editor.chain().focus().toggleUnderline().run()} className={btn(editor.isActive("underline"))}>
        U
      </button>
      <button type="button" onClick={() => editor.chain().focus().toggleStrike().run()} className={btn(editor.isActive("strike"))}>
        S
      </button>

      {/* 文字サイズ */}
      <select
        aria-label="文字サイズ"
        value={editor.getAttributes("textStyle").fontSize || ""}
        onChange={(e) => {
          const size = e.target.value;
          if (size) {
            editor.chain().focus().setFontSize(size).run();
          } else {
            editor.chain().focus().unsetFontSize().run();
          }
        }}
        className="cursor-pointer rounded border border-gray-300 bg-white px-2 py-1 text-xs font-medium text-gray-700 shadow-2xs hover:bg-gray-100"
      >
        <option value="">標準</option>
        <option value="12px">12px</option>
        <option value="14px">14px</option>
        <option value="18px">18px</option>
        <option value="24px">24px</option>
      </select>

      <span className="mx-0.5 h-5 w-px bg-gray-300" />

      {/* 文字色・背景色（ボタン風に統一） */}
      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 shadow-2xs hover:bg-gray-100">
        <span>文字色</span>
        <input type="color" value={editor.getAttributes("textStyle").color || "#000000"} onChange={(e) => editor.chain().focus().setColor(e.target.value).run()} className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0" />
      </label>
      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 shadow-2xs hover:bg-gray-100">
        <span>背景色</span>
        <input type="color" value={editor.getAttributes("highlight").color || "#fef08a"} onChange={(e) => editor.chain().focus().toggleHighlight({ color: e.target.value }).run()} className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0" />
      </label>

      <span className="mx-0.5 h-5 w-px bg-gray-300" />

      {/* 文字配置（左・中央・右寄せ） */}
      <button type="button" onClick={() => editor.chain().focus().setTextAlign("left").run()} className={btn(editor.isActive({ textAlign: "left" }))}>
        左寄せ
      </button>
      <button type="button" onClick={() => editor.chain().focus().setTextAlign("center").run()} className={btn(editor.isActive({ textAlign: "center" }))}>
        中央
      </button>
      <button type="button" onClick={() => editor.chain().focus().setTextAlign("right").run()} className={btn(editor.isActive({ textAlign: "right" }))}>
        右寄せ
      </button>

      <span className="mx-0.5 h-5 w-px bg-gray-300" />

      {/* リンク・リスト（UL / OL） */}
      <button type="button" onClick={setLink} className={btn(editor.isActive("link"))}>
        Link
      </button>
      <button type="button" onClick={() => editor.chain().focus().toggleBulletList().run()} className={btn(editor.isActive("bulletList"))}>
        UL
      </button>
      <button type="button" onClick={() => editor.chain().focus().toggleOrderedList().run()} className={btn(editor.isActive("orderedList"))}>
        OL
      </button>

      <span className="mx-0.5 h-5 w-px bg-gray-300" />

      {/* テーブル操作 */}
      <button type="button" onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} className={btn(false)}>
        表挿入
      </button>
      {editor.isActive("table") && (
        <>
          <button type="button" onClick={() => editor.chain().focus().addRowAfter().run()} className={btn(false)}>
            +行
          </button>
          <button type="button" onClick={() => editor.chain().focus().deleteRow().run()} className={btn(false)}>
            -行
          </button>
          <button type="button" onClick={() => editor.chain().focus().addColumnAfter().run()} className={btn(false)}>
            +列
          </button>
          <button type="button" onClick={() => editor.chain().focus().deleteColumn().run()} className={btn(false)}>
            -列
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleHeaderRow().run()} className={btn(false)}>
            TH行切替
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleHeaderColumn().run()} className={btn(false)}>
            TH列切替
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleHeaderCell().run()} className={btn(false)}>
            THセル切替
          </button>
          <button type="button" onClick={() => editor.chain().focus().deleteTable().run()} className="cursor-pointer rounded border border-red-300 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600 shadow-2xs transition hover:bg-red-100 active:translate-y-px">
            表削除
          </button>
        </>
      )}

      <span className="mx-0.5 h-5 w-px bg-gray-300" />

      {/* 画像・YouTube挿入 */}
      <button type="button" disabled={isUploading} onClick={onClickImage} className={btn(false)}>
        {isUploading ? "送信中..." : "画像"}
      </button>
      <button type="button" onClick={addYoutubeVideo} className={btn(false)}>
        YouTube
      </button>
    </div>
  );
}
