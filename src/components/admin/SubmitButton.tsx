"use client";

import { useFormStatus } from "react-dom";

type Props = {
  idleText: string;
  pendingText: string;
};

export function SubmitButton({ idleText, pendingText }: Props) {
  const { pending } = useFormStatus();

  return (
    <button type="submit" disabled={pending} className="inline-flex cursor-pointer items-center gap-2 rounded bg-black px-5 py-2.5 text-sm font-medium text-white transition hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60">
      {pending && <span aria-hidden="true" className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />}
      <span>{pending ? pendingText : idleText}</span>
    </button>
  );
}
