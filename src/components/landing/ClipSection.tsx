import { getLocale, getTranslations } from "next-intl/server";
import { clipsFor } from "@/lib/clips";
import { SectionHead } from "./SectionHead";
import { ClipReel, type ClipItem } from "./ClipReel";
import { Honeycomb } from "@/components/site/Decor";

export async function ClipSection() {
  const t = await getTranslations("landing.videos");
  const items: ClipItem[] = clipsFor(await getLocale()).map((c) => ({ ...c, title: t(`items.${c.id}.title`), desc: t(`items.${c.id}.desc`) }));
  return (
    <section className="x-section relative isolate overflow-hidden bg-[#22000a] text-white" aria-labelledby="clips-title">
      {/* Nền đỏ đô đậm như đầu trang chủ */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(110%_80%_at_80%_0%,#5c0019_0%,#3a0010_50%,#22000a_100%)]" aria-hidden />
      <Honeycomb id="clips-hex" corner="tr" tone="gold" opacity={0.26} />
      <Honeycomb id="clips-hex-b" corner="bl" tone="gold" opacity={0.18} />
      <div className="x-wrap">
        <SectionHead id="clips-title" eyebrow={t("eyebrow")} title={t("title")} lead={t("lead")} onDark className="max-w-[40rem]" />
        <div className="mt-10 lg:mt-14">
          <ClipReel items={items} playLabel={t("play")} pauseLabel={t("pause")} />
        </div>
      </div>
    </section>
  );
}
