import Link from "next/link";

type Props = {
  categories: string[];
  tags: string[];
  selectedCategory?: string;
  selectedTag?: string;
};

export function PostFilter({ categories, tags, selectedCategory, selectedTag }: Props) {
  if (categories.length === 0 && tags.length === 0) {
    return null;
  }

  const createFilterHref = (next: { category?: string | null; tag?: string | null }) => {
    const params = new URLSearchParams();
    const nextCategory = next.category !== undefined ? next.category : selectedCategory;
    const nextTag = next.tag !== undefined ? next.tag : selectedTag;

    if (nextCategory) params.set("category", nextCategory);
    if (nextTag) params.set("tag", nextTag);

    const query = params.toString();
    return query ? `/posts?${query}` : "/posts";
  };

  return (
    <div className="neu-inset mb-10 space-y-4 p-5">
      {categories.length > 0 && (
        <div className="flex items-start gap-2.5">
          <span className="w-16 shrink-0 pt-1.5 text-xs font-bold text-[#54695d]">カテゴリ:</span>
          <div className="flex flex-1 flex-wrap items-center gap-2.5">
            <Link href={createFilterHref({ category: null })} className={`px-3.5 py-1 text-xs font-medium ${!selectedCategory ? "neu-btn-accent" : "neu-btn text-[#2c3a32]"}`}>
              すべて
            </Link>
            {categories.map((c) => {
              const isSelected = selectedCategory === c;
              return (
                <Link key={c} href={createFilterHref({ category: isSelected ? null : c })} className={`px-3.5 py-1 text-xs font-medium ${isSelected ? "neu-btn-accent" : "neu-btn text-[#2c3a32]"}`}>
                  {c}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {tags.length > 0 && (
        <div className="flex items-start gap-2.5">
          <span className="w-16 shrink-0 pt-1.5 text-xs font-bold text-[#54695d]">タグ:</span>
          <div className="flex flex-1 flex-wrap items-center gap-2.5">
            <Link href={createFilterHref({ tag: null })} className={`px-3.5 py-1 text-xs font-medium ${!selectedTag ? "neu-btn-accent" : "neu-btn text-[#3b5245]"}`}>
              すべて
            </Link>
            {tags.map((t) => {
              const isSelected = selectedTag === t;
              return (
                <Link key={t} href={createFilterHref({ tag: isSelected ? null : t })} className={`px-3.5 py-1 text-xs font-medium ${isSelected ? "neu-btn-accent" : "neu-btn text-[#3b5245]"}`}>
                  #{t}
                </Link>
              );
            })}
          </div>
        </div>
      )}

      {(selectedCategory || selectedTag) && (
        <div className="flex items-center justify-between border-t border-[#c5d1c8]/60 pt-3 text-xs text-[#54695d]">
          <div>
            絞り込み条件：
            {selectedCategory && <span className="mr-2 font-bold text-[#2c3a32]">[{selectedCategory}]</span>}
            {selectedTag && <span className="font-bold text-[#4d7c63]">#{selectedTag}</span>}
          </div>
          <Link href="/posts" className="font-medium text-[#3b5245] underline hover:text-[#2c3a32]">
            条件をすべて解除
          </Link>
        </div>
      )}
    </div>
  );
}
