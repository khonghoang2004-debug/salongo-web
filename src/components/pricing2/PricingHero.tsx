import { getLocale, getTranslations } from "next-intl/server";
import { kasaPrice } from "@/lib/kasa";
import { SHOW_EET_PLANS } from "@/lib/plans-core";
import { HeroFx } from "@/components/landing/HeroFx";
import { splitTitle } from "@/components/landing/SectionHead";

/**
 * Đầu trang Bảng giá (gọn, 2026-12): chỉ tiêu đề + 3 nút nhảy nhanh. Các gói salon nằm ngay bên dưới
 * trên cùng nền đen, khách mở trang là thấy giá — không đoạn giải thích (owner: "vào thẳng bảng giá").
 */
export async function PricingHero() {
  const t = await getTranslations("pricing2.hero");
  const locale = await getLocale();
  const jumps = [
    { href: "#salon", label: t("salon"), price: t("salonPrice") },
    // Nhảy tới bảng "Chỉ EET" (tạm ẩn khi SHOW_EET_PLANS = false).
    ...(SHOW_EET_PLANS ? [{ href: "#eet", label: t("eet"), price: t("eetPrice") }] : []),
    { href: "#kasa", label: t("kasa"), price: t("kasaPrice", { kasa: kasaPrice(locale) }) },
  ];
  return (
    <section className="relative isolate overflow-hidden bg-[#0B0B0C] pb-2 pt-10 text-white lg:pt-16" aria-labelledby="pricing-title">
      {/* Đen + vàng gold như thẻ Premium; chảy liền xuống bảng gói (cùng nền đen) */}
      <HeroFx theme="black" motif="pricing" corners={["right"]} />
      <div className="x-wrap">
        <h1 id="pricing-title" className="x-display x-hero-title max-w-[48rem] text-white lg:!text-[clamp(2.9rem,1rem+3vw,4.4rem)]">
          {splitTitle(t("title"))}
        </h1>
        <p className="mt-4 max-w-[40rem] text-[1.0625rem] leading-relaxed text-white/75">{t("icoLead")}</p>
        <nav aria-label={t("jump")} className="mt-6">
          <ul className="flex flex-wrap gap-2">
            {jumps.map((j) => (
              <li key={j.href}>
                <a
                  href={j.href}
                  className="inline-flex min-h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-[14.5px] text-white/85 transition-colors hover:border-[#d4af37]/60 hover:text-white"
                >
                  {j.label}
                  <span className="tabular-nums text-[#e8c766]">{j.price}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
