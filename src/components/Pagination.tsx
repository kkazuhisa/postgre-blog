import Link from "next/link";

type Props = {
  currentPage: number;
  totalPages: number;
  category?: string;
  tag?: string;
};

export function Pagination({ currentPage, totalPages, category, tag }: Props) {
  if (totalPages <= 1) {
    return null;
  }

  const createPageHref = (targetPage: number) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (tag) params.set("tag", tag);
    if (targetPage > 1) params.set("page", String(targetPage));

    const query = params.toString();
    return query ? `/posts?${query}` : "/posts";
  };

  return (
    <nav aria-label="ページネーション" className="mt-14 flex items-center justify-center gap-3">
      {currentPage > 1 && (
        <Link href={createPageHref(currentPage - 1)} className="neu-btn px-4 py-2 text-xs font-medium text-[#2c3a32]">
          ← 前へ
        </Link>
      )}

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
        <Link key={num} href={createPageHref(num)} className={`px-4 py-2 text-xs font-medium ${num === currentPage ? "neu-btn-accent" : "neu-btn text-[#2c3a32]"}`}>
          {num}
        </Link>
      ))}

      {currentPage < totalPages && (
        <Link href={createPageHref(currentPage + 1)} className="neu-btn px-4 py-2 text-xs font-medium text-[#2c3a32]">
          次へ →
        </Link>
      )}
    </nav>
  );
}
