export const SITE_CONFIG = {
  name: "PostgreSQL Blog",
  description: "日々の学びや開発メモを発信している個人技術ブログです。",
  url: process.env.SITE_URL || "https://postgre-blog.vercel.app",
} as const;
