"use client";

import { useEffect, useRef, useState } from "react";
import { Building2, Check, PiggyBank, TrendingUp, X } from "lucide-react";
import type { BillingCycle, PlanCode } from "@/lib/app-links";
import { money, withTotal } from "./format";

export type PlanRow = {
  code: PlanCode;
  name: string;
  fit: string;
  staff: string;
  branches: string;
  /** "Tối đa N IČO cho tiệm" (Basic 2, Pro 6, Premium 10, Platinum 20). */
  icos: string;
  /** Email marketing per month for the whole plan (from the app's plan row): Basic none, Pro 300, Premium 1 500, Platinum 10 000. */
  marketing: string;
  /** false = gói không có email marketing (Basic): dòng đó hiện dấu X đỏ thay vì dấu tích xanh. */
  hasMarketing: boolean;
  /** "Thẻ tích điểm" / "Không có thẻ tích điểm". */
  loyalty: string;
  /** Thẻ tích điểm chỉ có từ gói Pro (app: LOYALTY_MIN_PLAN, chủ chốt 19/12/2026); Basic và Studio hiện X đỏ. */
  hasLoyalty: boolean;
  /** Nhãn trên dải màu (Mở rộng / Chuỗi salon, owner 2026-12-04) (Premium, Platinum; owner 2026-12-04); null = không có. */
  tag: string | null;
  monthly: number;
  listMonthly: number | null;
  monthlyDiscountPct: number | null;
  yearly: number | null;
  /** Studio: chỉ bán theo năm, giá hiện là tổng năm, link luôn là kỳ năm. */
  yearlyOnly?: boolean;
  /** −X% khi trả theo năm (từ app); null = không giảm */
  yearlyDiscountPct?: number | null;
  /** Trả trước 2 / 3 năm (tổng cả kỳ, % giảm) từ app; [] = không có. */
  terms?: Array<{ years: number; total: number; discountPct: number; save: number }>;
  highlighted: boolean;
  trialAria: string;
  renewAria: string;
  /** Link Gia hạn cho từng kỳ (tạo sẵn ở server bằng renewLink) */
  renewHref: Partial<Record<BillingCycle, string>>;
};

export type PlanTableLabels = {
  cycle: string;
  month: string;
  year: string;
  yearBadge: string;
  perMonth: string;
  billedYearly: string;
  orYearly: string;
  monthOnly: string;
  /** "Kč/năm" */
  perYear: string;
  /** "Chỉ trả theo năm" */
  yearOnly: string;
  /** "Tiết kiệm {total} Kč mỗi năm" (thẻ đang xem giá năm) */
  saveYear: string;
  /** "Trả theo năm, tiết kiệm {total} Kč" (thẻ đang xem giá tháng; bấm để đổi sang năm) */
  switchYear: string;
  /** Nút nhỏ trên từng thẻ: "Tháng" / "Năm" */
  monthShort: string;
  yearShort: string;
  popular: string;
  trial: string;
  renew: string;
  /** "{n} năm" — {n} được thay ở client */
  termYears: string;
  /** "Tiết kiệm {total} Kč" */
  termSave: string;
  /** "{total} Kč trả cho {n}" ({n} = termYears) */
  termBilled: string;
};

/**
 * Màu từng gói giống trang Gói trong app (plan-compare-table / subscription-pricing): dải màu như thẻ ngân hàng
 * giữ tên + giá, thân thẻ trắng. Basic xám đá, Pro đỏ rượu, Premium đen + vàng gold, Platinum tím platinum ánh kim.
 * Gói mới chưa có màu riêng dùng màu Basic.
 */
