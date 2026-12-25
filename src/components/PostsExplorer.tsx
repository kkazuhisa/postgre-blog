"use client";

import { useTransition, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { PostCard, type PostCardItem } from "@/components/PostCard";
import { Pagination } from "@/components/Pagination";

type Props = {
  posts: PostCardItem[];
  categories: string[];
  tags: string[];
  selectedCategory?: string;
  selectedTag?: string;
  currentPage: number;
  totalPages: number;
};

export function PostsExplorer({ posts, categories, tags, selectedCategory, selectedTag, currentPage, totalPages }: Props) {
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const [optimisticCategory, setOptimisticCategory] = useState(selectedCategory);
  const [optimisticTag, setOptimisticTag] = useState(selectedTag);
  const [optimisticPage, setOptimisticPage] = useState(currentPage);

  useEffect(() => {
    setOptimisticCategory(selectedCategory);
    setOptimisticTag(selectedTag);
    setOptimisticPage(currentPage);
  }, [selectedCategory, selectedTag, currentPage]);

  const navigateWithTransition = (nextCategory: string | undefined, nextTag: string | undefined, nextPage: number, scrollToTop = false) => {
    setOptimisticCategory(nextCategory);
    setOptimisticTag(nextTag);
    setOptimisticPage(nextPage);

    const params = new URLSearchParams();
    if (nextCategory) params.set("category", nextCategory);
    if (nextTag) params.set("tag", nextTag);
    if (nextPage > 1) params.set("page", String(nextPage));

    const query = params.toString();
    const href = query ? `/posts?${query}` : "/posts";

    startTransition(() => {
      router.push(href, { scroll: scrollToTop });
    });
  };

  const handleFilterChange = (next: { category?: string | null; tag?: string | null }) => {
    const nextCategory = next.category !== undefined ? next.category || undefined : optimisticCategory;
    const nextTag = next.tag !== undefined ? next.tag || undefined : optimisticTag;
    navigateWithTransition(nextCategory, nextTag, 1, false);
  };

  const handlePageChange = (targetPage: number) => {
    navigateWithTransition(optimisticCategory, optimisticTag, targetPage, true);
  };

  return (
    <>
      {/* カテゴリ・タグ絞り込みエリア */}
      {(categories.length > 0 || tags.length > 0) && (
        <div className="neu-inset mb-10 space-y-4 p-5">
          {categories.length > 0 && (
            <div className="flex items-start gap-2.5">
              <span className="w-16 shrink-0 pt-1.5 text-xs font-bold text-[#54695d]">カテゴリ:</span>
              <div className="flex flex-1 flex-wrap items-center gap-2.5">
                <button type="button" onClick={() => handleFilterChange({ category: null })} className={`px-3.5 py-1 text-xs font-medium ${!optimisticCategory ? "neu-btn-accent" : "neu-btn text-[#2c3a32]"}`}>
                  すべて
                </button>
                {categories.map((c) => {
                  const isSelected = optimisticCategory === c;
                  return (
                    <button key={c} type="button" onClick={() => handleFilterChange({ category: isSelected ? null : c })} className={`px-3.5 py-1 text-xs font-medium ${isSelected ? "neu-btn-accent" : "neu-btn text-[#2c3a32]"}`}>
                      {c}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {tags.length > 0 && (
            <div className="flex items-start gap-2.5">
              <span className="w-16 shrink-0 pt-1.5 text-xs font-bold text-[#54695d]">タグ:</span>
              <div className="flex flex-1 flex-wrap items-center gap-2.5">
                <button type="button" onClick={() => handleFilterChange({ tag: null })} className={`px-3.5 py-1 text-xs font-medium ${!optimisticTag ? "neu-btn-accent" : "neu-btn text-[#3b5245]"}`}>
                  すべて
                </button>
                {tags.map((t) => {
                  const isSelected = optimisticTag === t;
                  return (
                    <button key={t} type="button" onClick={() => handleFilterChange({ tag: isSelected ? null : t })} className={`px-3.5 py-1 text-xs font-medium ${isSelected ? "neu-btn-accent" : "neu-btn text-[#3b5245]"}`}>
                      #{t}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {(optimisticCategory || optimisticTag) && (
            <div className="flex items-center justify-between border-t border-[#c5d1c8]/60 pt-3 text-xs text-[#54695d]">
              <div>
                絞り込み条件：
                {optimisticCategory && <span className="mr-2 font-bold text-[#2c3a32]">[{optimisticCategory}]</span>}
                {optimisticTag && <span className="font-bold text-[#4d7c63]">#{optimisticTag}</span>}
              </div>
              <button type="button" onClick={() => handleFilterChange({ category: null, tag: null })} className="font-medium text-[#3b5245] underline hover:text-[#2c3a32]">
                条件をすべて解除
              </button>
            </div>
          )}
        </div>
      )}

      {/* 記事一覧エリア（絞り込み・ページ移動共通のローディング表示） */}
      <div className="relative min-h-[240px]">
        {isPending && (
          <div aria-live="polite" className="absolute inset-0 z-10 flex items-start justify-center rounded-2xl bg-[#e6eee8]/65 pt-20 backdrop-blur-[1px] transition-opacity">
            <div className="neu-card flex items-center gap-3 px-6 py-3.5">
              <span aria-hidden="true" className="h-5 w-5 animate-spin rounded-full border-3 border-[#4d7c63] border-t-transparent" />
              <span className="text-xs font-bold text-[#2c3a32]">読み込み中...</span>
            </div>
          </div>
        )}

        <div className={`transition-opacity duration-150 ${isPending ? "opacity-45" : "opacity-100"}`}>
          {posts.length === 0 ? (
            <p className="neu-inset p-8 text-center text-[#54695d]">該当する記事がありません。</p>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {posts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}

          <Pagination currentPage={optimisticPage} totalPages={totalPages} category={optimisticCategory} tag={optimisticTag} onPageChange={handlePageChange} />
        </div>
      </div>
    </>
  );
}
