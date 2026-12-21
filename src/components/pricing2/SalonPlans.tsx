import { getLocale, getTranslations } from "next-intl/server";
import { Check } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SIGNUP_URL, appLink, renewLink, type BillingCycle } from "@/lib/app-links";
import { maxYearlyDiscount, PLAN_EXTRA_ICO_CZK, type SitePlans } from "@/lib/plans";
import { PlanTable, type PlanRow } from "./PlanTable";
import { money } from "./format";

export const PLAN_NAMES = { DESK: "Studio", BASIC: "Basic", PRO: "Pro", PREMIUM: "Premium", PLATINUM: "Platinum" } as const;

/** Các gói salon (giá, giới hạn, email marketing / tháng từ app qua getPlans) + một dòng "gói nào cũng có". */
/**
 * Gói có các tính năng Pro. App khoá chúng cho Basic và Studio (DESK), mỗi cái một chỗ trong salongo-production:
 * thẻ tích điểm src/server/membership/plan-gate.ts, đánh giá + trang đặt lịch src/features/booking-page/plan.ts.
 * Bán voucher và gửi hoá đơn qua email mở cho mọi gói (chủ chốt 21/12/2026: tính năng giúp tiệm kiếm tiền),
 * nên nằm trong "Gói nào cũng có".
 * App không gửi các quyền này qua /api/public/plans nên phải sửa tay ở đây khi app đổi.
 */
const PRO_FEATURE_PLANS: readonly string[] = ["PRO", "PREMIUM", "PLATINUM"];
const PRO_FEATURES = ["loyalty", "reviews", "bookingPage"] as const;

export async function SalonPlans({ data }: { data: SitePlans }) {
  const t = await getTranslations("pricing2.plans");
  const locale = await getLocale();
  const discount = maxYearlyDiscount(data);

  const rows: PlanRow[] = data.plans.map((p) => {
    const name = PLAN_NAMES[p.code];
    const pro = PRO_FEATURE_PLANS.includes(p.code);
    return {
      code: p.code,
      name,
      // Số chi nhánh / thợ trong câu "dành cho ai" lấy từ gói (Admin → Gói), không ghi cứng trong chữ.
      // Không giới hạn (null) thì bỏ câu có số, để không hiện "tới 0".
      fit: (p.code === "DESK" ? p.staff : p.code === "BASIC" ? 1 : p.branches) === null ? "" : t(`fit${p.code}`, { branches: p.branches ?? 0, staff: p.staff ?? 0 }),
      icos: t("icos", { n: p.icos }),
      staff: p.staff === null ? t("staffAll") : t("staff", { n: p.staff }),
      branches: p.branches === null ? t("branchesAll") : t("branches", { n: p.branches }),
      // Gói 2026-12: số email marketing / tháng của cả gói (mọi chi nhánh dùng chung), luôn là con số.
      marketing: p.marketing > 0 ? t("marketingPerMonth", { n: money(locale, p.marketing) }) : t("marketingNone"),
      hasMarketing: p.marketing > 0,
      proFeatures: PRO_FEATURES.map((k) => ({ text: t(`proFeatures.${k}`), ok: pro })),
      tag: p.code === "PREMIUM" || p.code === "PLATINUM" ? t(`tag${p.code}`) : null,
      monthly: p.monthly,
      listMonthly: p.listMonthly,
      monthlyDiscountPct: p.monthlyDiscountPct,
      yearly: p.yearly,
      yearlyOnly: p.yearlyOnly,
      yearlyDiscountPct: p.yearlyDiscountPct,
      // Savings of a term: against paying monthly for as long (Studio: against buying 1 year each year).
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
  });

  return (
    <section id="salon" className="relative isolate scroll-mt-20 overflow-hidden bg-[#0B0B0C] pb-14 pt-6 text-white lg:pb-20" aria-labelledby="salon-title">
      {/* Wider than the site's x-wrap: five cards need the room, less empty margin (owner 2026-12-16) */}
      <div className="mx-auto w-full max-w-[1520px] px-4 sm:px-6 lg:px-8">
        {/* Tiêu đề phần chỉ cho trình đọc màn hình: trang mở ra là thẻ gói */}
        <h2 id="salon-title" className="sr-only">{t("title")}</h2>
        <div>
          <PlanTable
            rows={rows}
            locale={locale}
            signupHref={appLink(SIGNUP_URL, locale)}
            labels={{
              cycle: t("cycle"),
              month: t("month"),
              year: t("year"),
              yearBadge: discount ? `−${money(locale, discount)}%` : "",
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
            }}
          />
        </div>

        <p className="mt-6 text-[15.5px] text-white/85">
          {t.rich("extraIco", {
            price: money(locale, PLAN_EXTRA_ICO_CZK),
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
