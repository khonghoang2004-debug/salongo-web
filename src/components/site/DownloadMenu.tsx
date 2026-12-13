"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown, Download } from "lucide-react";
import { AppleIcon, WindowsIcon } from "@/components/site/BrandIcons";

type Os = "mac" | "win" | "ios";
export type DownloadApp = { name: string; desc: string; logo: string; padLogo?: boolean; links: { os: Os; label: string; href: string }[] };

/** Nút "Tải app" trên nền tối: bấm mở bảng chọn app (SalonGo / Kasa) và hệ điều hành. */
export function DownloadMenu({ button, latest, apps, up, className = "" }: { button: string; latest: string; apps: DownloadApp[]; up: boolean; className?: string }) {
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
    <div ref={ref} className={`relative w-fit ${className}`}>
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-white/25 px-4 text-[14px] font-medium text-white transition-colors hover:border-white/60"
      >
        <Download className="size-4" aria-hidden />
        {button}
        <ChevronDown className={`size-3.5 text-white/70 transition-transform ${open ? "rotate-180" : ""}`} aria-hidden />
      </button>
      {open && (
        <div
          id={id}
          className={`absolute z-50 w-[min(22rem,calc(100vw-2.5rem))] divide-y divide-line rounded-2xl bg-white px-4 text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/10 ${up ? "bottom-full left-0 mb-2 md:left-auto md:right-0" : "left-0 top-full mt-2"}`}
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
              <div className="mt-3 grid grid-cols-3 gap-2">
                {a.links.map((l) => (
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
          <p className="py-2.5 text-[12.5px] text-ink/50">{latest}</p>
        </div>
      )}
    </div>
  );
}
