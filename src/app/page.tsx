import { Suspense } from "react";
import Link from "next/link";
import { db } from "@/prisma/db";
import { NewBadge } from "@/components/NewBadge";

async function LatestPosts() {
  const latestPosts = await db.post.findMany({
    where: { published: true },
    orderBy: { createdAt: "desc" },
    take: 4,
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
  });

  if (latestPosts.length === 0) {
    return <p className="neu-inset p-8 text-center text-[#54695d]">まだ公開されている記事がありません。</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {latestPosts.map((post) => (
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
              <h3 className="mt-2 line-clamp-2 text-base font-bold text-[#2c3a32]">{post.title}</h3>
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
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-12">
      {/* ヒーローセクション */}
      <section className="neu-card mb-14 p-10 text-center">
        <h1 className="text-3xl font-bold tracking-wide text-[#2c3a32]">Next.js + PostgreSQL Blog</h1>
        <p className="mt-3 text-[#54695d]">日々の学びや開発メモを発信しています。</p>
        <div className="mt-7 flex justify-center gap-4">
          <Link href="/posts" className="neu-btn-accent px-7 py-2.5 text-sm font-medium">
            すべての記事を見る
          </Link>
        </div>
      </section>

      {/* 最新記事4件セクション */}
      <section className="space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-[#2c3a32]">最新の記事</h2>
          <Link href="/posts" className="neu-btn px-4 py-1.5 text-xs font-medium text-[#3b5245]">
            記事一覧へ →
          </Link>
        </div>

        <Suspense fallback={<p className="text-[#54695d]">読み込み中...</p>}>
          <LatestPosts />
        </Suspense>
      </section>
    </main>
  );
}
