/**
 * Nền hero trang chủ (premium 2026-12): đỏ đô đậm, tổ ong vàng gold mảnh ở hai góc trên,
 * vệt sáng lướt qua lưới tổ ong và chạy dọc vài đường cong vàng — mỗi hiệu ứng chạy 1 lần khi tải trang.
 * Tắt chuyển động khi người dùng bật giảm chuyển động (xem globals.css: .hx-*).
 */

/** Ô lục giác cạnh 14 px, nét vàng gold. Dùng làm ảnh nền và làm mask cho vệt sáng. */
const HEX_TILE = `url("data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="24.249" height="42"><path d="M12.124 0 L24.249 7 L24.249 21 L12.124 28 L0 21 L0 7 Z M12.124 28 L12.124 42" fill="none" stroke="#d4af37" stroke-width="0.9"/></svg>',
)}")`;

const fade = (at: string) => `radial-gradient(ellipse 100% 100% at ${at}, #000 0%, rgba(0,0,0,.6) 35%, transparent 70%)`;

function HexCorner({ side, delay }: { side: "left" | "right"; delay: string }) {
  const at = side === "left" ? "0% 0%" : "100% 0%";
  const pos = side === "left" ? "left-0" : "right-0";
  const size = "h-[300px] w-[78vw] max-w-[520px] sm:h-[420px]";
  return (
    <>
      {/* Lưới tĩnh */}
      <div
        className={`absolute top-0 ${pos} ${size} opacity-[0.28]`}
        style={{ backgroundImage: HEX_TILE, WebkitMaskImage: fade(at), maskImage: fade(at) }}
      />
      {/* Vệt sáng: dải sáng chỉ hiện trên nét tổ ong (mask = lưới ∩ vùng mờ góc) */}
      <div
        className={`hx-sweep absolute top-0 ${pos} ${size}`}
        style={{
          animationDelay: delay,
          WebkitMaskImage: `${HEX_TILE}, ${fade(at)}`,
          maskImage: `${HEX_TILE}, ${fade(at)}`,
          WebkitMaskComposite: "source-in",
          maskComposite: "intersect",
        }}
      />
    </>
  );
}

const STRANDS = [
  "M-40 140 C 180 40, 360 280, 640 170 S 1000 60, 1300 230",
  "M-60 300 C 220 210, 440 400, 720 280 S 1060 160, 1320 340",
  "M820 -20 C 900 120, 1060 180, 1300 120",
];

export function HeroFx() {
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(120%_85%_at_50%_0%,#5c0019_0%,#3a0010_48%,#22000a_100%)]" />
      {/* Quầng vàng rất nhẹ sau tiêu đề */}
      <div className="absolute inset-x-0 top-[8%] mx-auto h-[420px] max-w-[900px] bg-[radial-gradient(50%_50%_at_50%_50%,rgba(212,175,55,0.14)_0%,rgba(212,175,55,0)_70%)]" />
      <HexCorner side="right" delay=".5s" />
      <HexCorner side="left" delay="1.5s" />
      <svg viewBox="0 0 1240 520" preserveAspectRatio="xMidYMid slice" className="absolute inset-x-0 top-0 h-[620px] w-full sm:h-[560px]">
        <defs>
          <linearGradient id="hx-line" x1="0" x2="1">
            <stop offset="0" stopColor="#d4af37" stopOpacity="0" />
            <stop offset=".3" stopColor="#d4af37" stopOpacity=".35" />
            <stop offset=".7" stopColor="#d4af37" stopOpacity=".35" />
            <stop offset="1" stopColor="#d4af37" stopOpacity="0" />
          </linearGradient>
        </defs>
        {STRANDS.map((d, i) => (
          <g key={i}>
            <path d={d} fill="none" stroke="url(#hx-line)" strokeWidth={i === 0 ? 1.1 : 0.8} vectorEffect="non-scaling-stroke" />
            {/* Vệt sáng ngắn chạy dọc đường cong, 1 lần */}
            <path
              d={d}
              pathLength={1000}
              fill="none"
              stroke="#f5e6a8"
              strokeWidth={1.6}
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
              className="hx-streak"
              style={{ animationDelay: `${0.9 + i * 0.7}s` }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
