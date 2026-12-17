import { AppleIcon } from "./BrandIcons";
import { ANDROID_APP_LIVE, DOWNLOAD_LINKS, IOS_APP_LIVE } from "@/lib/app-links";

/**
 * Huy hiệu tải app kiểu chuẩn của Apple / Google (owner 2026-12-17, mẫu: chân trang Reservio): nền đen, logo bên trái,
 * dòng nhỏ "Tải về trên" + dòng lớn "App Store" / "Google Play". Chữ dòng nhỏ theo bản dịch chính thức của mỗi hãng.
 */
const TOP: Record<string, { apple: string; google: string; desktop: string }> = {
  vi: { apple: "Tải về trên", google: "TẢI NỘI DUNG TRÊN", desktop: "Tải cho" },
  cs: { apple: "Stáhnout v", google: "NYNÍ NA", desktop: "Stáhnout pro" },
  en: { apple: "Download on the", google: "GET IT ON", desktop: "Download for" },
  de: { apple: "Laden im", google: "JETZT BEI", desktop: "Download für" },
};

/** Logo Google Play 4 màu (tam giác xanh dương, xanh lá, vàng, đỏ). */
function PlayLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 26" className={className} aria-hidden>
      <path d="M1.4 1.2 12.6 13 1.4 24.8c-.3-.3-.4-.7-.4-1.2V2.4c0-.5.1-.9.4-1.2Z" fill="#00A0FF" />
      <path d="M1.4 1.2c.4-.4 1.1-.5 1.8-.1L16.6 8.8 12.6 13Z" fill="#00D86F" />
      <path d="m16.6 8.8 4.3 2.5c1.2.7 1.2 2.7 0 3.4l-4.3 2.5L12.6 13Z" fill="#FFC400" />
      <path d="M12.6 13l4 4.2L3.2 24.9c-.7.4-1.4.3-1.8-.1Z" fill="#FF3A44" />
    </svg>
  );
}

const SIZE = {
  /* Điện thoại: nhỏ hơn một chút để hai huy hiệu nằm chung một hàng ở 360–390 px */
  md: {
    box: "h-11 gap-2 rounded-[9px] pl-2.5 pr-3 sm:h-12 sm:gap-2.5 sm:rounded-[10px] sm:pl-3 sm:pr-4",
    top: "text-[9.5px] sm:text-[11px]",
    big: "text-[17.5px] sm:text-[21px]",
    apple: "size-[22px] sm:size-[26px]",
    play: "w-[19px] sm:w-[22px]",
  },
  sm: { box: "h-10 gap-2 rounded-[8px] pl-2.5 pr-3", top: "text-[9.5px]", big: "text-[16.5px]", apple: "size-[21px]", play: "w-[18px]" },
};

/** Logo Windows 11: 4 ô xanh, màu chuyển như logo thật. */
function WinLogo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <defs>
        <linearGradient id="win11-blue" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#4CC2FF" />
          <stop offset="1" stopColor="#0078D4" />
        </linearGradient>
      </defs>
      <path d="M1 1h10.5v10.5H1zM12.5 1H23v10.5H12.5zM1 12.5h10.5V23H1zM12.5 12.5H23V23H12.5z" fill="url(#win11-blue)" />
    </svg>
  );
}

type Kind = "apple" | "google" | "mac" | "win";
const NAME: Record<Kind, string> = { apple: "App Store", google: "Google Play", mac: "macOS", win: "Windows" };

function Badge({ href, kind, top, size, full }: { href: string; kind: Kind; top: string; size: keyof typeof SIZE; full?: boolean }) {
  const s = SIZE[size];
  const name = NAME[kind];
  const store = kind === "apple" || kind === "google";
  return (
    <a
      href={href}
      {...(store ? { target: "_blank", rel: "noopener noreferrer" } : { rel: "nofollow" })}
      aria-label={`${top} ${name}`}
      className={`inline-flex shrink-0 items-center whitespace-nowrap border transition-opacity hover:opacity-85 ${store ? "border-[#A6A6A6] bg-black text-white" : "border-[#C9C9C9] bg-white text-black"} focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${s.box} ${full ? "w-full justify-start !pl-3.5" : ""}`}
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif' }}
    >
      {kind === "google" ? (
        <PlayLogo className={`${s.play} shrink-0`} />
      ) : kind === "win" ? (
        <WinLogo className={`${s.play} shrink-0`} />
      ) : (
        <AppleIcon className={`${s.apple} -mt-0.5 shrink-0`} />
      )}
      <span className="flex flex-col items-start leading-none">
        <span className={`${s.top} font-medium ${kind === "google" ? "tracking-[0.03em]" : ""}`}>{top}</span>
        <span className={`${s.big} mt-[3px] font-semibold tracking-[-0.01em]`}>{name}</span>
      </span>
    </a>
  );
}

/** Hai huy hiệu App Store + Google Play cạnh nhau. grid: hai ô bằng nhau, thẳng cột với hàng Máy tính phía trên. */
export function StoreBadges({ locale, size = "md", grid = false, className = "" }: { locale: string; size?: keyof typeof SIZE; grid?: boolean; className?: string }) {
  const top = TOP[locale] ?? TOP.en;
  if (!IOS_APP_LIVE && !ANDROID_APP_LIVE) return null;
  return (
    <div className={`${grid ? "grid grid-cols-2" : "flex flex-wrap"} gap-2 ${className}`}>
      {IOS_APP_LIVE && <Badge href={DOWNLOAD_LINKS.ios} kind="apple" top={top.apple} size={size} full={grid} />}
      {ANDROID_APP_LIVE && <Badge href={DOWNLOAD_LINKS.android} kind="google" top={top.google} size={size} full={grid} />}
    </div>
  );
}

/** Hai huy hiệu macOS + Windows: cùng khuôn với huy hiệu cửa hàng nhưng nền trắng (owner 2026-12-17), logo Apple đen, Windows xanh. */
export function DesktopBadges({ locale, mac, win, size = "sm", className = "" }: { locale: string; mac: string; win: string; size?: keyof typeof SIZE; className?: string }) {
  const top = (TOP[locale] ?? TOP.en).desktop;
  return (
    <div className={`grid grid-cols-2 gap-2 ${className}`}>
      <Badge href={mac} kind="mac" top={top} size={size} full />
      <Badge href={win} kind="win" top={top} size={size} full />
    </div>
  );
}
