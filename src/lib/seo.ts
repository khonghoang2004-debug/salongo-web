import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/metadata";
import { localizePath } from "@/i18n/pathnames";

const OG_LOCALE = { en: "en_US", vi: "vi_VN", cs: "cs_CZ", de: "de_DE" } as const;

/** URL tuyệt đối của một trang: /{locale}{đường dẫn theo ngôn ngữ}; path là đường dẫn nội bộ, "" = trang chủ */
export const pageUrl = (locale: string, path = "") => `${siteConfig.url}/${locale}${localizePath(locale, path)}`;

/**
 * hreflang cho một trang (dùng chung cho <head> và sitemap): 4 ngôn ngữ, thêm "sk" → bản tiếng Séc (người Slovakia
 * đọc được tiếng Séc, web chưa có tiếng Slovakia) và x-default → tiếng Anh (khách EU không nói vi / cs / de).
 */
export function hreflangs(path = ""): Record<string, string> {
  return {
    ...Object.fromEntries(routing.locales.map((l) => [l, pageUrl(l, path)])),
    sk: pageUrl("cs", path),
    "x-default": pageUrl("en", path),
  };
}

/**
 * Metadata chuẩn SEO cho mỗi trang: canonical, hreflang (xem hreflangs),
 * Open Graph / Twitter riêng từng trang (thay cho tiêu đề chung của layout).
 * title: chuỗi đầy đủ khi `absolute` (trang chủ), còn lại layout tự thêm " | SalonGo".
 */
export function pageMetadata({
  locale,
  path = "",
  title,
  description,
  absolute = false,
}: {
  locale: string;
  path?: string;
  title: string;
  description: string;
  absolute?: boolean;
}): Metadata {
  const url = pageUrl(locale, path);
  const fullTitle = absolute ? title : `${title} | ${siteConfig.name}`;
  const image = { url: `${siteConfig.url}${siteConfig.ogImage}`, width: 1200, height: 630, alt: fullTitle };
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: {
      canonical: url,
      languages: hreflangs(path),
    },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: OG_LOCALE[locale as keyof typeof OG_LOCALE] ?? "vi_VN",
      url,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image.url] },
  };
}
