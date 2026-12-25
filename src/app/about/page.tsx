import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumb } from "@/components/Breadcrumb";
import { SITE_CONFIG } from "@/config/site";

export const metadata: Metadata = {
  title: "このサイトについて",
  description: `${SITE_CONFIG.name} の目的や運営者についての紹介ページです。`,
};

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 pt-5 pb-12">
      <Breadcrumb items={[{ label: "このサイトについて" }]} />

      <article className="neu-card space-y-8 p-8 sm:p-10">
        <header className="border-b border-[#c5d1c8]/70 pb-6">
          <h1 className="text-3xl font-bold tracking-wide text-[#2c3a32]">このサイトについて</h1>
          <p className="mt-2 text-sm text-[#697d71]">About This Site</p>
        </header>

        <section className="space-y-4 leading-relaxed text-[#3b4d43]">
          <h2 className="border-l-4 border-[#4d7c63] pl-3 text-xl font-bold text-[#2c3a32]">ブログの概要</h2>
          <p>当サイト「{SITE_CONFIG.name}」は、日々の開発で得た知見や技術メモ、学習の記録をまとめた個人ブログです。</p>
          <p>同じような課題に取り組んでいる方の参考になれば幸いです。</p>
        </section>

        <section className="space-y-4 leading-relaxed text-[#3b4d43]">
          <h2 className="border-l-4 border-[#4d7c63] pl-3 text-xl font-bold text-[#2c3a32]">主な発信テーマ</h2>
          <ul className="list-disc space-y-1.5 pl-6">
            <li>Web フロントエンド開発（Next.js / React / TypeScript）</li>
            <li>バックエンド・データベース設計（PostgreSQL / Prisma / Supabase）</li>
            <li>個人開発の設計メモ・トラブルシューティング</li>
          </ul>
        </section>

        <section className="space-y-4 leading-relaxed text-[#3b4d43]">
          <h2 className="border-l-4 border-[#4d7c63] pl-3 text-xl font-bold text-[#2c3a32]">運営者について</h2>
          <p>Web アプリケーションの開発を中心に活動しています。記事の内容に関するご質問やご連絡は、SNS 等からお気軽にお知らせください。</p>
        </section>

        <div className="border-t border-[#c5d1c8]/70 pt-6">
          <Link href="/posts" className="neu-btn-accent inline-block px-6 py-2.5 text-sm font-medium">
            記事一覧を見る
          </Link>
        </div>
      </article>
    </main>
  );
}
