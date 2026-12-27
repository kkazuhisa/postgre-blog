import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { extractTocAndAddIds } from "@/utils/toc";
import { Breadcrumb } from "@/components/Breadcrumb";
import { NewBadge } from "@/components/NewBadge";
import { getPostBySlug, getCachedAdjacentPosts } from "@/utils/posts-cache";
import { SITE_CONFIG } from "@/config/site";
import { formatDate } from "@/utils/date";
import Image from "next/image";
import { db } from "@/prisma/db";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = await db.post.findMany({
    where: { published: true },
    select: { slug: true },
  });
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);

  if (!post || !post.published) {
    return { title: "記事が見つかりません" };
  }

  const description = post.excerpt || `${post.title} についての記事です。`;

  return {
    title: post.title,
    description,
    alternates: {
      canonical: `/posts/${slug}`,
    },
    openGraph: {
      type: "article",
      title: post.title,
      description,
      publishedTime: new Date(post.createdAt).toISOString(),
      modifiedTime: new Date(post.updatedAt).toISOString(),
      ...(post.coverImage ? { images: [{ url: post.coverImage }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description,
      ...(post.coverImage ? { images: [post.coverImage] } : {}),
    },
  };
}

export default async function PostDetailPage({ params }: Props) {
  const { slug } = await params;

  const post = await getPostBySlug(slug);
  if (!post || !post.published) {
    notFound();
  }

  const createdAtIso = new Date(post.createdAt).toISOString();
  const updatedAtIso = new Date(post.updatedAt).toISOString();

  const { prevPost, nextPost } = await getCachedAdjacentPosts(createdAtIso);
  const { htmlWithIds, toc } = extractTocAndAddIds(post.content);

  const baseUrl = SITE_CONFIG.url.replace(/\/$/, "");
  const postUrl = `${baseUrl}/posts/${post.slug}`;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt || `${post.title} についての記事です。`,
    ...(post.coverImage ? { image: [post.coverImage] } : {}),
    datePublished: createdAtIso,
    dateModified: updatedAtIso,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },
    author: {
      "@type": "Person",
      name: SITE_CONFIG.name,
      url: `${baseUrl}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_CONFIG.name,
    },
    ...(post.tags.length > 0 ? { keywords: post.tags.join(", ") } : {}),
  };

  return (
    <main className="mx-auto max-w-4xl px-4 pt-5 pb-12">
      <Breadcrumb items={[{ label: "ブログ記事一覧", href: "/posts" }, ...(post.category ? [{ label: post.category, href: `/posts?category=${encodeURIComponent(post.category)}` }] : []), { label: post.title }]} />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mb-6">
        <Link href="/posts" className="neu-btn inline-block px-4 py-1.5 text-xs font-medium text-[#3b5245]">
          ← 記事一覧へ戻る
        </Link>
      </div>

      <article className="neu-card p-6 sm:p-10">
        <header className="mb-8 space-y-4 border-b border-[#c5d1c8]/70 pb-6">
          <div className="flex flex-wrap items-center gap-3">
            <NewBadge createdAt={post.createdAt} />
            <time className="font-nunito text-sm font-semibold text-[#697d71]">{formatDate(post.createdAt)}</time>
            {post.category && (
              <Link href={`/posts?category=${encodeURIComponent(post.category)}`} className="neu-btn px-3.5 py-1 text-xs font-medium text-[#3b5245]">
                {post.category}
              </Link>
            )}
          </div>

          <h1 className="text-2xl font-bold leading-snug text-[#2c3a32] sm:text-3xl">{post.title}</h1>

          {post.tags.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {post.tags.map((t) => (
                <Link key={t} href={`/posts?tag=${encodeURIComponent(t)}`} className="neu-inset px-2.5 py-1 text-xs font-medium text-[#4d7c63] transition hover:text-[#2c3a32]">
                  #{t}
                </Link>
              ))}
            </div>
          )}

          {post.coverImage && (
            <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-xl shadow-sm">
              <Image src={post.coverImage} alt={post.title} fill priority sizes="(max-width: 896px) 100vw, 896px" className="object-cover" />
            </div>
          )}
        </header>

        {/* 目次（ニューモフィズム凹みボックス） */}
        {toc.length > 0 && (
          <nav aria-label="目次" className="neu-inset mb-10 p-5">
            <p className="mb-3 text-sm font-bold text-[#2c3a32]">目次</p>
            <ul className="space-y-1.5 text-sm">
              {toc.map((item) => (
                <li key={item.id} className={item.level === 3 ? "pl-4" : ""}>
                  <a href={`#${item.id}`} className="text-[#4a5e53] transition hover:text-[#2c3a32] hover:underline">
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
        <div
          className="prose max-w-none text-[#2c3a32]
            prose-headings:text-[#2c3a32]
            prose-h2:mt-10 prose-h2:mb-4 prose-h2:border-b-2 prose-h2:border-[#c5d1c8] prose-h2:pb-2 prose-h2:text-2xl prose-h2:font-bold
            prose-h3:mt-8 prose-h3:mb-3 prose-h3:border-l-4 prose-h3:border-[#4d7c63] prose-h3:pl-3 prose-h3:text-xl
            prose-p:leading-relaxed prose-p:text-[#3b4d43]
            prose-ul:my-4 prose-ul:list-disc prose-ul:pl-6
            prose-ol:my-4 prose-ol:list-decimal prose-ol:pl-6
            prose-li:my-1 prose-li:text-[#3b4d43]
            prose-a:text-[#4d7c63] prose-a:underline hover:prose-a:text-[#2c3a32]
            prose-blockquote:border-l-4 prose-blockquote:border-[#4d7c63] prose-blockquote:text-[#54695d]
            [&_img]:my-6 [&_img]:rounded-xl"
          dangerouslySetInnerHTML={{ __html: htmlWithIds }}
        />

        {/* 前後記事・一覧戻るナビゲーション（ニューモフィズムカード化） */}
        <nav aria-label="記事ナビゲーション" className="mt-16 grid grid-cols-1 items-center gap-4 border-t border-[#c5d1c8]/70 pt-8 text-sm sm:grid-cols-[1fr_auto_1fr]">
          <div>
            {prevPost && (
              <Link href={`/posts/${prevPost.slug}`} className="neu-card group flex flex-col rounded-xl p-4 text-left transition-transform duration-150 hover:-translate-y-0.5">
                <span className="text-xs font-medium text-[#697d71]">← 前の記事</span>
                <span className="mt-1 line-clamp-1 font-bold text-[#2c3a32] group-hover:text-[#4d7c63]">{prevPost.title}</span>
              </Link>
            )}
          </div>

          <div className="text-center">
            <Link href="/posts" className="neu-btn inline-block px-5 py-2.5 text-xs font-bold text-[#2c3a32]">
              一覧へ戻る
            </Link>
          </div>

          <div>
            {nextPost && (
              <Link href={`/posts/${nextPost.slug}`} className="neu-card group flex flex-col rounded-xl p-4 text-right transition-transform duration-150 hover:-translate-y-0.5">
                <span className="text-xs font-medium text-[#697d71]">次の記事 →</span>
                <span className="mt-1 line-clamp-1 font-bold text-[#2c3a32] group-hover:text-[#4d7c63]">{nextPost.title}</span>
              </Link>
            )}
          </div>
        </nav>
      </article>
    </main>
  );
}
