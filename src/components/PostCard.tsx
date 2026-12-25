import Link from "next/link";
import { NewBadge } from "@/components/NewBadge";
import { formatDate } from "@/utils/date";

export type PostCardItem = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  coverImage: string | null;
  category: string | null;
  tags: string[];
  createdAt: Date | string;
};

type Props = {
  post: PostCardItem;
  headingTag?: "h2" | "h3";
};

export function PostCard({ post, headingTag: Heading = "h2" }: Props) {
  return (
    <article className="neu-card overflow-hidden transition-transform duration-200 hover:-translate-y-1">
      <Link href={`/posts/${post.slug}`} className="block">
        <div className="relative">
          {post.coverImage ? (
            <img src={post.coverImage} alt={post.title} loading="lazy" decoding="async" className="aspect-video w-full object-cover" />
          ) : (
            <div className="flex aspect-video w-full items-center justify-center bg-[#dce6df] font-nunito text-xs font-extrabold tracking-widest text-[#7a8f82]">NO IMG</div>
          )}
          <NewBadge createdAt={post.createdAt} className="absolute top-2.5 right-2.5" />
        </div>

        <div className="p-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <time className="font-nunito text-xs font-semibold text-[#697d71]">{formatDate(post.createdAt)}</time>
            {post.category && <span className="neu-inset px-2 py-0.5 text-[11px] font-medium text-[#3b5245]">{post.category}</span>}
          </div>

          <Heading className="mt-2 line-clamp-2 text-base font-bold text-[#2c3a32]">{post.title}</Heading>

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
  );
}
