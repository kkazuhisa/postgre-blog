'use client'

import type { Editor } from '@tiptap/react'
import { TableToolbarControls } from '@/components/admin/TableToolbarControls'

type Props = {
  editor: Editor
  isUploading: boolean
  onClickImage: () => void
}

const getBtnClass = (active: boolean) =>
  `cursor-pointer rounded border px-2.5 py-1 text-xs font-medium shadow-2xs transition active:translate-y-px ${
    active
      ? 'border-gray-900 bg-gray-900 text-white'
      : 'border-gray-300 bg-white text-gray-700 hover:bg-gray-100'
  }`

const Separator = () => <span className="mx-0.5 h-5 w-px bg-gray-300" />

export function EditorToolbar({ editor, isUploading, onClickImage }: Props) {
  const setLink = () => {
    const previousUrl = editor.getAttributes('link').href
    const url = window.prompt('URLを入力してください', previousUrl)
    if (url === null) return
    if (url === '') {
      editor.chain().focus().extendMarkRange('link').unsetLink().run()
      return
    }
    editor.chain().focus().extendMarkRange('link').setLink({ href: url }).run()
  }

  const addYoutubeVideo = () => {
    const url = window.prompt('YouTube動画のURLを入力してください')
    if (!url) return
    editor.commands.setYoutubeVideo({ src: url, width: 640, height: 360 })
  }

  return (
    <div className="flex flex-wrap items-center gap-1.5">
      {/* 見出し H2 / H3 / H4 */}
      {([2, 3, 4] as const).map((level) => (
        <button
          key={level}
          type="button"
          onClick={() => editor.chain().focus().toggleHeading({ level }).run()}
          className={getBtnClass(editor.isActive('heading', { level }))}
        >
          H{level}
        </button>
      ))}

      <Separator />

      {/* 太字・下線・打ち消し線・文字サイズ */}
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBold().run()}
        className={getBtnClass(editor.isActive('bold'))}
      >
        B
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        className={getBtnClass(editor.isActive('underline'))}
      >
        U
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleStrike().run()}
        className={getBtnClass(editor.isActive('strike'))}
      >
        S
      </button>
      <select
        aria-label="文字サイズ"
        value={editor.getAttributes('textStyle').fontSize || ''}
        onChange={(e) => {
          const size = e.target.value
          if (size) {
            editor.chain().focus().setFontSize(size).run()
          } else {
            editor.chain().focus().unsetFontSize().run()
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

      <Separator />

      {/* 文字色・背景色 */}
      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 shadow-2xs hover:bg-gray-100">
        <span>文字色</span>
        <input
          type="color"
          value={editor.getAttributes('textStyle').color || '#000000'}
          onChange={(e) => editor.chain().focus().setColor(e.target.value).run()}
          className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
        />
      </label>
      <label className="inline-flex cursor-pointer items-center gap-1.5 rounded border border-gray-300 bg-white px-2.5 py-1 text-xs font-medium text-gray-700 shadow-2xs hover:bg-gray-100">
        <span>背景色</span>
        <input
          type="color"
          value={editor.getAttributes('highlight').color || '#fef08a'}
          onChange={(e) =>
            editor.chain().focus().toggleHighlight({ color: e.target.value }).run()
          }
          className="h-3.5 w-3.5 cursor-pointer border-0 bg-transparent p-0"
        />
      </label>

      <Separator />

      {/* 文字配置 */}
      <button
        type="button"
        onClick={() => editor.chain().focus().setTextAlign('left').run()}
        className={getBtnClass(editor.isActive({ textAlign: 'left' }))}
      >
        左寄せ
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().setTextAlign('center').run()}
        className={getBtnClass(editor.isActive({ textAlign: 'center' }))}
      >
        中央
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().setTextAlign('right').run()}
        className={getBtnClass(editor.isActive({ textAlign: 'right' }))}
      >
        右寄せ
      </button>

      <Separator />

      {/* リンク・リスト */}
      <button type="button" onClick={setLink} className={getBtnClass(editor.isActive('link'))}>
        Link
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleBulletList().run()}
        className={getBtnClass(editor.isActive('bulletList'))}
      >
        UL
      </button>
      <button
        type="button"
        onClick={() => editor.chain().focus().toggleOrderedList().run()}
        className={getBtnClass(editor.isActive('orderedList'))}
      >
        OL
      </button>

      <Separator />

      {/* テーブル操作 */}
      <TableToolbarControls editor={editor} btnClass={getBtnClass} />

      <Separator />

      {/* 画像・YouTube挿入 */}
      <button
        type="button"
        disabled={isUploading}
        onClick={onClickImage}
        className={getBtnClass(false)}
      >
        {isUploading ? '送信中...' : '画像'}
      </button>
      <button type="button" onClick={addYoutubeVideo} className={getBtnClass(false)}>
        YouTube
      </button>
    </div>
  )
}
