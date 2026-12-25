import { cache } from "react";
import { unstable_cache } from "next/cache";
import { db } from "@/prisma/db";

const POST_CARD_SELECT = {
  id: true,
  slug: true,
  title: true,
  excerpt: true,
  coverImage: true,
  category: true,
  tags: true,
  createdAt: true,
} as const;

// 1. トップページ用：最新4件
export const getCachedLatestPosts = unstable_cache(
  async () => {
    return db.post.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
      take: 4,
      select: POST_CARD_SELECT,
    });
  },
  ["latest-posts"],
  { tags: ["posts"], revalidate: 3600 },
);

// 2. 一覧ページ用：全カテゴリ・全タグのメタ情報
export const getCachedPostsMeta = unstable_cache(
  async () => {
    const allMeta = await db.post.findMany({
      where: { published: true },
      select: { category: true, tags: true },
    });
    const categories = Array.from(new Set(allMeta.map((p) => p.category).filter((c): c is string => Boolean(c))));
    const tags = Array.from(new Set(allMeta.flatMap((p) => p.tags)));
    return { categories, tags };
  },
  ["posts-meta"],
  { tags: ["posts"], revalidate: 3600 },
);

// 3. 一覧ページ用：絞り込み＆ページネーション済み記事一覧
export const getCachedFilteredPosts = unstable_cache(
  async (category: string | undefined, tag: string | undefined, page: number, perPage: number) => {
    const skip = (page - 1) * perPage;
    const where = {
      published: true,
      ...(category ? { category } : {}),
      ...(tag ? { tags: { has: tag } } : {}),
    };

    const [posts, totalCount] = await Promise.all([
      db.post.findMany({
        where,
        orderBy: { createdAt: "desc" },
        skip,
        take: perPage,
        select: POST_CARD_SELECT,
      }),
      db.post.count({ where }),
    ]);

    return { posts, totalCount };
  },
  ["filtered-posts"],
  { tags: ["posts"], revalidate: 3600 },
);

// 4. 詳細ページ用：記事本体（React cache + unstable_cache で metadata と本体の二重クエリを完全排除）
const fetchPostBySlugCached = unstable_cache(
  async (slug: string) => {
    return db.post.findUnique({
      where: { slug },
    });
  },
  ["post-by-slug"],
  { tags: ["posts"], revalidate: 3600 },
);

export const getPostBySlug = cache(async (slug: string) => {
  return fetchPostBySlugCached(slug);
});

// 5. 詳細ページ用：前後記事ナビゲーション
export const getCachedAdjacentPosts = unstable_cache(
  async (createdAtIso: string) => {
    const createdAt = new Date(createdAtIso);
    const [prevPost, nextPost] = await Promise.all([
      db.post.findFirst({
        where: { published: true, createdAt: { lt: createdAt } },
        orderBy: { createdAt: "desc" },
        select: { slug: true, title: true },
      }),
      db.post.findFirst({
        where: { published: true, createdAt: { gt: createdAt } },
        orderBy: { createdAt: "asc" },
        select: { slug: true, title: true },
      }),
    ]);
    return { prevPost, nextPost };
  },
  ["adjacent-posts"],
  { tags: ["posts"], revalidate: 3600 },
);

// 6. サイトマップ用：公開済み記事のスラッグと更新日時
export const getCachedSitemapPosts = unstable_cache(
  async () => {
    return db.post.findMany({
      where: { published: true },
      orderBy: { updatedAt: "desc" },
      select: {
        slug: true,
        updatedAt: true,
      },
    });
  },
  ["sitemap-posts"],
  { tags: ["posts"], revalidate: 3600 },
);
