import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/prisma/db";
import { Breadcrumb } from "@/components/Breadcrumb";
import { NewBadge } from "@/components/NewBadge";

type Props = {
  searchParams: Promise<{ category?: string; tag?: string; page?: string }>;
};

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { category, tag, page } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);

  const filters = [...(category ? [`カテゴリ: ${category}`] : []), ...(tag ? [`#${tag}`] : [])];

  const baseTitle = filters.length > 0 ? `${filters.join(" / ")} の記事一覧` : "ブログ記事一覧";
  const title = currentPage > 1 ? `${baseTitle}（${currentPage}ページ目）` : baseTitle;

  return {
    title,
    description: `${baseTitle}ページです。`,
  };
}

const PER_PAGE = 12;

export default async function PostsPage({ searchParams }: Props) {
  const { category, tag, page } = await searchParams;
  const currentPage = Math.max(1, Number(page) || 1);
  const skip = (currentPage - 1) * PER_PAGE;

  const where = {
    published: true,
    ...(category ? { category } : {}),
    ...(tag ? { tags: { has: tag } } : {}),
  };

  const [posts, totalCount, allMeta] = await Promise.all([
    db.post.findMany({
      where,
      orderBy: { createdAt: "desc" },
      skip,
      take: PER_PAGE,
      select: {
        id: true,
        slug: true,
        title: true,
        excerpt: true,
        coverImage: true,
        category: true,
        tags: true,
        createdAt: true,
      },
    }),
    db.post.count({ where }),
    db.post.findMany({
      where: { published: true },
      select: { category: true, tags: true },
    }),
  ]);

  const totalPages = Math.ceil(totalCount / PER_PAGE);
  const categories = Array.from(new Set(allMeta.map((p) => p.category).filter((c): c is string => Boolean(c))));
  const tags = Array.from(new Set(allMeta.flatMap((p) => p.tags)));

  const createPageHref = (targetPage: number) => {
    const params = new URLSearchParams();
    if (category) params.set("category", category);
    if (tag) params.set("tag", tag);
    if (targetPage > 1) params.set("page", String(targetPage));
    const query = params.toString();
    return query ? `/posts?${query}` : "/posts";
  };

  const createFilterHref = (next: { category?: string | null; tag?: string | null }) => {
    const params = new URLSearchParams();
    const nextCategory = next.category !== undefined ? next.category : category;
    const nextTag = next.tag !== undefined ? next.tag : tag;
    if (nextCategory) params.set("category", nextCategory);
    if (nextTag) params.set("tag", nextTag);
    const query = params.toString();
    return query ? `/posts?${query}` : "/posts";
  };
  return (
    <main className="mx-auto max-w-6xl px-4 pt-5 pb-12">
      <Breadcrumb items={[category || tag ? { label: "ブログ記事一覧", href: "/posts" } : { label: "ブログ記事一覧" }, ...(category ? [{ label: `カテゴリ: ${category}` }] : []), ...(tag ? [{ label: `タグ: #${tag}` }] : [])]} />

      <div className="mb-8 flex items-baseline justify-between">
        <h1 className="text-3xl font-bold tracking-wide text-[#2c3a32]">ブログ記事一覧</h1>
        <span className="text-sm text-[#54695d]">全 {totalCount} 件</span>
      </div>

      {/* カテゴリ・タグ絞り込みエリア（ニューモフィズム凹みデザイン・AND検索） */}
      <div className="neu-inset mb-10 space-y-4 p-5">
        {categories.length > 0 && (
          <div className="flex items-start gap-2.5">
            <span className="w-16 shrink-0 pt-1.5 text-xs font-bold text-[#54695d]">カテゴリ</span>
            <div className="flex flex-1 flex-wrap items-center gap-2.5">
              <Link href={createFilterHref({ category: null })} className={`px-3.5 py-1 text-xs font-medium ${!category ? "neu-btn-accent" : "neu-btn text-[#2c3a32]"}`}>
                すべて
              </Link>
              {categories.map((c) => {
                const isSelected = category === c;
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
            <span className="w-16 shrink-0 pt-1.5 text-xs font-bold text-[#54695d]">タグ</span>
            <div className="flex flex-1 flex-wrap items-center gap-2.5">
              <Link href={createFilterHref({ tag: null })} className={`px-3.5 py-1 text-xs font-medium ${!tag ? "neu-btn-accent" : "neu-btn text-[#3b5245]"}`}>
                すべて
              </Link>
              {tags.map((t) => {
                const isSelected = tag === t;
                return (
                  <Link key={t} href={createFilterHref({ tag: isSelected ? null : t })} className={`px-3.5 py-1 text-xs font-medium ${isSelected ? "neu-btn-accent" : "neu-btn text-[#3b5245]"}`}>
                    #{t}
                  </Link>
                );
              })}
            </div>
          </div>
        )}

        {(category || tag) && (
          <div className="flex items-center justify-between border-t border-[#c5d1c8]/60 pt-3 text-xs text-[#54695d]">
            <div>
              絞り込み条件：
              {category && <span className="mr-2 font-bold text-[#2c3a32]">[{category}]</span>}
              {tag && <span className="font-bold text-[#4d7c63]">#{tag}</span>}
            </div>
            <Link href="/posts" className="font-medium text-[#3b5245] underline hover:text-[#2c3a32]">
              条件をすべて解除
            </Link>
          </div>
        )}
      </div>
      {/* 記事一覧（4列表示・ニューモフィズムカード） */}
      {posts.length === 0 ? (
        <p className="neu-inset p-8 text-center text-[#54695d]">該当する記事がありません。</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <article key={post.id} className="neu-card overflow-hidden transition-transform duration-200 hover:-translate-y-1">
              <Link href={`/posts/${post.slug}`} className="block">
                <div className="relative">
                  {post.coverImage ? <img src={post.coverImage} alt={post.title} className="aspect-video w-full object-cover" /> : <div className="flex aspect-video w-full items-center justify-center bg-[#dce6df] font-nunito text-xs font-extrabold tracking-widest text-[#7a8f82]">NO IMG</div>}
                  <NewBadge createdAt={post.createdAt} className="absolute top-2.5 right-2.5" />
                </div>
                <div className="p-4">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <time className="font-nunito text-xs font-semibold text-[#697d71]">{new Date(post.createdAt).toLocaleDateString("ja-JP")}</time>
                    {post.category && <span className="neu-inset px-2 py-0.5 text-[11px] font-medium text-[#3b5245]">{post.category}</span>}
                  </div>
                  <h2 className="mt-2 line-clamp-2 text-base font-bold text-[#2c3a32]">{post.title}</h2>
                  {post.excerpt && <p className="mt-1.5 line-clamp-2 text-xs text-[#54695d]">{post.excerpt}</p>}
                  {post.tags.length > 0 && (
                    <div className="mt-2.5 flex flex-wrap gap-1.5">
                      {post.tags.map((t) => (
                        <span key={t} className="text-[11px] font-medium text-[#4d7c63]">
                          #{t}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </Link>
            </article>
          ))}
        </div>
      )}

      {/* ページャー（2ページ以上ある場合のみ表示） */}
      {totalPages > 1 && (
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
      )}
    </main>
  );
}
