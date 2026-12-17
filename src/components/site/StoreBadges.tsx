import { AppleIcon } from "./BrandIcons";
import { ANDROID_APP_LIVE, DOWNLOAD_LINKS, IOS_APP_LIVE } from "@/lib/app-links";

/**
 * Huy hiệu tải app kiểu chuẩn của Apple / Google (owner 2026-12-17, mẫu: chân trang Reservio): nền đen, logo bên trái,
 * dòng nhỏ "Tải về trên" + dòng lớn "App Store" / "Google Play". Chữ dòng nhỏ theo bản dịch chính thức của mỗi hãng.
 */
const TOP: Record<string, { apple: string; google: string }> = {
  vi: { apple: "Tải về trên", google: "TẢI NỘI DUNG TRÊN" },
  cs: { apple: "Stáhnout v", google: "NYNÍ NA" },
  en: { apple: "Download on the", google: "GET IT ON" },
  de: { apple: "Laden im", google: "JETZT BEI" },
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

function Badge({ href, store, top, size }: { href: string; store: "apple" | "google"; top: string; size: keyof typeof SIZE }) {
  const s = SIZE[size];
  const name = store === "apple" ? "App Store" : "Google Play";
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${top} ${name}`}
      className={`inline-flex shrink-0 items-center whitespace-nowrap border border-[#A6A6A6] bg-black text-white transition-opacity hover:opacity-85 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current ${s.box}`}
      style={{ fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Helvetica Neue", Arial, sans-serif' }}
    >
      {store === "apple" ? <AppleIcon className={`${s.apple} -mt-0.5 shrink-0`} /> : <PlayLogo className={`${s.play} shrink-0`} />}
      <span className="flex flex-col items-start leading-none">
        <span className={`${s.top} font-medium ${store === "google" ? "tracking-[0.04em]" : ""}`}>{top}</span>
        <span className={`${s.big} mt-[3px] font-semibold tracking-[-0.01em]`}>{name}</span>
      </span>
    </a>
  );
}

/** Hai huy hiệu App Store + Google Play cạnh nhau (xuống hàng khi chật). */
export function StoreBadges({ locale, size = "md", className = "" }: { locale: string; size?: keyof typeof SIZE; className?: string }) {
  const top = TOP[locale] ?? TOP.en;
  if (!IOS_APP_LIVE && !ANDROID_APP_LIVE) return null;
  return (
    <div className={`flex flex-wrap gap-2.5 ${className}`}>
      {IOS_APP_LIVE && <Badge href={DOWNLOAD_LINKS.ios} store="apple" top={top.apple} size={size} />}
      {ANDROID_APP_LIVE && <Badge href={DOWNLOAD_LINKS.android} store="google" top={top.google} size={size} />}
    </div>
  );
}
