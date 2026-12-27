"use client";

import { useState } from "react";
import type { ReactNode } from "react";
import { Check, CreditCard, Gift, Star, WalletCards } from "lucide-react";

export type NewItem = {
  key: "prepay" | "loyalty" | "vouchers" | "reviews";
  title: string;
  desc: string;
  points: string[];
  alt: string;
  /** Ảnh thật từ app; không có thì dùng `node` (hình vẽ bằng HTML). */
  img?: string;
  w?: number;
  h?: number;
  node?: ReactNode;
  pro?: string;
  steps?: string[];
};

const ICONS = { prepay: CreditCard, loyalty: WalletCards, vouchers: Gift, reviews: Star } as const;

/** Các tab tính năng mới: chữ (ý chính) bên trái, hình thật từ app bên phải. Hình hiện trọn, không cắt. */
export function WhatsNewTabs({ items, badge }: { items: NewItem[]; badge: string }) {
  const [active, setActive] = useState(items[0].key);
  const cur = items.find((i) => i.key === active)!;
  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:gap-14 [&>*]:min-w-0">
      <div className="lg:col-span-6">
        <div role="tablist" aria-label={badge} className="grid grid-cols-2 gap-2 rounded-[18px] sm:grid-cols-4 bg-porcelain p-1.5 ring-1 ring-black/[0.05]">
          {items.map((it) => {
            const Icon = ICONS[it.key];
            const on = it.key === active;
            return (
              <button
                key={it.key}
                type="button"
                role="tab"
                id={`new-tab-${it.key}`}
                aria-selected={on}
                aria-controls="new-panel"
                onClick={() => setActive(it.key)}
                className={`flex min-h-12 flex-col items-center justify-center gap-1.5 rounded-[13px] px-2 py-2.5 text-center text-[13.5px] font-semibold leading-tight transition-colors sm:flex-row sm:gap-2 sm:text-[15px] ${
                  on ? "bg-white text-ink shadow-[0_6px_18px_-10px_rgba(42,15,23,0.35)] ring-1 ring-black/[0.06]" : "text-ink/60 hover:text-ink"
                }`}
              >
                <Icon className={`size-[18px] shrink-0 ${on ? "text-brand-700" : ""}`} strokeWidth={1.75} aria-hidden />
                {it.title}
              </button>
            );
          })}
        </div>

        <div id="new-panel" role="tabpanel" aria-labelledby={`new-tab-${cur.key}`} className="mt-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <h3 className="text-[1.6rem] font-medium leading-tight tracking-[-0.02em] text-ink [font-family:var(--font-serif)]">{cur.title}</h3>
            <span className="rounded-full bg-ink px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">{badge}</span>
            {cur.pro && <span className="rounded-full px-2 py-0.5 text-[12px] font-medium text-muted ring-1 ring-line">{cur.pro}</span>}
          </div>
          <p className="mt-3 text-[1.0625rem] leading-relaxed text-ink/75">{cur.desc}</p>
          {cur.steps && (
            <ol className="mt-6 grid grid-cols-3 gap-2">
              {cur.steps.map((s, i) => (
                <li key={s} className="relative rounded-[14px] bg-porcelain px-3 py-3 text-[13.5px] font-medium leading-snug text-ink ring-1 ring-black/[0.05]">
                  <span className="mb-1.5 flex size-6 items-center justify-center rounded-full bg-brand-700 text-[12px] font-semibold text-white">{i + 1}</span>
                  {s}
                </li>
              ))}
            </ol>
          )}
          <ul className="mt-6 space-y-3.5">
            {cur.points.map((pt) => (
              <li key={pt} className="flex gap-3 text-[15.5px] leading-relaxed text-ink/80">
                <Check className="mt-1 size-4 shrink-0 text-brand-700" aria-hidden />
                {pt}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="lg:col-span-6">
        <div className="flex h-full min-h-[320px] items-center justify-center rounded-[24px] bg-porcelain p-5 ring-1 ring-black/[0.05] sm:p-8 lg:min-h-[560px]">
          {cur.node ? (
            <div key={cur.key}>{cur.node}</div>
          ) : (
            <img
              key={cur.key}
              src={cur.img}
              alt={cur.alt}
              width={cur.w}
              height={cur.h}
              loading="lazy"
              decoding="async"
              className={`block h-auto w-auto max-w-full object-contain ${
                cur.key === "loyalty" ? "max-h-[560px] rounded-[28px] shadow-[0_24px_60px_-30px_rgba(42,15,23,0.45)] ring-1 ring-black/[0.06] lg:max-h-[640px]" : "max-h-[520px] rounded-[16px] shadow-[0_24px_60px_-30px_rgba(42,15,23,0.45)] ring-1 ring-black/[0.06] lg:max-h-[600px]"
              }`}
            />
          )}
        </div>
      </div>
    </div>
  );
}
