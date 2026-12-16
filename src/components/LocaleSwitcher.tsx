"use client";

import { useState, useRef, useEffect } from "react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";

const locales = [
  { code: "vi", label: "Tiếng Việt", flagCode: "vn" },
  { code: "en", label: "English", flagCode: "us" },
  { code: "cs", label: "Čeština", flagCode: "cz" },
  { code: "de", label: "Deutsch", flagCode: "de" },
] as const;

/**
 * Cờ vẽ bằng SVG ngay trong trang (trước đây tải từ flagcdn.com: lộ IP người xem cho bên thứ ba,
 * trái với chính sách "không tải nội dung bên thứ ba").
 */
function FlagImg({ code, size }: { code: string; size: number }) {
  // Cờ tròn: SVG vuông cắt hai bên (Séc, Mỹ giữ mép trái vì có tam giác / ô sao)
  const common = {
    className: "shrink-0 rounded-full ring-1 ring-black/10",
    width: size,
    height: size,
    viewBox: "0 0 20 15",
    preserveAspectRatio: code === "cz" || code === "us" ? "xMinYMid slice" : "xMidYMid slice",
    "aria-hidden": true,
  } as const;
  switch (code) {
    case "vn":
      return (
        <svg {...common}>
          <rect width="20" height="15" fill="#DA251D" />
          <polygon fill="#FFFF00" points="10,3 11.18,6.62 15,6.62 11.91,8.86 13.09,12.47 10,10.24 6.91,12.47 8.09,8.86 5,6.62 8.82,6.62" />
        </svg>
      );
    case "cz":
      return (
        <svg {...common}>
          <rect width="20" height="7.5" fill="#FFFFFF" />
          <rect y="7.5" width="20" height="7.5" fill="#D7141A" />
          <polygon fill="#11457E" points="0,0 10,7.5 0,15" />
        </svg>
      );
    case "de":
      return (
        <svg {...common}>
          <rect width="20" height="5" fill="#000000" />
          <rect y="5" width="20" height="5" fill="#DD0000" />
          <rect y="10" width="20" height="5" fill="#FFCE00" />
        </svg>
      );
    default:
      // us
      return (
        <svg {...common}>
          <rect width="20" height="15" fill="#FFFFFF" />
          {[0, 2, 4, 6, 8, 10, 12].map((i) => (
            <rect key={i} y={(i * 15) / 13} width="20" height={15 / 13} fill="#B22234" />
          ))}
          <rect width="8" height={(7 * 15) / 13} fill="#3C3B6E" />
        </svg>
      );
  }
}

/** Nút tròn chỉ có cờ (owner 2026-12-13), cùng cỡ với các nút khác trên thanh đầu trang; bấm mở danh sách ngôn ngữ. */
export function LocaleSwitcher() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const current = locales.find((l) => l.code === locale) ?? locales[0];

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKey);
    };
  }, [mounted]);

  const handleSelect = (newLocale: (typeof locales)[number]["code"]) => {
    if (newLocale !== locale) {
      router.replace(pathname, { locale: newLocale });
    }
    setOpen(false);
  };

  if (!mounted) {
    return <div className="size-10 shrink-0 animate-pulse rounded-full border border-line bg-nude sm:size-11" />;
  }

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="grid size-10 max-[389px]:size-9 shrink-0 place-items-center rounded-full border border-line bg-white transition-colors hover:border-ink sm:size-11"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`Language: ${current.label}`}
      >
        <FlagImg code={current.flagCode} size={24} />
      </button>

      {open && (
        <ul
          role="listbox"
          className="sg-pop absolute right-0 top-full z-50 mt-2 min-w-[170px] rounded-2xl border border-line bg-white p-1.5 shadow-sg-lg"
        >
          {locales.map((loc) => (
            <li key={loc.code} role="option" aria-selected={locale === loc.code}>
              <button
                type="button"
                onClick={() => handleSelect(loc.code)}
                className={`flex min-h-11 w-full items-center gap-2.5 rounded-xl px-3 text-left text-sm transition-colors ${
                  locale === loc.code
                    ? "bg-brand-50 font-medium text-brand-700"
                    : "text-ink/80 hover:bg-sand"
                }`}
              >
                <FlagImg code={loc.flagCode} size={22} />
                {loc.label}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
