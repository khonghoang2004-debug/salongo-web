import { AppleIcon, WindowsIcon } from "@/components/site/BrandIcons";
import { getTranslations } from "next-intl/server";
import { DOWNLOAD_LINKS, IOS_APP_LIVE } from "@/lib/app-links";
import { KASA_DOWNLOAD } from "@/lib/kasa";
import { DownloadChoice, type DownloadChoiceLabels } from "./DownloadChoice";

type Labels = { mac: string; win: string; ios: string; label?: string };

/**
 * SalonGo app downloads as one compact row of pill buttons (Mac · Windows · App Store), for the top of pages
 * (hero, pricing) so nobody has to scroll to the footer to find them. Server component, plain links.
 * Mac / Windows open a small chooser: SalonGo (/api/download/<os>) or SalonGo Kasa (/kasa/download/<os>), both always
 * the newest published installer (owner 2026-12-05). App Store opens the listing.
 */
export async function DownloadBadges({ labels, className = "", tone = "light", compact = false }: { labels: Labels; className?: string; tone?: "light" | "dark"; compact?: boolean }) {
  const size = compact ? "gap-1.5 px-2.5 text-[13px] min-[380px]:px-3 min-[380px]:text-[13.5px]" : "gap-2 px-3.5 text-[14px]";
  const pill =
    tone === "dark"
      ? `inline-flex min-h-[40px] items-center rounded-full border border-white/25 ${size} font-medium text-white transition-colors hover:border-white/60`
      : `inline-flex min-h-[40px] items-center rounded-full border border-line bg-white ${size} font-medium text-ink transition-colors hover:border-ink/40`;
  const ico = tone === "dark" ? "text-white" : "text-ink";
  const t = await getTranslations("site.download");
  const choice = (button: string): DownloadChoiceLabels => ({
    button,
    title: t("title"),
    salongo: t("salongo"),
    salongoDesc: t("salongoDesc"),
    kasa: t("kasa"),
    kasaDesc: t("kasaDesc"),
    latest: t("latest"),
  });
  return (
    <div className={`flex flex-wrap items-center ${compact ? "gap-1.5" : "gap-2"} ${className}`}>
      {labels.label ? <span className={`mr-1 text-[13.5px] ${tone === "dark" ? "text-white/70" : "text-muted"}`}>{labels.label}</span> : null}
      <DownloadChoice
        tone={tone}
        pillClass={pill}
        icon={<AppleIcon className={`size-4 ${ico}`} />}
        labels={choice(t("mac", { os: labels.mac }))}
        salongoHref={DOWNLOAD_LINKS.mac}
        kasaHref={KASA_DOWNLOAD.mac}
      />
      <DownloadChoice
        tone={tone}
        pillClass={pill}
        icon={<WindowsIcon className={`size-[14px] ${ico}`} />}
        labels={choice(t("win", { os: labels.win }))}
        salongoHref={DOWNLOAD_LINKS.windows}
        kasaHref={KASA_DOWNLOAD.win}
      />
      {IOS_APP_LIVE ? (
        <a href={DOWNLOAD_LINKS.ios} className={pill} target="_blank" rel="noopener noreferrer">
          <AppleIcon className={`size-4 ${ico}`} />
          {labels.ios}
        </a>
      ) : null}
    </div>
  );
}
