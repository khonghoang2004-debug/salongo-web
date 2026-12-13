"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ChevronDown } from "lucide-react";

export type DownloadChoiceLabels = {
  /** "Tải cho macOS" */
  button: string;
  /** "Bạn muốn tải bản nào?" */
  title: string;
  salongo: string;
  salongoDesc: string;
  kasa: string;
  kasaDesc: string;
  /** "Luôn tải bản mới nhất" */
  latest: string;
};

/**
 * Nút tải cho một hệ điều hành (owner 2026-12-05): bấm vào mở bảng chọn SalonGo (quản lý salon) hay SalonGo Kasa
 * (máy tính tiền), vì cả hai đều có bản Mac / Windows. Hai link đều đi qua route chọn bản phát hành mới nhất
 * (/api/download/<os> cho SalonGo, /kasa/download/<os> cho Kasa), nên không bao giờ phải sửa link khi có bản mới.
 */
export function DownloadChoice({
  icon,
  labels,
  salongoHref,
  kasaHref,
  pillClass,
  tone,
}: {
  icon: ReactNode;
  labels: DownloadChoiceLabels;
  salongoHref: string;
  kasaHref: string;
  pillClass: string;
  tone: "light" | "dark";
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === "Escape" : !ref.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", close);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", close);
    };
  }, [open]);

  const option =
    "flex items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors hover:bg-ink/[0.05] focus-visible:bg-ink/[0.05] focus-visible:outline-none";

  return (
    <div ref={ref} className="relative">
      <button type="button" className={pillClass} aria-expanded={open} aria-controls={id} onClick={() => setOpen((v) => !v)}>
        {icon}
        {labels.button}
        <ChevronDown className={`size-3.5 transition-transform ${open ? "rotate-180" : ""} ${tone === "dark" ? "text-white/70" : "text-ink/60"}`} aria-hidden />
      </button>
      {open && (
        <div
          id={id}
          role="menu"
          className="absolute left-0 top-full z-50 mt-2 w-[min(19rem,calc(100vw-2.5rem))] rounded-2xl bg-white p-2 text-ink shadow-[0_24px_60px_-20px_rgba(0,0,0,0.45)] ring-1 ring-black/10"
        >
          <p className="px-3 pb-1 pt-1.5 text-[13px] font-semibold text-ink/60">{labels.title}</p>
          {[
            { href: salongoHref, name: labels.salongo, desc: labels.salongoDesc, logo: "/salongo-logo.svg", pad: "p-1.5" },
            { href: kasaHref, name: labels.kasa, desc: labels.kasaDesc, logo: "/images/kasa-icon.png", pad: "" },
          ].map((o) => (
            <a key={o.href} href={o.href} role="menuitem" rel="nofollow" className={option} onClick={() => setOpen(false)}>
              {/* Logo của từng app (owner 2026-12-05) để khách phân biệt SalonGo và Kasa ngay */}
              <span className={`grid size-10 shrink-0 place-items-center overflow-hidden rounded-[10px] bg-white ring-1 ring-black/10 ${o.pad}`}>
                <img src={o.logo} alt="" width={40} height={40} className="size-full object-contain" />
              </span>
              <span className="min-w-0">
                <span className="block text-[15px] font-semibold leading-snug">{o.name}</span>
                <span className="block text-[13.5px] leading-snug text-muted">{o.desc}</span>
              </span>
            </a>
          ))}
          <p className="px-3 pb-1.5 pt-1 text-[12.5px] text-ink/50">{labels.latest}</p>
        </div>
      )}
    </div>
  );
}
