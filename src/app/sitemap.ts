import { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { hreflangs, pageUrl } from "@/lib/seo";
import { BLOG_LOCALES, blogIndexHreflangs, blogIndexUrl, postHreflangs, postUrl, postsFor } from "@/lib/blog";

// Trang được index (mỗi trang có đủ 4 ngôn ngữ). Thêm trang mới: thêm vào đây và vào chân trang/menu.
// Demo website mẫu (/website/mau/...) cố ý không có ở đây: noindex, chỉ để minh hoạ.
export const SITEMAP_PATHS = [
  "",
  "/tinh-nang",
  "/phan-mem-quan-ly-salon",
  "/giai-phap",
  "/bang-gia",
  "/kasa",
  "/kasa/download",
  "/tai-app",
  "/eet-2-0",
  "/ve-salongo",
  "/faq",
  "/lien-he",
  "/website",
  "/privacy",
  "/terms",
  "/cookies",
  "/dpa",
  "/website-terms",
  "/kasa-terms",
];

// Không ghi lastmod / changefreq / priority: Google bỏ qua changefreq, priority, và chỉ tin lastmod khi nó
// đúng là ngày nội dung đổi (trước đây là giờ build, mỗi lần deploy đều "mới").
// Blog chỉ có ở BLOG_LOCALES; mỗi bài chỉ có hreflang tới các bản dịch có thật. Bài có ngày đăng / sửa thật → lastmod.
export default function sitemap(): MetadataRoute.Sitemap {
  const pages = routing.locales.flatMap((locale) =>
    SITEMAP_PATHS.map((path) => ({
      url: pageUrl(locale, path),
      alternates: { languages: hreflangs(path) },
    }))
  );
  const blog = BLOG_LOCALES.flatMap((locale) => [
    { url: blogIndexUrl(locale), alternates: { languages: blogIndexHreflangs() } },
    ...postsFor(locale).map(({ post, v }) => ({
      url: postUrl(locale, v.slug),
      lastModified: post.updated ?? post.published,
      alternates: { languages: postHreflangs(post) },
    })),
  ]);
  return [...pages, ...blog];
}
