const THREE_DAYS_MS = 3 * 24 * 60 * 60 * 1000;

export function isNewPost(createdAt: Date | string): boolean {
  const createdTime = new Date(createdAt).getTime();
  return Date.now() - createdTime <= THREE_DAYS_MS;
}

export function NewBadge({ createdAt, className = "" }: { createdAt: Date | string; className?: string }) {
  if (!isNewPost(createdAt)) return null;

  return <span className={`inline-flex items-center rounded-full bg-amber-600 px-2.5 py-0.5 font-nunito text-[10px] font-extrabold tracking-wider text-white shadow-md ring-1 ring-white/40 ${className}`}>NEW</span>;
}
