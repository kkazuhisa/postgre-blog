"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SITE_CONFIG } from "@/config/site";

const navItems = [
  { href: "/", label: "ホーム" },
  { href: "/posts", label: "記事一覧" },
  { href: "/about", label: "このサイトについて" },
];

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  // 管理画面・ログイン画面では公開用ヘッダーを表示しない
  if (pathname?.startsWith("/admin") || pathname?.startsWith("/login")) {
    return null;
  }

  return (
    <header className="sticky top-0 z-20 bg-[#e6eee8]/95 shadow-[0_4px_12px_#cbd7ce] backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" onClick={() => setIsOpen(false)} className="font-nunito text-xl font-extrabold tracking-wide text-[#2c3a32] transition hover:text-[#4d7c63]">
          {SITE_CONFIG.name}
        </Link>

        {/* PC用ナビゲーション（md以上で表示） */}
        <nav aria-label="グローバルナビゲーション" className="hidden items-center gap-7 text-sm md:flex">
          {navItems.map((item) => {
            const isActive = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);

            return (
              <Link key={item.href} href={item.href} className={`relative py-1.5 font-medium transition-colors ${isActive ? "font-bold text-[#2c3a32]" : "text-[#54695d] hover:text-[#2c3a32]"}`}>
                {item.label}
                {isActive && <span aria-hidden="true" className="absolute inset-x-0 -bottom-0.5 h-0.5 rounded-full bg-[#4d7c63]" />}
              </Link>
            );
          })}
        </nav>

        {/* スマホ用ハンバーガーボタン（md未満で表示） */}
        <button type="button" aria-label={isOpen ? "メニューを閉じる" : "メニューを開く"} aria-expanded={isOpen} onClick={() => setIsOpen((prev) => !prev)} className="neu-btn flex h-10 w-10 items-center justify-center text-[#2c3a32] md:hidden">
          {isOpen ? (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
              <line x1="4" y1="7" x2="20" y2="7" />
              <line x1="4" y1="12" x2="20" y2="12" />
              <line x1="4" y1="17" x2="20" y2="17" />
            </svg>
          )}
        </button>
      </div>

      {/* スマホ用ドロワーメニュー */}
      {isOpen && (
        <nav aria-label="モバイルナビゲーション" className="border-t border-[#cbd7ce]/70 bg-[#e6eee8] px-4 pt-3 pb-5 md:hidden">
          <ul className="flex flex-col gap-2.5">
            {navItems.map((item) => {
              const isActive = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);

              return (
                <li key={item.href}>
                  <Link href={item.href} onClick={() => setIsOpen(false)} className={`block px-4 py-2.5 text-sm font-medium transition ${isActive ? "neu-btn-accent font-bold" : "neu-btn text-[#2c3a32]"}`}>
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      )}
    </header>
  );
}
