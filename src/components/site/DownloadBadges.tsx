import { getTranslations } from "next-intl/server";
import { DOWNLOAD_LINKS, IOS_APP_LIVE } from "@/lib/app-links";
import { KASA_DOWNLOAD } from "@/lib/kasa";
import { DownloadMenu, type DownloadApp } from "./DownloadMenu";

/**
 * One "Tải app" button (owner 2026-12-13, before: three pills macOS · Windows · App Store). It opens a panel with
 * SalonGo (macOS, Windows, App Store) and SalonGo Kasa (macOS, Windows). Mac / Windows links always resolve to the
 * newest published installer (/api/download/<os>, /kasa/download/<os>).
 */
export async function DownloadBadges({ className = "", up = false }: { className?: string; /** Open upwards (footer) */ up?: boolean }) {
  const nav = await getTranslations("site.nav");
  const t = await getTranslations("site.download");
  const apps: DownloadApp[] = [
    {
      name: t("salongo"),
      desc: t("salongoDesc"),
      logo: "/salongo-logo.svg",
      padLogo: true,
      links: [
        { os: "mac", label: nav("mac"), href: DOWNLOAD_LINKS.mac },
        { os: "win", label: nav("windows"), href: DOWNLOAD_LINKS.windows },
        ...(IOS_APP_LIVE ? [{ os: "ios" as const, label: nav("appStoreShort"), href: DOWNLOAD_LINKS.ios }] : []),
      ],
    },
    {
      name: t("kasa"),
      desc: t("kasaDesc"),
      logo: "/images/kasa-icon.png",
      links: [
        { os: "mac", label: nav("mac"), href: KASA_DOWNLOAD.mac },
        { os: "win", label: nav("windows"), href: KASA_DOWNLOAD.win },
      ],
    },
  ];
  return <DownloadMenu className={className} up={up} button={nav("download")} latest={t("latest")} apps={apps} />;
}
