import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SIGNUP_URL, appLink } from "@/lib/app-links";
import { DesktopShot, PhoneShot } from "./Shots";
import { DownloadBadges } from "@/components/site/DownloadBadges";
import { splitTitle } from "./SectionHead";
import { GoldRule } from "@/components/site/Decor";
import { HeroFx } from "./HeroFx";

/**
 * Hero trang chủ (bản premium 2026-12: nền đỏ đô đậm, tổ ong + vệt sáng, xem HeroFx): chữ ở trên, ảnh app lớn ở dưới như Linear/Stripe.
 * Điện thoại: chữ canh trái, nút rộng hết hàng, ảnh máy tính + iPhone chồng lên nhau. Máy tính: tiêu đề trái, câu dẫn + nút phải, ảnh tràn rộng.
 */
export async function LandingHero() {
  const t = await getTranslations("landing.hero");
  const nav = await getTranslations("site.nav");
  const locale = await getLocale();
  return (
    <section className="relative isolate overflow-hidden bg-[#22000a] text-white" aria-labelledby="hero-h1">
      <HeroFx />
      <div className="x-wrap relative pt-10 sm:pt-16 lg:pt-20">
        {/* Bố cục kiểu tạp chí: trái là nhãn + tiêu đề lớn, phải là một câu + nút. Điện thoại: xếp dọc, canh trái. */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            {/* SEO: H1 là dòng nhãn có từ khoá (phần mềm quản lý tiệm nail / salon); câu lớn chỉ là khẩu hiệu nên để <p> */}
            <h1 id="hero-h1" className="flex items-center gap-3 text-[12.5px] font-semibold uppercase tracking-[0.2em] text-[#e8c766]">
              <GoldRule className="w-10 shrink-0" />
              {t("eyebrow")}
            </h1>
            <p id="hero-title" className="x-display x-hero-title mt-6 text-white lg:!text-[clamp(3.6rem,1.8rem+3.6vw,5.6rem)]">
              {splitTitle(t("title"))}
            </p>
          </div>
          <div className="lg:col-span-5 lg:pb-3">
            <p className="max-w-[30rem] text-[1.0625rem] leading-relaxed text-white/75 sm:text-[1.125rem]">{t("lead")}</p>
            <div data-cta className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap xl:flex-nowrap">
              <a href={appLink(SIGNUP_URL, locale)} className="x-btn-onDark metal-sheen !min-h-[54px] !px-6 text-base shadow-[0_12px_34px_-12px_rgba(0,0,0,0.6)]" data-shine="on">
                {t("cta")}
                <ArrowRight className="size-[18px]" aria-hidden />
              </a>
              <Link href="/bang-gia" className="x-btn-ghostDark !min-h-[54px] !px-6 text-base">
                {t("secondary")}
              </Link>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
              <Link
                href="/eet-2-0"
                className="inline-flex max-w-full items-center gap-2 text-[13.5px] text-white/70 transition-colors hover:text-white"
              >
                <span className="shrink-0 whitespace-nowrap rounded-full border border-[#d4af37]/50 px-2 py-0.5 text-[11.5px] font-semibold tracking-wide text-[#e8c766]">EET 2.0</span>
                <span className="truncate">{t("eet")}</span>
                <ArrowRight className="size-3.5 shrink-0 text-white/40" aria-hidden />
              </Link>
            </div>
            <DownloadBadges
              tone="dark"
              compact
              className="mt-4"
              labels={{ mac: nav("mac"), win: nav("windows"), ios: nav("appStoreShort") }}
            />
          </div>
        </div>

        <div className="relative mx-auto mt-12 max-w-[1120px] pb-10 sm:mt-16 lg:mt-20 lg:pb-20">
          {/* Nửa dưới ảnh app nằm trên nền trắng: hero đỏ đô "đổ" xuống phần tiếp theo */}
          <div className="absolute bottom-0 left-1/2 top-[52%] w-screen -translate-x-1/2 bg-white" aria-hidden />
          <div className="relative pr-[18%] sm:pr-[14%]">
            <DesktopShot id="calendar" alt={t("altDesktop")} priority className="x-hero-desktop" />
          </div>
          <PhoneShot
            id="overview"
            alt={t("altPhone")}
            priority
            className="x-hero-phone absolute bottom-4 right-0 w-[34%] max-w-[250px] sm:bottom-6 sm:w-[24%] lg:bottom-10"
          />
        </div>
      </div>
    </section>
  );
}
