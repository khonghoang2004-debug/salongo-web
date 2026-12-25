import { getLocale, getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { eetDemoLink, mainDemoLink, renewLink, type BillingCycle } from "@/lib/app-links";
import { maxYearlyDiscount, PLAN_EXTRA_ICO_CZK, type SitePlan, type SitePlans } from "@/lib/plans";
import { UNLIMITED_ICOS } from "@/lib/plans-core";
import { PlanTable, type PlanRow, type PlanTableLabels } from "./PlanTable";
import { money } from "./format";

export const PLAN_NAMES = {
  DESK: "EET Solo",
  EET_MINI: "EET Mini",
  EET_TEAM: "EET Team",
  EET_PLUS: "EET Plus",
  EET_MAX: "EET Max",
  BASIC: "Basic",
  PRO: "Pro",
  PREMIUM: "Premium",
  PLATINUM: "Platinum",
} as const;

/**
 * Hai bảng giá (chủ chốt 25/12/2026):
 * - "Đầy đủ tính năng" (BASIC…PLATINUM): mọi gói có đủ tính năng, khác nhau ở số lượng (thẻ tích điểm, email xin
 *   đánh giá, sự kiện tích điểm, email marketing; app gửi qua `counts`). Trang đặt lịch theo giao diện riêng của tiệm
 *   chỉ từ Pro (app gửi `bookingPageDesign`).
 * - "Chỉ EET" (DESK = EET Solo, EET_MINI…EET_MAX): chỉ tính tiền, EET, doanh thu, voucher; 1 máy, không tài khoản thợ,
 *   chỉ bán theo năm. Danh sách tính năng này ghi tay ở đây, khớp với edition DESK trong app
 *   (salongo-production src/lib/access/edition.ts).
 */
/**
 * SalonGo fee per online payment at booking, by plan (mirror of salon-go src/lib/online-payments/prepay-core.ts
 * FEE_BPS_BY_PLAN, owner 2026-12-25): card fees included, minimum 15 Kč. EET plans have no online booking.
 */
const ONLINE_FEE_PCT: Record<string, number> = { BASIC: 8, PRO: 5, PREMIUM: 4.5, PLATINUM: 4 };
const ONLINE_FEE_MIN_KC = 15;
const EET_INCLUDED = ["pos", "eet", "revenue", "vouchers"] as const;
const EET_EXCLUDED = ["staffAccounts", "booking", "customers"] as const;

export async function SalonPlans({ data }: { data: SitePlans }) {
  const t = await getTranslations("pricing2.plans");
  const locale = await getLocale();
  const discount = maxYearlyDiscount(data);
  const n = (v: number) => money(locale, v);

  // Fee as the app sends it (GET /api/public/plans onlinePaymentFee); fallback table only when the app sent nothing.
  const onlineFeeLine = (p: SitePlan): PlanRow["lines"] => {
    const fee = p.onlineFee !== undefined ? p.onlineFee : ONLINE_FEE_PCT[p.code] != null ? { percent: ONLINE_FEE_PCT[p.code], minKc: ONLINE_FEE_MIN_KC } : null;
    return fee ? [{ text: t("onlineFee", { pct: fee.percent.toLocaleString(locale), min: fee.minKc }), ok: true }] : [];
  };

  const linesFor = (p: SitePlan): PlanRow["lines"] => {
    if (p.kind === "desk") {
      return [
        { text: p.icos >= UNLIMITED_ICOS ? t("eetIcosAll") : p.icos === 1 ? t("eetIcosOne") : t("eetIcos", { n: p.icos }), ok: true, strong: true },
        { text: t("eetOneMachine"), ok: true },
        ...EET_INCLUDED.map((k) => ({ text: t(`eetIncluded.${k}`), ok: true })),
        ...EET_EXCLUDED.map((k) => ({ text: t(`eetExcluded.${k}`), ok: false })),
      ];
    }
    const c = p.counts;
    return [
      { text: t("icos", { n: p.icos }), ok: true },
      { text: p.staff === null ? t("staffAll") : t("staff", { n: p.staff }), ok: true },
      { text: p.branches === null ? t("branchesAll") : t("branches", { n: p.branches }), ok: true },
      { text: t("staffAccounts"), ok: true },
      // Gói 2026-12: số email marketing / tháng của cả gói (mọi chi nhánh dùng chung), luôn là con số.
      { text: p.marketing > 0 ? t("marketingPerMonth", { n: n(p.marketing) }) : t("marketingNone"), ok: p.marketing > 0 },
      { text: c.loyaltyCards === null ? t("cardsAll") : t("cards", { n: c.loyaltyCards }), ok: c.loyaltyCards !== 0 },
      { text: c.loyaltyEvents === null ? t("eventsAll") : t("events", { n: c.loyaltyEvents }), ok: c.loyaltyEvents !== 0 },
      { text: c.reviewEmailsPerMonth === null ? t("reviewMailsAll") : t("reviewMails", { n: n(c.reviewEmailsPerMonth) }), ok: c.reviewEmailsPerMonth !== 0 },
      { text: t("bookingDesign"), ok: p.bookingPageDesign },
      ...onlineFeeLine(p),
    ];
  };

  const toRow = (p: SitePlan): PlanRow => {
    const name = PLAN_NAMES[p.code];
    return {
      code: p.code,
      name,
      // Số chi nhánh trong câu "dành cho ai" lấy từ gói (Admin → Gói); không giới hạn (null) thì bỏ câu có số.
      fit: p.kind === "desk" ? t("fitEet") : (p.code === "BASIC" ? 1 : p.branches) === null ? "" : t(`fit${p.code}`, { branches: p.branches ?? 0, staff: p.staff ?? 0 }),
      lines: linesFor(p),
      tag: p.code === "PREMIUM" || p.code === "PLATINUM" ? t(`tag${p.code}`) : null,
      monthly: p.monthly,
      listMonthly: p.listMonthly,
      monthlyDiscountPct: p.monthlyDiscountPct,
      yearly: p.yearly,
      yearlyOnly: p.yearlyOnly,
      yearlyDiscountPct: p.yearlyDiscountPct,
      // Savings of a term: against paying monthly for as long (yearly-only plans: against buying 1 year each year).
      terms: p.terms.map((x) => ({
        ...x,
        save: Math.round((p.yearlyOnly ? (p.yearly ?? 0) * x.years : p.monthly * 12 * x.years) - x.total),
      })),
      highlighted: p.highlighted,
      trialAria: t("trialAria", { plan: name }),
      renewAria: t("renewAria", { plan: name }),
      renewHref: Object.fromEntries(
        (["month", "year", ...p.terms.map((x) => `${x.years}y`)] as BillingCycle[]).map((c) => [c, renewLink(locale, p.code, c)])
      ) as Partial<Record<BillingCycle, string>>,
    };
  };

  const fullRows = data.plans.filter((p) => p.kind === "salon").map(toRow);
  const eetRows = data.plans.filter((p) => p.kind === "desk").map(toRow);
  const labels: PlanTableLabels = {
    cycle: t("cycle"),
    month: t("month"),
    year: t("year"),
    yearBadge: discount ? `−${n(discount)}%` : "",
    perMonth: t("perMonth"),
    billedYearly: t.raw("billedYearly") as string,
    orYearly: t.raw("orYearly") as string,
    monthOnly: t("monthOnly"),
    perYear: t("perYear"),
    yearOnly: t("yearOnly"),
    saveYear: t.raw("saveYear") as string,
    switchYear: t.raw("switchYear") as string,
    monthShort: t("monthShort"),
    yearShort: t("yearShort"),
    popular: t("popular"),
    trial: t("trial"),
    renew: t("renew"),
    termYears: t.raw("termYears") as string,
    termSave: t.raw("termSave") as string,
    termBilled: t.raw("termBilled") as string,
  };

  const full = (
    <>
      <PlanTable rows={fullRows} locale={locale} signupHref={mainDemoLink(locale)} labels={labels} />
      <p className="mt-6 text-[15.5px] text-white/85">
        {t.rich("extraIco", {
          price: n(PLAN_EXTRA_ICO_CZK),
          b: (chunks) => <strong className="font-semibold text-[#e8c766]">{chunks}</strong>,
        })}
      </p>
      <div className="mt-10 grid gap-4 border-t border-white/10 pt-8 lg:grid-cols-12">
        <h3 className="text-[15px] font-semibold text-white lg:col-span-3">{t("includedTitle")}</h3>
        <ul className="flex flex-wrap gap-x-6 gap-y-2.5 lg:col-span-9">
          {(t.raw("included") as string[]).map((f) => (
            <li key={f} className="flex items-center gap-2 text-[15px] text-white/80">
              <Check className="size-4 shrink-0 text-emerald-400" strokeWidth={2.75} aria-hidden />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </>
  );

  const eet = (
    <div id="eet" className="scroll-mt-24">
      <p className="text-[15.5px] text-white/85">{t("eetLead")}</p>
      <PlanTable rows={eetRows} locale={locale} signupHref={eetDemoLink(locale)} labels={labels} />
      <p className="mt-6 text-[15px] text-white/70">{t("eetNote")}</p>
    </div>
  );

  return (
    <section id="salon" className="relative isolate scroll-mt-20 overflow-hidden bg-[#0B0B0C] pb-14 pt-6 text-white lg:pb-20" aria-labelledby="salon-title">
      {/* Wider than the site's x-wrap: five cards need the room, less empty margin (owner 2026-12-16) */}
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8">
        {/* Tiêu đề phần chỉ cho trình đọc màn hình: trang mở ra là thẻ gói */}
        <h2 id="salon-title" className="sr-only">{t("title")}</h2>
        {/* Owner 25/12/2026: both price lists on the page, EET only right under the full plans (no tab to click). */}
        <h3 className="mb-5 text-[1.35rem] font-semibold tracking-[-0.02em] text-white">{t("tabFull")}</h3>
        {full}
        {eetRows.length > 0 ? (
          <div className="mt-14 border-t border-white/10 pt-10">
            <h3 className="text-[1.35rem] font-semibold tracking-[-0.02em] text-white">{t("tabEet")}</h3>
            <div className="mt-2">{eet}</div>
          </div>
        ) : null}

        <p className="mt-8 text-[14px] text-white/55">
          {t("note")}{" "}
          <Link href="/terms" className="underline decoration-white/30 underline-offset-4 hover:text-white">
            {t("terms")}
          </Link>
        </p>
      </div>
    </section>
  );
}
