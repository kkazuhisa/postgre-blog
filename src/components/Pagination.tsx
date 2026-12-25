import Link from "next/link";

type Props = {
  currentPage: number;
  totalPages: number;
  category?: string;
  tag?: string;
  onPageChange?: (targetPage: number) => void;
};

export function Pagination({ currentPage, totalPages, category, tag, onPageChange }: Props) {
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

  const renderItem = (targetPage: number, label: React.ReactNode, isActive = false) => {
    const className = `px-4 py-2 text-xs font-medium ${isActive ? "neu-btn-accent" : "neu-btn text-[#2c3a32]"}`;

    if (onPageChange) {
      return (
        <button key={`${label}-${targetPage}`} type="button" onClick={() => onPageChange(targetPage)} className={className}>
          {label}
        </button>
      );
    }

    return (
      <Link key={`${label}-${targetPage}`} href={createPageHref(targetPage)} className={className}>
        {label}
      </Link>
    );
  };

  return (
    <nav aria-label="ページネーション" className="mt-14 flex items-center justify-center gap-3">
      {currentPage > 1 && renderItem(currentPage - 1, "← 前へ")}

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => renderItem(num, num, num === currentPage))}

      {currentPage < totalPages && renderItem(currentPage + 1, "次へ →")}
    </nav>
  );
}
