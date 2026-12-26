import { CreditCard, Lock } from "lucide-react";

/**
 * Bước trả cọc trên trang đặt lịch của tiệm (app.salongo.eu/book/<tiệm>), vẽ bằng HTML như Receipt để chữ sắc nét.
 * Chữ lấy đúng câu của app (public-booking.json, prepay.*), luôn bằng tiếng Séc như khách ở Séc thấy. Dữ liệu mẫu.
 * Khi có ảnh chụp thật từ app thì thay bằng ảnh.
 */
export function PayCard({ className = "" }: { className?: string }) {
  return (
    <div
      className={`w-[300px] rounded-[26px] bg-white p-5 text-ink shadow-[0_30px_60px_-30px_rgba(42,15,23,0.45)] ring-1 ring-black/[0.06] ${className}`}
      role="img"
      aria-label="Záloha na rezervaci: zaplatit nyní 200 Kč, zbývajících 450 Kč v salonu (ukázka)"
    >
      <p className="text-[12px] font-medium text-ink/55">Lotus Nails &amp; Beauty</p>
      <p className="mt-0.5 text-[18px] font-semibold tracking-[-0.01em]">Záloha na rezervaci</p>
      <div className="mt-4 rounded-[14px] bg-porcelain px-3.5 py-3 text-[13px] ring-1 ring-black/[0.04]">
        <div className="flex justify-between gap-3">
          <span className="font-medium">Gel nehty · Jana</span>
          <span className="tabular-nums text-ink/70">650 Kč</span>
        </div>
        <p className="mt-0.5 text-ink/60">pá 16. 1. · 14:00</p>
      </div>
      <div className="mt-4 flex items-end justify-between">
        <span className="text-[13px] text-ink/70">Zaplatit nyní</span>
        <span className="text-[26px] font-semibold leading-none tabular-nums">200 Kč</span>
      </div>
      <p className="mt-1.5 text-[12.5px] text-ink/60">Zbývajících 450 Kč zaplatíte v salonu</p>
      <div className="mt-4 grid grid-cols-3 gap-2 text-[12px] font-semibold">
        <span className="flex h-9 items-center justify-center rounded-[10px] bg-black text-white">Apple Pay</span>
        <span className="flex h-9 items-center justify-center rounded-[10px] bg-white ring-1 ring-black/15">Google Pay</span>
        <span className="flex h-9 items-center justify-center gap-1 rounded-[10px] bg-white ring-1 ring-black/15">
          <CreditCard className="size-3.5" aria-hidden />
          Karta
        </span>
      </div>
      <span className="mt-3 flex h-11 items-center justify-center rounded-[12px] bg-brand-700 text-[14px] font-semibold text-white">Zaplatit 200 Kč</span>
      <p className="mt-3 text-[11.5px] leading-snug text-ink/60">Zdarma zrušíte do 24 hodin předem, později se záloha nevrací.</p>
      <p className="mt-2 flex items-center gap-1 text-[11px] text-ink/45">
        <Lock className="size-3" aria-hidden />
        Platbu zpracovává Stripe
      </p>
    </div>
  );
}
