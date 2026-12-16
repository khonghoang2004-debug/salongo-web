import { getLocale, getTranslations } from "next-intl/server";
import { Gift, Star, WalletCards } from "lucide-react";
import { localizeSrc } from "@/lib/media";
import { SectionHead } from "./SectionHead";

/**
 * "Mới trong SalonGo" (owner 2026-12-16): thẻ tích điểm, voucher, đánh giá Google. Một hình duy nhất là thẻ tích điểm thật
 * chụp từ app (public/media/<lc>/loyalty-card.webp, đúng ngôn ngữ), còn lại là chữ + icon.
 */
const ITEMS = [
  { key: "loyalty", Icon: WalletCards },
  { key: "vouchers", Icon: Gift },
  { key: "reviews", Icon: Star },
] as const;

export async function WhatsNew() {
  const t = await getTranslations("landing.whatsNew");
  const locale = await getLocale();
  return (
    <section className="x-section bg-white" aria-labelledby="new-title">
      <div className="x-wrap grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14 [&>*]:min-w-0">
        <div className="lg:col-span-6">
          <SectionHead id="new-title" eyebrow={t("eyebrow")} title={t("title")} className="max-w-[34rem]" />
          <ul className="mt-9 divide-y divide-line border-y border-line">
            {ITEMS.map(({ key, Icon }) => (
              <li key={key} className="flex gap-4 py-5">
                <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-porcelain text-brand-700 ring-1 ring-black/[0.06]">
                  <Icon className="size-5" strokeWidth={1.75} aria-hidden />
                </span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2.5 text-[17px] font-semibold leading-snug tracking-[-0.01em] text-ink">
                    {t(`items.${key}.title`)}
                    <span className="rounded-full bg-ink px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] text-white">{t("badge")}</span>
                  </span>
                  <span className="mt-1.5 block text-[15.5px] leading-relaxed text-muted">{t(`items.${key}.desc`)}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-6">
          <img
            src={localizeSrc("/media/loyalty-card.webp", locale)}
            alt={t("cardAlt")}
            width={1002}
            height={648}
            loading="lazy"
            decoding="async"
            className="mx-auto block h-auto w-full max-w-[560px] mix-blend-multiply"
          />
        </div>
      </div>
    </section>
  );
}
