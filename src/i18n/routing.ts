import { defineRouting } from "next-intl/routing";

/**
 * Đường dẫn theo ngôn ngữ (SEO Séc / EU, chủ chốt 02/12/2026): URL tiếng Séc, Anh, Đức dùng từ của chính ngôn ngữ đó
 * (/cs/cenik thay cho /cs/bang-gia). Tiếng Việt giữ đường dẫn cũ. Khoá = đường dẫn nội bộ (thư mục trong src/app/[locale]).
 * Đường dẫn cũ (/cs/bang-gia …) vẫn chạy: next-intl chuyển hướng sang đường dẫn mới, proxy đổi thành 308 vĩnh viễn.
 * Trang không có ở đây (thanh toán, cảm ơn, website mẫu, pháp lý) giữ nguyên đường dẫn ở mọi ngôn ngữ.
 */
const pathnames = {
  "/": "/",
  "/tinh-nang": { vi: "/tinh-nang", cs: "/funkce", en: "/features", de: "/funktionen" },
  "/phan-mem-quan-ly-salon": {
    vi: "/phan-mem-quan-ly-salon",
    cs: "/rezervacni-system-pro-salony",
    en: "/salon-software",
    de: "/salonsoftware",
  },
  "/giai-phap": { vi: "/giai-phap", cs: "/reseni", en: "/solutions", de: "/loesungen" },
  "/bang-gia": { vi: "/bang-gia", cs: "/cenik", en: "/pricing", de: "/preise" },
  "/goi-ban": { vi: "/goi-ban", cs: "/tarif-vlastni-ico", en: "/own-ico-plan", de: "/tarif-eigene-ico" },
  "/kasa": "/kasa",
  "/kasa/download": { vi: "/kasa/download", cs: "/kasa/stahnout", en: "/kasa/download", de: "/kasa/herunterladen" },
  "/tai-app": { vi: "/tai-app", cs: "/stahnout", en: "/download", de: "/herunterladen" },
  "/eet-2-0": "/eet-2-0",
  "/ve-salongo": { vi: "/ve-salongo", cs: "/o-nas", en: "/about", de: "/ueber-uns" },
  "/faq": "/faq",
  "/lien-he": { vi: "/lien-he", cs: "/kontakt", en: "/contact", de: "/kontakt" },
  "/website": { vi: "/website", cs: "/tvorba-webu", en: "/website", de: "/website" },
} as const;

export const routing = defineRouting({
  locales: ["vi", "en", "cs", "de"],
  defaultLocale: "vi",
  localePrefix: "always",
  localeDetection: false,
  // hreflang đã có trong <head> (src/lib/seo.ts) và sitemap. Header Link của next-intl trỏ x-default
  // về URL không có ngôn ngữ (/tinh-nang → chuyển hướng 307), mâu thuẫn với hai nguồn kia → tắt.
  alternateLinks: false,
  pathnames,
});