type Tier = { band: string; title: string; price: string; sub: string; frame: string; cta: string; badge: string; metal: boolean };
const TIERS: Record<string, Tier> = {
  DESK: {
    band: "bg-[linear-gradient(135deg,#0b2e2b_0%,#0f3d3a_55%,#2f8f83_100%)]",
    title: "text-white",
    price: "text-white",
    sub: "text-white/75",
    frame: "ring-1 ring-black/[0.06]",
    cta: "x-btn bg-[#0f3d3a] text-white hover:bg-[#0b2e2b]",
    badge: "bg-white text-ink",
    metal: false,
  },
  BASIC: {
    band: "bg-[linear-gradient(135deg,#1f2937_0%,#4b5563_55%,#9ca3af_100%)]",
    title: "text-white",
    price: "text-white",
    sub: "text-white/75",
    frame: "ring-1 ring-black/[0.06]",
    cta: "x-btn bg-[#1f2937] text-white hover:bg-[#111827]",
    badge: "bg-white text-ink",
    metal: false,
  },
  PRO: {
    band: "bg-[linear-gradient(135deg,#3d0414_0%,#800020_55%,#b0284f_100%)]",
    title: "text-white",
    price: "text-white",
    sub: "text-white/75",
    frame: "ring-1 ring-black/[0.06]",
    cta: "x-btn-primary",
    // Trắng chữ đỏ rượu: khác tag vàng của Premium (owner 2026-12-04)
    badge: "bg-white text-[#800020] shadow-[0_6px_16px_-8px_rgba(0,0,0,0.6)]",
    metal: false,
  },
  PREMIUM: {
    band: "bg-[linear-gradient(135deg,#050505_0%,#1a1a1a_55%,#2e2a24_100%)]",
    title: "metal-gold-text",
    price: "metal-gold-text",
    sub: "text-[#e8dcb5]/80",
    frame: "ring-[1.5px] ring-[#d4af37] shadow-[0_24px_48px_-30px_rgba(120,90,30,0.7)]",
    cta: "x-btn metal-gold-fill metal-sheen text-[#1a1306] hover:brightness-105",
    badge: "metal-gold-fill text-[#1a1306]",
    metal: true,
  },
  PLATINUM: {
    band: "bg-[linear-gradient(135deg,#0e0418_0%,#2a0c4e_50%,#4c1d95_100%)]",
    title: "metal-platinum-text",
    price: "metal-platinum-text",
    sub: "text-[#ddd6fe]/80",
    frame: "ring-[1.5px] ring-[#a78bfa] shadow-[0_24px_48px_-28px_rgba(76,29,149,0.75)]",
    cta: "x-btn metal-platinum-fill metal-sheen text-[#1e0a3c] hover:brightness-105",
    badge: "metal-platinum-fill text-[#1e0a3c]",
    metal: true,
  },
};
const tierOf = (code: string) => TIERS[code] ?? TIERS.BASIC;

/** Vệt sáng lướt một lần khi thẻ kim loại hiện ra (không lặp; tắt khi máy bật giảm chuyển động, xem globals.css). */
function useShineOnce<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          e.target.querySelectorAll<HTMLElement>(".metal-sheen").forEach((x) => (x.dataset.shine = "on"));
          io.unobserve(e.target);
        }
      },
      { threshold: 0.45 },
    );
    el.querySelectorAll("[data-metal]").forEach((x) => io.observe(x));
    return () => io.disconnect();
  }, []);
  return ref;
}

/**
 * Các gói salon dạng thẻ, đặt trên nền tối của mục Bảng giá. Điện thoại: thẻ xếp dọc; máy tính bảng 2 cột; máy tính 4 cột.
 * Nút Theo tháng / Theo năm đổi giá hiển thị và đổi luôn kỳ hạn trên link Gia hạn.
 */
