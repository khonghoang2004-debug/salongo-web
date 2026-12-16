import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SHOTS, localizeSrc, type ShotId } from "@/lib/media";
import { SectionHead } from "./SectionHead";

/**
 * Trang chủ: lưới "bento" 7 ô, mỗi ô là tên tính năng + một góc ảnh chụp thật của app (không mô tả dài,
 * owner 2026-11-22: chỉ tiêu đề; chi tiết ở /tinh-nang).
 * Điện thoại: 2 cột, ô lớn chiếm cả hàng. Máy tính: 6 cột (4+2 / 2+2+2 / 3+3).
 */
type Tile = { key: string; shot: ShotId; kind: "desktop" | "phone"; span: string; tint: string };
const TILES: Tile[] = [
  { key: "calendar", shot: "calendar", kind: "desktop", span: "col-span-2 lg:col-span-4", tint: "bg-porcelain" },
  { key: "online", shot: "booking", kind: "phone", span: "col-span-1 lg:col-span-2", tint: "bg-porcelain" },
  { key: "checkout", shot: "checkout", kind: "phone", span: "col-span-1 lg:col-span-2", tint: "bg-porcelain" },
  { key: "thuchi", shot: "thuchi", kind: "phone", span: "col-span-1 lg:col-span-2", tint: "bg-porcelain" },
  { key: "customers", shot: "customers", kind: "phone", span: "col-span-1 lg:col-span-2", tint: "bg-porcelain" },
  { key: "payroll", shot: "payroll", kind: "desktop", span: "col-span-2 lg:col-span-3", tint: "bg-porcelain" },
  { key: "branches", shot: "branches", kind: "desktop", span: "col-span-2 lg:col-span-3", tint: "bg-porcelain" },
];

export async function FeatureGrid() {
  const t = await getTranslations("landing.features");
  const locale = await getLocale();
  return (
    <section className="x-section bg-white" aria-labelledby="features-title">
      <div className="x-wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead id="features-title" eyebrow={t("eyebrow")} title={t("title")} className="max-w-[44rem]" />
          <Link href="/tinh-nang" className="x-link shrink-0">
            {t("all")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <ul data-stagger className="mt-10 grid grid-cols-2 gap-3 sm:gap-4 lg:mt-14 lg:grid-cols-6 lg:gap-5">
          {TILES.map((tile) => {
            const s = SHOTS[tile.shot];
            const phone = tile.kind === "phone";
            return (
              <li
                key={tile.key}
                className={`relative flex flex-col overflow-hidden rounded-[22px] ring-1 ring-black/[0.05] ${tile.tint} ${tile.span}`}
              >
                <h3 className="px-4 pt-4 text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-ink sm:px-6 sm:pt-6 sm:text-[1.125rem]">
                  {t(`${tile.key}.title`)}
                </h3>
                {/* Ảnh hiện trọn vẹn (không cắt): máy tính rộng hết ô, điện thoại thu nhỏ giữa ô */}
                <div className={`mt-auto pt-4 sm:pt-5 ${phone ? "mx-auto w-[72%] pb-4 sm:w-[54%] sm:pb-6 lg:w-[62%]" : "px-4 pb-4 sm:px-6 sm:pb-6"}`}>
                  <img
                    src={localizeSrc(phone ? s.phone : s.desktop, locale)}
                    alt=""
                    width={phone ? s.pw : s.dw}
                    height={phone ? s.ph : s.dh}
                    loading="lazy"
                    decoding="async"
                    className={`block h-auto w-full ring-1 ring-black/[0.07] ${
                      phone
                        ? "rounded-[18px] shadow-[0_18px_40px_-24px_rgba(42,15,23,0.45)]"
                        : "rounded-[12px] shadow-[0_18px_40px_-24px_rgba(42,15,23,0.4)]"
                    }`}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
