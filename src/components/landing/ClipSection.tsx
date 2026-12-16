import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { clipsFor } from "@/lib/clips";
import { SectionHead } from "./SectionHead";
import { ClipReel, type ClipItem } from "./ClipReel";
import { Honeycomb } from "@/components/site/Decor";

/**
 * Tính năng trên trang chủ (owner 2026-12-16: bớt ảnh): một khung video, các tab là tính năng (thay lưới 7 ảnh + mục video riêng).
 * Tab đầu là khách tự đặt lịch, để không lặp ảnh lịch hẹn đã có ở đầu trang.
 */
const ORDER = ["online", "booking", "checkout", "thuchi", "customers"] as const;

export async function ClipSection() {
  const t = await getTranslations("landing.videos");
  const f = await getTranslations("landing.features");
  const clips = clipsFor(await getLocale());
  const items: ClipItem[] = ORDER.map((id) => clips.find((c) => c.id === id)!).map((c) => ({ ...c, title: t(`items.${c.id}.title`), desc: t(`items.${c.id}.desc`) }));
  return (
    <section className="x-section relative isolate overflow-hidden bg-[#22000a] text-white" aria-labelledby="clips-title">
      {/* Nền đỏ đô đậm như đầu trang chủ */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(110%_80%_at_80%_0%,#5c0019_0%,#3a0010_50%,#22000a_100%)]" aria-hidden />
      <Honeycomb id="clips-hex" corner="tr" tone="gold" opacity={0.26} />
      <Honeycomb id="clips-hex-b" corner="bl" tone="gold" opacity={0.18} />
      <div className="x-wrap">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHead id="clips-title" eyebrow={f("eyebrow")} title={f("title")} onDark className="max-w-[40rem]" />
          <Link href="/tinh-nang" className="inline-flex min-h-11 shrink-0 items-center gap-1.5 text-[15px] font-medium text-white underline decoration-white/30 underline-offset-[5px] hover:decoration-white">
            {f("all")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-10 lg:mt-14">
          <ClipReel items={items} playLabel={t("play")} pauseLabel={t("pause")} />
        </div>
      </div>
    </section>
  );
}
