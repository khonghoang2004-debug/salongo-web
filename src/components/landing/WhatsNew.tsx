import { getLocale, getTranslations } from "next-intl/server";
import { localizeSrc } from "@/lib/media";
import { PayCard } from "./PayCard";
import { SectionHead } from "./SectionHead";
import { WhatsNewTabs, type NewItem } from "./WhatsNewTabs";

/**
 * "Mới trong SalonGo" (owner 2026-12-16; thêm thanh toán online 2026-12-27): thẻ tích điểm, voucher quà tặng, đánh giá Google, mỗi cái một tab có ý chính
 * và một hình thật từ app, đúng ngôn ngữ (public/media/<lc>/): trang thẻ tích điểm phía khách trên điện thoại, email voucher, email mời đánh giá.
 * Đánh giá Google có thêm 3 bước (steps): khách làm xong, email tự gửi tối đó, 1 chạm sang Google.
 */
const IMGS = {
  // Thanh toán online khi đặt lịch (owner 2026-12-27): chưa có ảnh chụp app, dùng hình vẽ PayCard.
  prepay: { src: "", w: 0, h: 0, pro: false },
  loyalty: { src: "/media/loyalty-app.webp", w: 780, h: 1688, pro: false },
  vouchers: { src: "/media/voucher-email.webp", w: 1160, h: 1920, pro: true },
  reviews: { src: "/media/review-email.webp", w: 1160, h: 1200, pro: false },
} as const;

export async function WhatsNew() {
  const t = await getTranslations("landing.whatsNew");
  const locale = await getLocale();
  const items: NewItem[] = (Object.keys(IMGS) as (keyof typeof IMGS)[]).map((key) => ({
    key,
    title: t(`items.${key}.title`),
    desc: t(`items.${key}.desc`),
    points: t.raw(`items.${key}.points`) as string[],
    alt: t(`items.${key}.alt`),
    img: IMGS[key].src ? localizeSrc(IMGS[key].src, locale) : undefined,
    node: key === "prepay" ? <PayCard /> : undefined,
    w: IMGS[key].w,
    h: IMGS[key].h,
    pro: IMGS[key].pro ? t("pro") : undefined,
    steps: t.has(`items.${key}.steps`) ? (t.raw(`items.${key}.steps`) as string[]) : undefined,
  }));
  return (
    <section className="x-section bg-white" aria-labelledby="new-title">
      <div className="x-wrap">
        <SectionHead id="new-title" eyebrow={t("eyebrow")} title={t("title")} className="max-w-[40rem]" />
        <div className="mt-10 lg:mt-14">
          <WhatsNewTabs items={items} badge={t("badge")} />
        </div>
      </div>
    </section>
  );
}
