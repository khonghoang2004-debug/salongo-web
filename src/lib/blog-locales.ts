/**
 * Ngôn ngữ có blog (Cẩm nang). File riêng, không kéo nội dung bài vào bundle của menu (SiteNav là client component).
 * en / de chưa có bài: trang blog 404, không có link trong menu, không có trong sitemap.
 */
export const BLOG_LOCALES = ["vi", "cs"] as const;

export const isBlogLocale = (l: string): l is (typeof BLOG_LOCALES)[number] => (BLOG_LOCALES as readonly string[]).includes(l);
