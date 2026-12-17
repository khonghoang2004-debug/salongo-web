import { getLocale, getTranslations } from "next-intl/server";
import { ShieldCheck } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { CONTACT_WHATSAPP, CONTACT_FACEBOOK, CONTACT_INSTAGRAM } from "@/lib/contact";
import { isBlogLocale } from "@/lib/blog-locales";
import { GoldRule, Honeycomb } from "./Decor";
import { siteConfig } from "@/lib/metadata";
import { LOGIN_URL, SIGNUP_URL, appLink, renewLink } from "@/lib/app-links";
import { LEGAL_DOCS, OPERATOR } from "@/lib/legal";
import { getLegalPack } from "@/content/legal";
import { Logo } from "./SiteNav";
import { DownloadMenu } from "./DownloadMenu";
import { StoreBadges } from "./StoreBadges";

const link = "inline-flex min-h-10 items-center py-1.5 text-[15px] leading-snug text-white/70 transition-colors hover:text-white focus-visible:!outline-white";
const head = "text-[12.5px] font-semibold uppercase tracking-[0.14em] text-white/45";

type Item = readonly [href: string, label: string, external?: boolean];

/**
 * Chân trang (bản premium 2026-11): khối mận đậm. Cột thương hiệu + 4 cột liên kết (Sản phẩm, Giải pháp & Web Studio,
 * Tài nguyên, Tài khoản & hỗ trợ). Điện thoại: thương hiệu trên cùng, liên kết 2 cột. Chữ nhỏ nhất 14 px.
 */
export async function SiteFooter() {
  const locale = await getLocale();
  const t = await getTranslations("site");
  const legal = getLegalPack(locale);
  const m = (k: string) => t(`menu.${k}.title` as never);

  const cols: { title: string; items: Item[] }[] = [
    {
      title: t("footer.product"),
      items: [
        ["/tinh-nang", m("product.features")],
        ["/bang-gia", t("nav.pricing")],
        ["/kasa", m("product.kasa")],
        ["/eet-2-0", m("product.eet")],
        ["/tai-app", m("product.download")],
      ],
    },
    {
      title: t("footer.studio"),
      items: [
        ["/website", m("studio.templates")],
        ["/website#lien-he", m("studio.contact")],
        ["/website#hosting", m("studio.hosting")],
      ],
    },
    {
      title: t("footer.resources"),
      items: [
        ...(isBlogLocale(locale) ? ([["/blog", m("resources.blog")]] as Item[]) : []),
        ["/giai-phap", t("footer.solutions")],
        ["/phan-mem-quan-ly-salon", t("footer.guide")],
        ["/faq", m("resources.faq")],
        ["/ve-salongo", m("resources.about")],
        ["/lien-he", m("resources.contact")],
      ],
    },
    {
      title: t("footer.account"),
      items: [
        [appLink(LOGIN_URL, locale), t("nav.login"), true],
        [renewLink(locale), t("nav.renew"), true],
        [appLink(SIGNUP_URL, locale), t("nav.cta"), true],
      ],
    },
  ];

  return (
    <footer className="relative isolate overflow-hidden bg-plum text-white">
      <GoldRule className="absolute inset-x-0 top-0 opacity-70" />
      <Honeycomb id="footer-hex" corner="br" tone="gold" opacity={0.14} />
      <div className="x-wrap pb-8 pt-14 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.5fr_3.5fr] lg:gap-16">
          <div className="max-w-sm">
            <Link href="/" className="inline-flex rounded-lg focus-visible:!outline-white" aria-label={siteConfig.name}>
              <Logo onDark />
            </Link>
            <p className="mt-5 text-[1.05rem] leading-relaxed text-white/75">{t("footer.tagline")}</p>
            {/* Không in số điện thoại / email cá nhân ở chân trang: liên hệ đầy đủ nằm ở trang Liên hệ */}
            <p className="mt-5 flex gap-5">
              <a href={CONTACT_WHATSAPP} target="_blank" rel="noopener noreferrer" className={link}>WhatsApp</a>
              <a href={CONTACT_FACEBOOK} target="_blank" rel="noopener noreferrer" className={link}>Facebook</a>
              <a href={CONTACT_INSTAGRAM} target="_blank" rel="noopener noreferrer" className={link}>Instagram</a>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-4">
            {cols.map((c) => (
              <nav key={c.title} aria-label={c.title}>
                <h2 className={head}>{c.title}</h2>
                <ul className="mt-4">
                  {c.items.map(([href, label, ext]) => (
                    <li key={href}>
                      {ext ? <a href={href} className={link}>{label}</a> : <Link href={href} className={link}>{label}</Link>}
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </div>

        {/* Tải app điện thoại: huy hiệu chuẩn App Store + Google Play cho khách nhận ra ngay (owner 2026-12-17) */}
        <div className="mt-12 flex flex-col gap-4 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-[1.05rem] font-semibold text-white">{t("footer.getApp")}</h2>
            <p className="mt-1 text-[14px] text-white/60">{t("footer.getAppNote")}</p>
          </div>
          <StoreBadges locale={locale} />
        </div>

        <div className="mt-8 flex flex-col gap-5 border-t border-white/10 pt-8 md:flex-row md:items-center md:justify-between">
          <p className="inline-flex items-center gap-2 text-[14px] text-white/60">
            <ShieldCheck className="size-4 shrink-0 text-[#9BD3B4]" aria-hidden />
            {t("footer.gdpr")}
          </p>
          <DownloadMenu place="footer" />
        </div>

        <div className="mt-6 text-[14px] leading-relaxed text-white/45">
          <ul className="flex flex-wrap gap-x-5">
            {LEGAL_DOCS.map((d) => (
              <li key={d.key}>
                <Link href={d.path} className="inline-flex min-h-10 items-center transition-colors hover:text-white focus-visible:!outline-white">
                  {legal.docs[d.key].title}
                </Link>
              </li>
            ))}
          </ul>
          {/* Chân trang chỉ ghi tên + IČO; sídlo (§ 435 OZ) nằm ở ô người vận hành trên các trang pháp lý */}
          <p className="mt-3">
            © {new Date().getFullYear()} {siteConfig.name} · {OPERATOR.name}
            {OPERATOR.ico ? ` · ${legal.ui.ico} ${OPERATOR.ico}` : ""}
          </p>
        </div>
      </div>
    </footer>
  );
}
