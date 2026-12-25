"use client";

import { useFormStatus } from "react-dom";

type Props = {
  postTitle: string;
};

function DeleteButtonInner({ postTitle }: Props) {
  const { pending } = useFormStatus();

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    const ok = window.confirm(`「${postTitle}」を本当に削除しますか？\nこの操作は取り消せません。`);
    if (!ok) {
      e.preventDefault();
    }
  };

  return (
    <button type="submit" disabled={pending} onClick={handleClick} className="cursor-pointer rounded border border-red-200 bg-red-50 px-3 py-1 text-xs font-medium text-red-600 transition hover:bg-red-100 disabled:cursor-not-allowed disabled:opacity-50">
      {pending ? "削除中..." : "削除"}
    </button>
  );
}

export function DeletePostButton({ action, postTitle }: { action: () => Promise<void>; postTitle: string }) {
  return (
    <form action={action}>
      <DeleteButtonInner postTitle={postTitle} />
    </form>
  );
}
