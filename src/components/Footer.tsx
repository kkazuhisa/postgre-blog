"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";

export function Footer() {
  const pathname = usePathname();

  // 管理画面・ログイン画面では公開用フッターを表示しない
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/login")) {
    return null;
  }

  return (
    <footer className="mt-16 bg-[#e6eee8] text-sm text-[#54695d] shadow-[0_-4px_12px_#c5d1c8]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-8 sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {SITE_CONFIG.name} All rights reserved.
        </p>

        <nav className="flex flex-wrap items-center gap-5 font-medium">
          <Link href="/" className="transition hover:text-[#2c3a32]">
            ホーム
          </Link>
          <Link href="/posts" className="transition hover:text-[#2c3a32]">
            記事一覧
          </Link>
          <Link href="/about" className="transition hover:text-[#2c3a32]">
            このサイトについて
          </Link>
          <Link href="/admin" className="transition hover:text-[#2c3a32]">
            管理画面
          </Link>
        </nav>
      </div>
    </footer>
  );
}
