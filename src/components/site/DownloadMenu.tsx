"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Download } from "lucide-react";
import { useTranslations } from "next-intl";
import { AppleIcon, WindowsIcon } from "@/components/site/BrandIcons";
import { DOWNLOAD_LINKS, IOS_APP_LIVE } from "@/lib/app-links";
import { KASA_DOWNLOAD } from "@/lib/kasa";

type Os = "mac" | "win" | "ios";
type DownloadApp = { name: string; desc: string; logo: string; padLogo?: boolean; links: { os: Os; label: string; href: string }[] };

const TRIGGER = {
  dark: "min-h-[44px] gap-2 border-white/25 px-4 text-[14px] text-white hover:border-white/60",
  /* Thanh đầu trang: luôn ghi chữ (owner 2026-12-13); điện thoại bỏ biểu tượng cho vừa hàng */
  nav: "h-10 justify-center gap-2 border-line bg-white px-2.5 text-[13px] text-ink hover:border-ink max-[409px]:px-2 min-[460px]:px-3 sm:h-11 sm:px-4 sm:text-[15px] xl:px-3.5",
};
const PANEL = {
  hero: "absolute left-0 top-full mt-2",
  footer: "absolute bottom-full left-0 mb-2 md:left-auto md:right-0",
  nav: "max-sm:fixed max-sm:inset-x-5 max-sm:top-[60px] max-sm:w-auto sm:absolute sm:right-0 sm:top-full sm:mt-2",
};

/**
 * One "Tải app" button (owner 2026-12-13, before: three pills macOS · Windows · App Store) in the header, the home hero
 * and the footer. Opens a panel with SalonGo (macOS, Windows, App Store) and SalonGo Kasa (macOS, Windows). Mac / Windows
 * links always resolve to the newest published installer (/api/download/<os>, /kasa/download/<os>).
 */
export function DownloadMenu({ place, className = "" }: { place: "hero" | "footer" | "nav"; className?: string }) {
  const t = useTranslations("site");
  const inNav = place === "nav";
  const label = t(inNav ? "nav.downloadShort" : "nav.download");
  const apps: DownloadApp[] = [
    {
      name: t("download.salongo"),
      desc: t("download.salongoDesc"),
      logo: "/salongo-logo.svg",
      padLogo: true,
      links: [
        { os: "mac", label: t("nav.mac"), href: DOWNLOAD_LINKS.mac },
        { os: "win", label: t("nav.windows"), href: DOWNLOAD_LINKS.windows },
        ...(IOS_APP_LIVE ? [{ os: "ios" as const, label: t("nav.appStoreShort"), href: DOWNLOAD_LINKS.ios }] : []),
      ],
    },
    {
      name: t("download.kasa"),
      desc: t("download.kasaDesc"),
      logo: "/images/kasa-icon.png",
      links: [
        { os: "mac", label: t("nav.mac"), href: KASA_DOWNLOAD.mac },
        { os: "win", label: t("nav.windows"), href: KASA_DOWNLOAD.win },
      ],
    },
  ];
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className={`${inNav ? "sm:relative" : "relative"} w-fit ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        aria-label={label}
        className={`inline-flex items-center whitespace-nowrap rounded-full border font-medium transition-colors ${TRIGGER[inNav ? "nav" : "dark"]}`}
      >
        <Download className={inNav ? "hidden size-[18px] sm:block" : "size-4"} strokeWidth={inNav ? 1.75 : 2} aria-hidden />
        {label}
        {!inNav && <ChevronDown className={`size-3.5 text-white/70 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />}
      </button>
      {open && (
        <div
          id={id}
          className={`z-50 w-[min(22rem,calc(100vw-2.5rem))] divide-y divide-line rounded-2xl bg-white px-4 text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/10 ${PANEL[place]}`}
        >
          {apps.map((a) => (
            <div key={a.name} className="py-4">
              <div className="flex items-center gap-3">
                <span className={`grid size-10 shrink-0 place-items-center overflow-hidden rounded-[10px] bg-white ring-1 ring-black/10 ${a.padLogo ? "p-1.5" : ""}`}>
                  <img src={a.logo} alt="" width={40} height={40} className="size-full object-contain" />
                </span>
                <span className="min-w-0">
                  <span className="block text-[15px] font-semibold leading-snug">{a.name}</span>
                  <span className="block text-[13.5px] leading-snug text-muted">{a.desc}</span>
                </span>
              </div>
              {/* Máy tính bên trái, điện thoại bên phải, ngăn bằng một vạch (owner 2026-12-13) */}
              <div className="mt-3.5 grid grid-cols-[2fr_1fr]">
                {[
                  { key: "computer", links: a.links.filter((l) => l.os !== "ios") },
                  { key: "phone", links: a.links.filter((l) => l.os === "ios") },
                ]
                  .filter((g) => g.links.length > 0)
                  .map((g) => (
                    <div key={g.key} className={g.key === "phone" ? "border-l border-line pl-3" : "pr-3"}>
                      <p className="text-[12.5px] font-medium text-muted">{t(`download.${g.key}` as never)}</p>
                      <div className={`mt-1.5 grid gap-2 ${g.key === "phone" ? "" : "grid-cols-2"}`}>
                        {g.links.map((l) => (
                          <a
                            key={l.os}
                            href={l.href}
                            aria-label={`${a.name}, ${l.label}`}
                            onClick={() => setOpen(false)}
                            {...(l.os === "ios" ? { target: "_blank", rel: "noopener noreferrer" } : { rel: "nofollow" })}
                            className="inline-flex min-h-[40px] items-center justify-center gap-1.5 whitespace-nowrap rounded-[10px] border border-line px-1 text-[13px] font-medium transition-colors hover:border-ink/40"
                          >
                            {l.os === "win" ? <WindowsIcon className="size-3.5" /> : <AppleIcon className="size-4" />}
                            {l.label}
                          </a>
                        ))}
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          ))}
          <p className="py-2.5 text-[12.5px] text-ink/50">{t("download.latest")}</p>
        </div>
      )}
    </div>
  );
}
