import type { Metadata } from "next";
import { db } from "@/prisma/db";
import { Breadcrumb } from "@/components/Breadcrumb";
import { PostCard } from "@/components/PostCard";
import { PostFilter } from "@/components/PostFilter";
import { Pagination } from "@/components/Pagination";

type Props = {
  searchParams: Promise<{ category?: string; tag?: string; page?: string }>;
};

const PER_PAGE = 12;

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

  return (
    <main className="mx-auto max-w-6xl px-4 pt-5 pb-12">
      <Breadcrumb items={[category || tag ? { label: "ブログ記事一覧", href: "/posts" } : { label: "ブログ記事一覧" }, ...(category ? [{ label: `カテゴリ: ${category}` }] : []), ...(tag ? [{ label: `タグ: #${tag}` }] : [])]} />

      <div className="mb-8 flex items-baseline justify-between">
        <h1 className="text-3xl font-bold tracking-wide text-[#2c3a32]">ブログ記事一覧</h1>
        <span className="text-sm text-[#54695d]">全 {totalCount} 件</span>
      </div>

      <PostFilter categories={categories} tags={tags} selectedCategory={category} selectedTag={tag} />

      {posts.length === 0 ? (
        <p className="neu-inset p-8 text-center text-[#54695d]">該当する記事がありません。</p>
      ) : (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <PostCard key={post.id} post={post} />
          ))}
        </div>
      )}

      <Pagination currentPage={currentPage} totalPages={totalPages} category={category} tag={tag} />
    </main>
  );
}
