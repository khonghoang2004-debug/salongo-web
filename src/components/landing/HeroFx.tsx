/**
 * Nền hero trang chủ (premium 2026-12): đỏ đô đậm, tổ ong vàng gold mảnh ở hai góc trên,
 * vệt sáng lướt qua lưới tổ ong và chạy dọc vài đường cong vàng — mỗi hiệu ứng chạy 1 lần khi tải trang.
 * Tắt chuyển động khi người dùng bật giảm chuyển động (xem globals.css: .hx-*).
 */

/** Ô lục giác cạnh 14 px, nét vàng gold. Dùng làm ảnh nền và làm mask cho vệt sáng. */
const hexTile = (stroke: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="24.249" height="42"><path d="M12.124 0 L24.249 7 L24.249 21 L12.124 28 L0 21 L0 7 Z M12.124 28 L12.124 42" fill="none" stroke="${stroke}" stroke-width="0.9"/></svg>`,
  )}")`;

/**
 * Bộ màu cho từng trang: cùng ngôn ngữ (nền tối, tổ ong, vệt sáng) nhưng mỗi trang một chất riêng.
 * base: lớp nền; line: màu nét tổ ong / đường cong; glow: màu vệt sáng; halo: quầng sau tiêu đề.
 */
export const HERO_THEMES = {
  /** Trang chủ, Giải pháp: đỏ đô thương hiệu + vàng gold */
  burgundy: { base: "bg-[radial-gradient(120%_85%_at_50%_0%,#5c0019_0%,#3a0010_48%,#22000a_100%)]", line: "#d4af37", glow: "245,230,168", halo: "212,175,55" },
  /** Tính năng: rượu vang tối hơn, nghiêng sang tím mận */
  wine: { base: "bg-[radial-gradient(120%_90%_at_15%_0%,#4a0a26_0%,#2a0716_50%,#140409_100%)]", line: "#d4af37", glow: "245,230,168", halo: "212,175,55" },
  /** Bảng giá: đen + vàng gold (như thẻ Premium) */
  black: { base: "bg-[radial-gradient(120%_90%_at_70%_0%,#2a2418_0%,#121110_45%,#070707_100%)]", line: "#d4af37", glow: "245,230,168", halo: "212,175,55" },
  /** Web Studio: đen + tím platinum */
  platinum: { base: "bg-[radial-gradient(120%_90%_at_80%_0%,#2a0c4e_0%,#120822_48%,#07050c_100%)]", line: "#a78bfa", glow: "237,233,254", halo: "167,139,250" },
  /** Gói IČO riêng: xanh teal như thẻ trong app */
  teal: { base: "bg-[radial-gradient(120%_90%_at_20%_0%,#0f4f4c_0%,#0b2f2d_50%,#051716_100%)]", line: "#5eead4", glow: "204,251,241", halo: "45,212,191" },
  /** EET 2.0: xanh lục đậm, nhấn xanh bạc hà (màu "đã gửi" của hoá đơn) */
  emerald: { base: "bg-[radial-gradient(120%_90%_at_80%_0%,#14432f_0%,#0b2a1e_50%,#04120c_100%)]", line: "#9bd3b4", glow: "220,245,232", halo: "155,211,180" },
  /** Kasa: mận đen (máy tính tiền của tiệm), nhấn vàng */
  plum: { base: "bg-[radial-gradient(120%_90%_at_30%_0%,#3b1624_0%,#22101a_50%,#0d070a_100%)]", line: "#d4af37", glow: "245,230,168", halo: "212,175,55" },
} as const;
export type HeroTheme = keyof typeof HERO_THEMES;

const fade = (at: string) => `radial-gradient(ellipse 100% 100% at ${at}, #000 0%, rgba(0,0,0,.6) 35%, transparent 70%)`;

function HexCorner({ side, delay, line, glow }: { side: "left" | "right"; delay: string; line: string; glow: string }) {
  const HEX_TILE = hexTile(line);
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
          backgroundImage: `linear-gradient(105deg, rgba(${glow},0) 38%, rgba(${glow},.95) 50%, rgba(${glow},0) 62%)`,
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

export function HeroFx({
  theme = "burgundy",
  corners = ["right", "left"],
  strands = true,
}: {
  theme?: HeroTheme;
  /** Góc có tổ ong (trên). Mỗi trang chọn khác nhau để không giống hệt nhau. */
  corners?: ("left" | "right")[];
  strands?: boolean;
}) {
  const th = HERO_THEMES[theme];
  const gid = `hx-line-${theme}`;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className={`absolute inset-0 ${th.base}`} />
      {/* Quầng rất nhẹ sau tiêu đề */}
      <div
        className="absolute inset-x-0 top-[8%] mx-auto h-[420px] max-w-[900px]"
        style={{ backgroundImage: `radial-gradient(50% 50% at 50% 50%, rgba(${th.halo},0.14) 0%, rgba(${th.halo},0) 70%)` }}
      />
      {corners.map((c, i) => (
        <HexCorner key={c} side={c} delay={`${0.5 + i}s`} line={th.line} glow={th.glow} />
      ))}
      {strands && (
        <svg viewBox="0 0 1240 520" preserveAspectRatio="xMidYMid slice" className="absolute inset-x-0 top-0 h-[620px] w-full sm:h-[560px]">
          <defs>
            <linearGradient id={gid} x1="0" x2="1">
              <stop offset="0" stopColor={th.line} stopOpacity="0" />
              <stop offset=".3" stopColor={th.line} stopOpacity=".35" />
              <stop offset=".7" stopColor={th.line} stopOpacity=".35" />
              <stop offset="1" stopColor={th.line} stopOpacity="0" />
            </linearGradient>
          </defs>
          {STRANDS.map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke={`url(#${gid})`} strokeWidth={i === 0 ? 1.1 : 0.8} vectorEffect="non-scaling-stroke" />
              {/* Vệt sáng ngắn chạy dọc đường cong, 1 lần */}
              <path
                d={d}
                pathLength={1000}
                fill="none"
                stroke={`rgb(${th.glow})`}
                strokeWidth={1.6}
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
                className="hx-streak"
                style={{ animationDelay: `${0.9 + i * 0.7}s` }}
              />
            </g>
          ))}
        </svg>
      )}
    </div>
  );
}