export function PlanTable({ rows, labels, locale, signupHref }: { rows: PlanRow[]; labels: PlanTableLabels; locale: string; signupHref: string }) {
  // Mặc định hiện giá năm để khách thấy ngay phần tiết kiệm (owner 2026-12-15: "muốn mua năm hơn").
  const [cycle, setCycleAll] = useState<BillingCycle>("year");
  // Mỗi thẻ có nút Tháng/Năm riêng; nút chung ở trên đặt lại tất cả thẻ.
  const [own, setOwn] = useState<Partial<Record<string, BillingCycle>>>({});
  const setCycle = (c: BillingCycle) => {
    setCycleAll(c);
    setOwn({});
  };
  const anyYearly = rows.some((r) => r.yearly !== null);
  const listRef = useShineOnce<HTMLUListElement>();
  // 5 thẻ (Studio + 4 gói salon) trên một hàng ở màn rộng: giá nhỏ hơn một chút để không xuống dòng.
  const five = rows.length >= 5;

  return (
    <div>
      {anyYearly && (
        <div role="radiogroup" aria-label={labels.cycle} className="inline-flex rounded-full border border-white/15 bg-white/[0.06] p-1">
          {(["month", "year"] as const).map((c) => (
            <button
              key={c}
              type="button"
              role="radio"
              aria-checked={cycle === c}
              onClick={() => setCycle(c)}
              className={`inline-flex min-h-11 items-center gap-2 rounded-full px-5 text-[15px] font-medium transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                cycle === c ? "bg-white text-ink" : "text-white/75 hover:text-white"
              }`}
            >
              {c === "month" ? labels.month : labels.year}
              {c === "year" && labels.yearBadge && (
                <span className="metal-gold-fill rounded-full px-2 py-0.5 text-[12.5px] font-semibold tabular-nums text-[#1a1306]">{labels.yearBadge}</span>
              )}
            </button>
          ))}
        </div>
      )}

      <ul ref={listRef} className={`mt-10 grid gap-x-4 gap-y-9 sm:grid-cols-2 ${rows.length >= 5 ? "lg:grid-cols-3 xl:grid-cols-5" : rows.length >= 4 ? "xl:grid-cols-4" : "lg:grid-cols-3"}`}>
        {rows.map((r) => {
          const tier = tierOf(r.code);
          const yearOnly = !!r.yearlyOnly && r.yearly !== null;
          const canSwitch = !yearOnly && r.yearly !== null;
          const terms = r.terms ?? [];
          const picked = own[r.code] ?? cycle;
          // A term card choice ("2y"/"3y") only when this plan sells that term; else the shared Tháng/Năm switch.
          const term = terms.find((x) => `${x.years}y` === picked) ?? null;
          const cardCycle = term ? "year" : picked;
          const yearOn = yearOnly || (cardCycle === "year" && r.yearly !== null);
          // Card switch: Tháng / Năm / 2 năm / 3 năm (Studio: Năm / 2 năm / 3 năm). Only the picked one shows its price
          // and saving (owner 2026-12-17: no list of every term).
          const options: BillingCycle[] = [...(canSwitch ? (["month", "year"] as const) : yearOnly && terms.length > 0 ? (["year"] as const) : []), ...terms.map((x) => `${x.years}y` as BillingCycle)];
          // Số tiền tiết kiệm một năm so với trả tháng (làm tròn Kč); chỉ hiện khi thật sự rẻ hơn.
          const saving = canSwitch ? Math.round(r.monthly * 12 - r.yearly!) : 0;
          const termSave = term ? term.save : 0;
          const shown = term ? (yearOnly ? term.total / term.years : term.total / (12 * term.years)) : yearOnly ? r.yearly! : yearOn ? r.yearly! / 12 : r.monthly;
          const effectiveCycle: BillingCycle = term ? (`${term.years}y` as BillingCycle) : yearOn ? "year" : "month";
          const termLabel = (y: number) => labels.termYears.replace("{n}", String(y));
          return (
            <li key={r.code} id={`plan-${r.code.toLowerCase()}`} data-tier={r.code.toLowerCase()} {...(tier.metal ? { "data-metal": "" } : {})} className={`relative flex min-w-0 scroll-mt-24 flex-col rounded-[20px] bg-white transition-shadow target:shadow-[0_0_0_3px_#e8c766,0_24px_60px_-20px_rgba(212,175,55,0.55)] ${tier.frame}`}>
                            {/* Tag on the top-right corner, half over the card edge, so every card's rows line up (owner 2026-12-16) */}
              {r.highlighted ? (
                <span className={`absolute -top-3.5 right-5 z-10 inline-flex h-7 items-center rounded-full px-3 text-[12.5px] font-semibold shadow-[0_6px_16px_-8px_rgba(0,0,0,0.6)] ${tier.badge}`}>{labels.popular}</span>
              ) : r.tag ? (
                <span className={`absolute -top-3.5 right-5 z-10 inline-flex h-7 items-center gap-1 rounded-full px-3 text-[12.5px] font-semibold shadow-[0_6px_16px_-8px_rgba(0,0,0,0.6)] ${tier.badge}`}>
                  {r.code === "PLATINUM" ? <Building2 className="size-3.5" strokeWidth={2.5} aria-hidden /> : <TrendingUp className="size-3.5" strokeWidth={2.5} aria-hidden />}
                  {r.tag}
                </span>
              ) : null}
<div className={`relative overflow-hidden rounded-t-[inherit] px-6 pb-6 pt-6 ${five ? "xl:px-5" : ""} ${tier.band} ${tier.metal ? "metal-sheen" : ""}`}>
                <h3 className={`text-[1.55rem] font-semibold leading-tight tracking-[-0.02em] ${tier.title}`}>{r.name}</h3>
                <p className={`mt-1 text-[14.5px] sm:min-h-[2lh] ${tier.sub}`}>{r.fit}</p>
                {options.length > 1 && (
                  // Segments in one row, label over its −% (like the app's phone switch), so 4 choices never wrap.
                  <div
                    role="radiogroup"
                    aria-label={`${labels.cycle}: ${r.name}`}
                    className="mt-4 grid w-full rounded-2xl bg-black/25 p-0.5 ring-1 ring-white/15"
                    style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}
                  >
                    {options.map((c) => {
                      const on = c === effectiveCycle;
                      const t = terms.find((x) => `${x.years}y` === c);
                      const pct = t ? t.discountPct : c === "year" ? r.yearlyDiscountPct ?? 0 : 0;
                      return (
                        <button
                          key={c}
                          type="button"
                          role="radio"
                          aria-checked={on}
                          onClick={() => setOwn((o) => ({ ...o, [r.code]: c }))}
                          className={`flex min-h-11 flex-col items-center justify-center rounded-[14px] px-1 leading-tight transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                            on ? "bg-white text-ink" : "text-white/80 hover:text-white"
                          }`}
                        >
                          <span className="whitespace-nowrap text-[13px] font-semibold">{c === "month" ? labels.monthShort : t ? termLabel(t.years) : labels.yearShort}</span>
                          {pct > 0 ? (
                            <span className={`text-[11.5px] font-bold tabular-nums ${on ? "text-emerald-600" : "text-emerald-400"}`}>−{pct}%</span>
                          ) : null}
                        </button>
                      );
                    })}
                  </div>
                )}
                <p className={`mt-6 flex flex-wrap items-baseline gap-x-2 ${five ? "xl:flex-nowrap xl:gap-x-1.5" : ""}`} aria-live="polite">
                  {!yearOn && r.listMonthly !== null && <s className={`text-[1.05rem] tabular-nums ${five ? "xl:text-[0.95rem]" : ""} ${tier.sub}`}>{money(locale, r.listMonthly)}</s>}
                  {/* Giá năm: gạch giá tháng gốc bên cạnh để thấy rẻ hơn */}
                  {term && yearOnly && termSave >= 1 && <s className={`text-[1.05rem] tabular-nums ${five ? "xl:text-[0.95rem]" : ""} ${tier.sub}`}>{money(locale, r.yearly!)}</s>}
                  {yearOn && !yearOnly && (term ? termSave >= 1 : saving > 0) && <s className={`text-[1.05rem] tabular-nums ${five ? "xl:text-[0.95rem]" : ""} ${tier.sub}`}>{money(locale, r.monthly)}</s>}
                  <span className={`text-[2.6rem] font-semibold leading-none tracking-[-0.04em] tabular-nums ${five ? "xl:text-[1.8rem]" : ""} ${tier.price}`}>{money(locale, shown, yearOn || term ? 0 : 2)}</span>
                  <span className={`text-[14px] ${five ? "xl:text-[13px]" : ""} ${tier.sub}`}>{yearOnly ? labels.perYear : labels.perMonth}</span>
                </p>
                <p className={`mt-2 min-h-[1.25rem] text-[13.5px] tabular-nums ${tier.sub}`}>
                  {term
                    ? withTotal(labels.termBilled, money(locale, term.total, 0)).replace("{n}", termLabel(term.years))
                    : yearOnly
                    ? labels.yearOnly
                    : yearOn
                    ? withTotal(labels.billedYearly, money(locale, r.yearly!))
                    : r.yearly !== null
                      ? withTotal(labels.orYearly, money(locale, r.yearly))
                      : labels.monthOnly}
                  {!yearOn && r.monthlyDiscountPct !== null && ` · −${r.monthlyDiscountPct}%`}
                </p>
                {/* Saving only on Năm; on Tháng no "switch to yearly" pill (owner 2026-12-16) */}
                {term && termSave >= 1 && (
                    <p className={`mt-3 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-500 px-3 py-1 text-[13px] font-semibold ${five ? "xl:gap-1 xl:px-2.5 xl:text-[12px]" : ""} tabular-nums text-white shadow-[0_6px_16px_-8px_rgba(0,0,0,0.6)]`}>
                      <PiggyBank className="size-4 shrink-0" strokeWidth={2.25} aria-hidden />
                      {withTotal(labels.termSave, money(locale, termSave, 0))}
                    </p>
                )}
                {!term && saving > 0 && yearOn && (
                    <p className={`mt-3 inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-emerald-500 px-3 py-1 text-[13px] font-semibold ${five ? "xl:gap-1 xl:px-2.5 xl:text-[12px]" : ""} tabular-nums text-white shadow-[0_6px_16px_-8px_rgba(0,0,0,0.6)]`}>
                      <PiggyBank className="size-4 shrink-0" strokeWidth={2.25} aria-hidden />
                      {withTotal(labels.saveYear, money(locale, saving, 0))}
                    </p>
                )}
              </div>

              <div className={`flex flex-1 flex-col px-6 pb-6 pt-5 ${five ? "xl:px-5" : ""}`}>
                <ul className="space-y-2.5 text-[15px] leading-snug text-ink/85">
                  {/* Dấu tích xanh = gói có, X đỏ = gói không có (owner 2026-12-04) */}
                  {[
                    { text: r.icos, ok: true },
                    { text: r.staff, ok: true },
                    { text: r.branches, ok: true },
                    { text: r.marketing, ok: r.hasMarketing },
                    { text: r.loyalty, ok: r.hasLoyalty },
                  ].map((line) => (
                    <li key={line.text} className={`flex gap-2.5 ${line.ok ? "" : "text-ink/55"}`}>
                      {line.ok ? (
                        <Check className="mt-0.5 size-4 shrink-0 text-emerald-600" strokeWidth={2.75} aria-hidden />
                      ) : (
                        <X className="mt-0.5 size-4 shrink-0 text-red-600" strokeWidth={2.75} aria-hidden />
                      )}
                      {line.text}
                    </li>
                  ))}
                </ul>
                {/* Gia hạn là nút chính (khách đang dùng); Dùng thử nhỏ hơn bên dưới */}
                <div className="mt-auto flex flex-col gap-2 pt-6">
                  <a href={r.renewHref[effectiveCycle] ?? r.renewHref.year ?? r.renewHref.month} aria-label={r.renewAria} className={`${tier.cta} w-full`}>
                    {labels.renew}
                  </a>
                  <a href={signupHref} aria-label={r.trialAria} className="inline-flex min-h-10 items-center justify-center rounded-full border border-line px-4 text-[14px] font-medium text-ink/75 transition-colors hover:border-ink/30 hover:text-ink">
                    {labels.trial}
                  </a>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
