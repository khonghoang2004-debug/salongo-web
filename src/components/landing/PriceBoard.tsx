import { getLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { renewLink } from "@/lib/app-links";
import { getPlans, maxYearlyDiscount } from "@/lib/plans";
import { KASA_PRICE_CZK, KASA_TIERS } from "@/lib/kasa";

import { PLAN_NAMES as NAMES } from "@/components/pricing2/SalonPlans";

/**
 * Bảng giá kiểu bảng giá dịch vụ treo ở tiệm: tên gói, giới hạn, đường chấm, giá. Giá lấy từ app (GET /api/public/plans),
 * cập nhật trong khoảng 1 phút khi app đổi giá.
 */
/** Chấm màu từng gói, cùng màu thẻ gói trong app và trên trang Bảng giá. */
const SWATCH: Record<string, string> = {
  DESK: "bg-[linear-gradient(135deg,#0f3d3a,#2f8f83)]",
  BASIC: "bg-[linear-gradient(135deg,#1f2937,#9ca3af)]",
  PRO: "bg-[linear-gradient(135deg,#3d0414,#b0284f)]",
  PREMIUM: "metal-gold-fill ring-1 ring-black/40",
  PLATINUM: "metal-platinum-fill ring-1 ring-[#2a0c4e]/50",
  KASA: "bg-[linear-gradient(135deg,#7a5a14,#d4af37)]",
};

export async function PriceBoard() {
  const t = await getTranslations("landing.pricing");
  const locale = await getLocale();
  const p = await getPlans();
  const tag = { vi: "vi-VN", cs: "cs-CZ", en: "en-GB", de: "de-DE" }[locale] ?? "cs-CZ";
  const num = (n: number) => new Intl.NumberFormat(tag, { maximumFractionDigits: 0 }).format(n);
  const discount = maxYearlyDiscount(p);

  // Owner 2026-12-02: everything SalonGo sells on one board — the salon plans (each with its IČO; the separate
  // IČO riêng plan was dropped 2026-12-04), then Kasa (one-time, priced by 5 / 10 / 15 IČO). No website offer here.
  // 25/12/2026: các gói Chỉ EET gộp thành một dòng "từ … Kč/năm" (bảng giá đầy đủ có tab riêng).
  const eetPlans = p.plans.filter((pl) => pl.kind === "desk" && pl.yearly !== null);
  const eetFrom = eetPlans.length ? Math.min(...eetPlans.map((pl) => pl.yearly!)) : null;
  const rows = [
    ...p.plans.filter((pl) => pl.kind === "salon").map((pl) => ({
      key: pl.code,
      name: NAMES[pl.code],
      // Mỗi giới hạn một dòng riêng cho dễ đọc (owner 2026-12-01)
      lines: [
        t("appointmentsAll"),
        t("icos", { n: pl.icos }),
        pl.staff === null ? t("staffAll") : t("staff", { n: pl.staff }),
        pl.branches === null ? t("branchesAll") : t("branches", { n: pl.branches }),
        // Gói 2026-12: email marketing / tháng của cả gói (Basic không có → không ghi).
        ...(pl.marketing > 0 ? [t("mails", { n: num(pl.marketing) })] : []),
      ],
      href: `/bang-gia#plan-${pl.code.toLowerCase()}`,
      // Studio chỉ bán theo năm (999 Kč/năm): giá năm, đơn vị "Kč/năm".
      price: pl.yearlyOnly && pl.yearly !== null ? pl.yearly : pl.monthly,
      list: pl.yearlyOnly ? null : pl.listMonthly,
      hot: pl.highlighted,
      unit: pl.yearlyOnly ? t("year") : t("month"),
      from: false,
    })),
    ...(eetFrom === null
      ? []
      : [{ key: "DESK", name: t("eet"), lines: [t("eetLine1"), t("eetLine2")], href: "/bang-gia#eet", price: eetFrom, list: null as number | null, hot: false, unit: t("year"), from: true }]),
    {
      key: "KASA",
      name: t("kasa"),
      lines: [t("kasaTier", { count: KASA_TIERS[0].icos }), t("kasaMore", { p10: num(KASA_TIERS[1].price), p15: num(KASA_TIERS[2].price) })],
      href: "/bang-gia#kasa",
      price: KASA_PRICE_CZK,
      list: null as number | null,
      hot: false,
      unit: t("kasaUnit"),
      from: false,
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
                <div className="flex flex-wrap items-baseline gap-x-3 sm:flex-nowrap">
                  <span className={`size-3 shrink-0 translate-y-[-1px] self-center rounded-full ${SWATCH[r.key] ?? SWATCH.BASIC}`} aria-hidden />
                  <span className="text-[1.25rem] font-semibold tracking-[-0.02em] text-ink">{r.name}</span>
                  {r.hot && <span className="whitespace-nowrap rounded-full bg-[#800020] px-2.5 py-0.5 text-[12.5px] font-semibold text-white">{t("popular")}</span>}
                  <span className="mx-1 hidden flex-1 translate-y-[-4px] border-b-2 border-dotted border-ink/15 sm:block" aria-hidden />
                  <span className="ml-auto whitespace-nowrap text-right sm:ml-0">
                    {r.list !== null && r.list > r.price && <s className="mr-2 text-[15px] tabular-nums text-muted">{num(r.list)}</s>}
                    {r.from && <span className="mr-1.5 text-[15px] text-muted">{t("from")}</span>}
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
