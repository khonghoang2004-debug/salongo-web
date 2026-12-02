import { siteConfig } from "@/lib/metadata";
import { POSTS } from "@/content/blog";
import type { BlogLocale, Post, PostVersion } from "@/content/blog/types";

export type { BlogLocale, Post, PostVersion, Block } from "@/content/blog/types";

import { BLOG_LOCALES, isBlogLocale } from "@/lib/blog-locales";

export { BLOG_LOCALES, isBlogLocale };

/** Bài có bản ở ngôn ngữ này, mới nhất trước. */
export function postsFor(locale: string): { post: Post; v: PostVersion }[] {
  return POSTS.filter((p) => p.versions[locale as BlogLocale])
    .map((post) => ({ post, v: post.versions[locale as BlogLocale]! }))
    .sort((a, b) => b.post.published.localeCompare(a.post.published));
}

export function findPost(locale: string, slug: string): { post: Post; v: PostVersion } | null {
  const post = POSTS.find((p) => p.versions[locale as BlogLocale]?.slug === slug);
  return post ? { post, v: post.versions[locale as BlogLocale]! } : null;
}

export const blogIndexUrl = (locale: string) => `${siteConfig.url}/${locale}/blog`;
export const postUrl = (locale: string, slug: string) => `${siteConfig.url}/${locale}/blog/${slug}`;

/** hreflang cho trang danh sách blog: chỉ các ngôn ngữ có blog; sk → bản Séc; x-default → bản Việt. */
export function blogIndexHreflangs(): Record<string, string> {
  return {
    ...Object.fromEntries(BLOG_LOCALES.map((l) => [l, blogIndexUrl(l)])),
    sk: blogIndexUrl("cs"),
    "x-default": blogIndexUrl("vi"),
  };
}

/** hreflang cho một bài: chỉ các bản dịch có thật (mỗi bản một slug riêng theo ngôn ngữ). */
export function postHreflangs(post: Post): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of BLOG_LOCALES) {
    const v = post.versions[l];
    if (v) out[l] = postUrl(l, v.slug);
  }
  if (post.versions.cs) out.sk = postUrl("cs", post.versions.cs.slug);
  const def = post.versions.vi ?? post.versions.cs;
  if (def) out["x-default"] = postUrl(post.versions.vi ? "vi" : "cs", def.slug);
  return out;
}

/** Ngày dạng 2. 12. 2026 (cs) / 02/12/2026 (vi), không phụ thuộc múi giờ của máy build. */
export function formatDate(iso: string, locale: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(locale === "cs" ? "cs-CZ" : "vi-VN", { day: "numeric", month: "numeric", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d))
  );
}

/** Thời gian đọc ước tính (200 từ / phút), làm tròn lên, tối thiểu 1. */
export function readingMinutes(v: PostVersion): number {
  const text = [
    v.lead,
    ...v.body.flatMap((b) => ("text" in b ? [b.text] : "items" in b ? b.items : b.t === "table" ? [...b.head, ...b.rows.flat()] : [])),
    ...(v.faq ?? []).flatMap((f) => [f.q, f.a]),
  ].join(" ");
  return Math.max(1, Math.ceil(text.split(/\s+/).filter(Boolean).length / 200));
}
