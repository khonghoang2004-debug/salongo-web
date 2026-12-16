import { getTranslations } from "next-intl/server";
import { Headset, MonitorSmartphone, ReceiptText, ShieldCheck } from "lucide-react";

/**
 * Dải "Vì sao chọn SalonGo" ngay dưới đầu trang (thay dải thiết bị cũ): 4 ô icon + một câu, không ảnh.
 * Chỉ ghi điều đúng: hỗ trợ VI/CS trong 24 giờ, EET 2.0 trong mọi gói, máy chủ Frankfurt (GDPR), app trên mọi máy.
 */
const ITEMS = [
  { key: "support", Icon: Headset },
  { key: "eet", Icon: ReceiptText },
  { key: "data", Icon: ShieldCheck },
  { key: "devices", Icon: MonitorSmartphone },
] as const;

export async function WhyBand() {
  const t = await getTranslations("landing.why");
  return (
    <section aria-label={t("label")} className="border-b border-line bg-white">
      <ul className="x-wrap grid grid-cols-1 gap-x-8 gap-y-6 py-9 sm:grid-cols-2 lg:grid-cols-4 lg:py-12">
        {ITEMS.map(({ key, Icon }) => (
          <li key={key} className="flex gap-4">
            <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-porcelain text-brand-700 ring-1 ring-black/[0.06]">
              <Icon className="size-5" strokeWidth={1.75} aria-hidden />
            </span>
            <span className="min-w-0">
              <span className="block text-[16px] font-semibold leading-snug tracking-[-0.01em] text-ink">{t(`items.${key}.title`)}</span>
              <span className="mt-1 block text-[14.5px] leading-snug text-muted">{t(`items.${key}.desc`)}</span>
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
