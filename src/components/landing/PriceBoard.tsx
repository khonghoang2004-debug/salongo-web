import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { renewLink } from "@/lib/app-links";
import { deskHeadline, getPlans, maxYearlyDiscount } from "@/lib/plans";
import { KASA_EXTRA_ICO_CZK, KASA_ICO_PACKS, KASA_PRICE_CZK } from "@/lib/kasa";

const NAMES = { BASIC: "Basic", PRO: "Pro", PREMIUM: "Premium", PLATINUM: "Platinum" } as const;

/**
 * Bảng giá kiểu bảng giá dịch vụ treo ở tiệm: tên gói, giới hạn, đường chấm, giá. Giá lấy từ app (GET /api/public/plans),
 * cập nhật trong khoảng 1 phút khi app đổi giá.
 */
/** Chấm màu từng gói, cùng màu thẻ gói trong app và trên trang Bảng giá. */
const SWATCH: Record<string, string> = {
  BASIC: "bg-[linear-gradient(135deg,#1f2937,#9ca3af)]",
  PRO: "bg-[linear-gradient(135deg,#3d0414,#b0284f)]",
  PREMIUM: "metal-gold-fill ring-1 ring-black/40",
  PLATINUM: "metal-platinum-fill ring-1 ring-[#2a0c4e]/50",
  DESK: "bg-[linear-gradient(135deg,#0f3b3a,#0f766e)]",
  KASA: "bg-[linear-gradient(135deg,#7a5a14,#d4af37)]",
};

export async function PriceBoard() {
  const t = await getTranslations("landing.pricing");
  const locale = await getLocale();
  const p = await getPlans();
  const tag = { vi: "vi-VN", cs: "cs-CZ", en: "en-GB", de: "de-DE" }[locale] ?? "cs-CZ";
  const num = (n: number) => new Intl.NumberFormat(tag, { maximumFractionDigits: 0 }).format(n);
  const discount = maxYearlyDiscount(p);

  // Owner 2026-12-02: everything SalonGo sells on one board — IČO riêng first (sold yearly, shown per month with the
  // yearly price under it), the salon plans, then Kasa (one-time, extra IČO and bundles). No website offer here.
  const desk = p.desk;
  const deskYearly = deskHeadline(desk);
  const kasaFrom = Math.min(...KASA_ICO_PACKS.map((k) => KASA_PRICE_CZK + k.extra));
  const rows = [
    {
      key: "DESK",
      name: t("desk"),
      lines: desk.yearlyOnly ? [t("deskLine"), t("deskYear", { price: num(deskYearly) })] : [t("deskLine")],
      href: "/goi-ban",
      price: desk.yearlyOnly ? Math.round(deskYearly / 12) : deskYearly,
      list: desk.yearlyOnly ? null : desk.listMonthly,
      hot: false,
      unit: t("month"),
    },
    ...p.plans.map((pl) => ({
      key: pl.code,
      name: NAMES[pl.code],
      // Mỗi giới hạn một dòng riêng cho dễ đọc (owner 2026-12-01)
      lines: [
        pl.staff === null ? t("staffAll") : t("staff", { n: pl.staff }),
        pl.branches === null ? t("branchesAll") : t("branches", { n: pl.branches }),
        // Gói 2026-12: email marketing / tháng của cả gói (Basic không có → không ghi).
        ...(pl.marketing > 0 ? [t("mails", { n: num(pl.marketing) })] : []),
      ],
      href: `/bang-gia#plan-${pl.code.toLowerCase()}`,
      price: pl.monthly,
      list: pl.listMonthly,
      hot: pl.highlighted,
      unit: t("month"),
    })),
    {
      key: "KASA",
      name: t("kasa"),
      lines: [t("kasaExtra", { price: num(KASA_EXTRA_ICO_CZK) }), t("kasaPacks", { price: num(kasaFrom) })],
      href: "/bang-gia#kasa",
      price: KASA_PRICE_CZK,
      list: null as number | null,
      hot: false,
      unit: t("kasaUnit"),
    },
  ];

  return (
    <section className="x-section bg-porcelain" aria-labelledby="price-title">
      <div className="x-wrap grid gap-12 lg:grid-cols-12 [&>*]:min-w-0">
        <div className="lg:col-span-5">
          <h2 id="price-title" className="x-h2 text-ink">{t("title")}</h2>
          <p className="x-lead mt-5 max-w-[28rem]">{t("lead")}</p>
          <p className="mt-6 text-[15px] text-ink/80">{t("trial")}</p>
          {discount !== null && <p className="mt-1 text-[15px] text-ink/80">{t("yearly", { discount: num(discount) })}</p>}
          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={renewLink(locale)} className="x-btn-dark">
              {t("renew")}
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <Link href="/bang-gia" className="x-btn-light">
              {t("all")}
            </Link>
          </div>
        </div>
        <div className="lg:col-span-7">
          <ul className="x-panel bg-white px-6 py-2 ring-1 ring-black/[0.05] sm:px-9">
            {rows.map((r) => (
              <li key={r.key} className="border-b border-line last:border-0">
                {/* Cả dòng bấm được: mở đúng gói trên trang Bảng giá (IČO riêng → trang Gói IČO riêng) */}
                <Link href={r.href} className="group -mx-3 block rounded-xl px-3 py-5 transition-colors hover:bg-[#FAFAF9] sm:py-6">
                <div className="flex items-baseline gap-3">
                  <span className={`size-3 shrink-0 translate-y-[-1px] self-center rounded-full ${SWATCH[r.key] ?? SWATCH.BASIC}`} aria-hidden />
                  <span className="text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">{r.name}</span>
                  {r.hot && <span className="metal-gold-fill whitespace-nowrap rounded-full px-2.5 py-0.5 text-[12.5px] font-semibold text-[#1a1306]">{t("popular")}</span>}
                  <span className="mx-1 hidden flex-1 translate-y-[-4px] border-b-2 border-dotted border-ink/15 sm:block" aria-hidden />
                  <span className="ml-auto whitespace-nowrap text-right sm:ml-0">
                    {r.list !== null && r.list > r.price && <s className="mr-2 text-[15px] tabular-nums text-muted">{num(r.list)}</s>}
                    <span className="text-[1.6rem] font-semibold tabular-nums tracking-[-0.03em] text-ink">{num(r.price)}</span>
                    <span className="ml-1 text-[14px] text-muted">{r.unit}</span>
                  </span>
                </div>
                <div className="mt-1.5 flex items-end justify-between gap-3 pl-6">
                  <ul className="space-y-0.5 text-[14.5px] leading-snug text-muted">
                    {r.lines.map((l) => <li key={l}>{l}</li>)}
                  </ul>
                  <ChevronRight className="size-4 shrink-0 text-ink/30 transition-transform group-hover:translate-x-0.5 group-hover:text-ink/60" aria-hidden />
                </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
