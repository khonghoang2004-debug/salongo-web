import { createElement, forwardRef, type ComponentPropsWithoutRef } from "react";
import NextLink from "next/link";
import { useLocale } from "next-intl";
import { createNavigation } from "next-intl/navigation";
import { routing } from "./routing";
import { localizePath } from "./pathnames";

const nav = createNavigation(routing);

/** Đường dẫn nội bộ (tên thư mục, vd "/bang-gia#kasa") → URL thật theo ngôn ngữ ("/cs/cenik#kasa"). */
export function localeHref(locale: string, href: string): string {
  return `/${locale}${localizePath(locale, href)}`;
}

type LinkProps = Omit<ComponentPropsWithoutRef<typeof NextLink>, "href"> & { href: string; locale?: string };

/**
 * Link nhận đường dẫn nội bộ dạng chuỗi (có thể kèm ?query / #hash, kể cả trang không có trong pathnames như
 * /website/mau/…) và tự thêm ngôn ngữ + đổi sang đường dẫn của ngôn ngữ đó (src/i18n/pathnames.ts).
 */
export const Link = forwardRef<HTMLAnchorElement, LinkProps>(function Link({ href, locale, ...rest }, ref) {
  const current = useLocale();
  return createElement(NextLink, { ref, href: localeHref(locale ?? current, href), ...rest });
});

export const usePathname = nav.usePathname as () => string;
export const { redirect, getPathname } = nav;

/** router.replace / push nhận chuỗi đường dẫn nội bộ (trang ngoài pathnames vẫn chạy: next-intl giữ nguyên). */
export function useRouter() {
  const r = nav.useRouter();
  type Href = Parameters<typeof r.replace>[0];
  return {
    ...r,
    replace: (href: string, opts?: Parameters<typeof r.replace>[1]) => r.replace(href as Href, opts),
    push: (href: string, opts?: Parameters<typeof r.push>[1]) => r.push(href as Href, opts),
  };
}
