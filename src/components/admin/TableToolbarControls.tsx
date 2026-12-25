"use client";

import type { Editor } from "@tiptap/react";

type Props = {
  editor: Editor;
  btnClass: (active: boolean) => string;
};

export function TableToolbarControls({ editor, btnClass }: Props) {
  return (
    <>
      <button type="button" onClick={() => editor.chain().focus().insertTable({ rows: 3, cols: 3, withHeaderRow: true }).run()} className={btnClass(false)}>
        表挿入
      </button>

      {editor.isActive("table") && (
        <>
          <button type="button" onClick={() => editor.chain().focus().addRowAfter().run()} className={btnClass(false)}>
            +行
          </button>
          <button type="button" onClick={() => editor.chain().focus().deleteRow().run()} className={btnClass(false)}>
            -行
          </button>
          <button type="button" onClick={() => editor.chain().focus().addColumnAfter().run()} className={btnClass(false)}>
            +列
          </button>
          <button type="button" onClick={() => editor.chain().focus().deleteColumn().run()} className={btnClass(false)}>
            -列
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleHeaderRow().run()} className={btnClass(false)}>
            TH行切替
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleHeaderColumn().run()} className={btnClass(false)}>
            TH列切替
          </button>
          <button type="button" onClick={() => editor.chain().focus().toggleHeaderCell().run()} className={btnClass(false)}>
            THセル切替
          </button>
          <button type="button" onClick={() => editor.chain().focus().deleteTable().run()} className="cursor-pointer rounded border border-red-300 bg-red-50 px-2.5 py-1 text-xs font-medium text-red-600 shadow-2xs transition hover:bg-red-100 active:translate-y-px">
            表削除
          </button>
        </>
      )}
    </>
  );
}
