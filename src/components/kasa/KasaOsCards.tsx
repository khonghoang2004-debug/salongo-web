"use client";

import { useEffect, useState, type ReactNode } from "react";
import { Download } from "lucide-react";

export type KasaOsCard = { os: "mac" | "win"; href: string; icon: ReactNode; title: string; file: string };

/**
 * Hai thẻ tải lớn của /kasa/download (owner 2026-12-05: "dễ xem dễ hiểu để tải"). Sau khi tải trang, thẻ của hệ điều
 * hành khách đang dùng được tô vàng và gắn nhãn "Máy bạn đang dùng"; trên máy chủ hai thẻ giống nhau.
 * Link đi qua /kasa/download/<os> nên luôn là bản phát hành mới nhất.
 */
export function KasaOsCards({ cards, yours, get }: { cards: KasaOsCard[]; yours: string; get: string }) {
  const [mine, setMine] = useState<"mac" | "win" | null>(null);
  useEffect(() => {
    const ua = navigator.userAgent;
    // iPhone/iPad/Android không cài được Kasa: không gợi ý thẻ nào
    if (/iPhone|iPad|Android/i.test(ua)) return;
    setMine(/Macintosh|Mac OS X/i.test(ua) ? "mac" : /Windows/i.test(ua) ? "win" : null);
  }, []);

  return (
    <ul className="grid gap-6 sm:grid-cols-2 sm:gap-4">
      {cards.map((c) => {
        const on = mine === c.os;
        return (
          <li key={c.os}>
            <a
              href={c.href}
              rel="nofollow"
              className={`group relative flex h-full flex-col rounded-[22px] bg-white p-5 text-ink transition-[transform,box-shadow] hover:-translate-y-0.5 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#d4af37] sm:p-6 ${
                on ? "shadow-[0_0_0_3px_#d4af37,0_30px_60px_-30px_rgba(212,175,55,0.6)]" : "shadow-[0_30px_60px_-30px_rgba(0,0,0,0.6)]"
              }`}
            >
              {on && (
                <span className="absolute -top-3 left-5 rounded-full bg-[#d4af37] px-3 py-1 text-[12.5px] font-semibold text-[#1a1208]">{yours}</span>
              )}
              <span className="flex items-center gap-4">
                <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-ink/[0.05]">{c.icon}</span>
                <span className="min-w-0">
                  <span className="block text-[1.3rem] font-semibold leading-tight tracking-[-0.02em]">{c.title}</span>
                  <span className="mt-1 block text-[13.5px] leading-snug text-muted">{c.file}</span>
                </span>
              </span>
              <span className="mt-5 inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#800020] px-6 text-[16px] font-semibold text-white transition-colors group-hover:bg-[#5c0017]">
                <Download className="size-[18px]" aria-hidden />
                {get}
              </span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
