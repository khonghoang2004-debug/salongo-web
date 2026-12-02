/**
 * Nền hero trang chủ (premium 2026-12): đỏ đô đậm, tổ ong vàng gold mảnh ở hai góc trên,
 * vệt sáng lướt qua lưới tổ ong và chạy dọc vài đường cong vàng — mỗi hiệu ứng chạy 1 lần khi tải trang.
 * Tắt chuyển động khi người dùng bật giảm chuyển động (xem globals.css: .hx-*).
 */

/** Ô lục giác cạnh 14 px, nét vàng gold. Dùng làm ảnh nền và làm mask cho vệt sáng. */
const hexTile = (stroke: string, a = 14) => {
  const w = +(a * Math.sqrt(3)).toFixed(3);
  const h = w / 2;
  return `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${3 * a}"><path d="M${h} 0 L${w} ${a / 2} L${w} ${1.5 * a} L${h} ${2 * a} L0 ${1.5 * a} L0 ${a / 2} Z M${h} ${2 * a} L${h} ${3 * a}" fill="none" stroke="${stroke}" stroke-width="0.9"/></svg>`,
  )}")`;
};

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
  /** Web Studio: xanh lục rừng + vàng gold (như mẫu Aurel) */
  forest: { base: "bg-[radial-gradient(120%_90%_at_80%_0%,#0f3d2e_0%,#082419_50%,#03110b_100%)]", line: "#d4af37", glow: "245,230,168", halo: "212,175,55" },
  /** Tím platinum (dự phòng) */
  platinum: { base: "bg-[radial-gradient(120%_90%_at_80%_0%,#2a0c4e_0%,#120822_48%,#07050c_100%)]", line: "#a78bfa", glow: "237,233,254", halo: "167,139,250" },
  /** Gói IČO riêng: xanh teal như thẻ trong app */
  teal: { base: "bg-[radial-gradient(120%_90%_at_20%_0%,#0f4f4c_0%,#0b2f2d_50%,#051716_100%)]", line: "#5eead4", glow: "204,251,241", halo: "45,212,191" },
  /** EET 2.0: xanh lục đậm, nhấn xanh bạc hà (màu "đã gửi" của hoá đơn) */
  emerald: { base: "bg-[radial-gradient(120%_90%_at_80%_0%,#14432f_0%,#0b2a1e_50%,#04120c_100%)]", line: "#9bd3b4", glow: "220,245,232", halo: "155,211,180" },
  /** Kasa: mận đen (máy tính tiền của tiệm), nhấn vàng */
  plum: { base: "bg-[radial-gradient(120%_90%_at_30%_0%,#3b1624_0%,#22101a_50%,#0d070a_100%)]", line: "#d4af37", glow: "245,230,168", halo: "212,175,55" },
} as const;
export type HeroTheme = keyof typeof HERO_THEMES;

/**
 * Chi tiết riêng từng trang: cùng ngôn ngữ nhưng khác một chút (cỡ ô tổ ong, bộ đường cong,
 * góc và hướng vệt sáng, vài ngôi sao lấp lánh). Đừng quá giống, cũng đừng quá khác.
 */
type Star = [x: string, y: string, size: number];
type Motif = { hex: number; lines: keyof typeof STRAND_SETS; angle: number; reverse?: boolean; dashed?: boolean; stars?: Star[] };
export const HERO_MOTIFS = {
  home: { hex: 14, lines: "a", angle: 105 },
  solutions: { hex: 14, lines: "b", angle: 75, reverse: true },
  about: { hex: 16, lines: "c", angle: 105, stars: [["90%", "16%", 9], ["84%", "72%", 6]] },
  downloads: { hex: 12, lines: "d", angle: 90, stars: [["86%", "24%", 9], ["94%", "62%", 6], ["78%", "10%", 5]] },
  features: { hex: 14, lines: "d", angle: 120 },
  faq: { hex: 18, lines: "b", angle: 60, reverse: true },
  pricing: { hex: 12, lines: "b", angle: 105, stars: [["74%", "20%", 10], ["88%", "44%", 6], ["62%", "70%", 5]] },
  studio: { hex: 16, lines: "c", angle: 80, reverse: true, stars: [["46%", "7%", 8], ["95%", "14%", 7], ["58%", "93%", 6], ["3%", "95%", 5]] },
  desk: { hex: 14, lines: "d", angle: 120, reverse: true },
  eet: { hex: 13, lines: "a", angle: 95, dashed: true },
  kasa: { hex: 15, lines: "c", angle: 70, stars: [["84%", "22%", 9], ["93%", "60%", 6]] },
  contact: { hex: 15, lines: "b", angle: 120, reverse: true, stars: [["80%", "30%", 8]] },
} satisfies Record<string, Motif>;
export type HeroMotif = keyof typeof HERO_MOTIFS;

const fade = (at: string) => `radial-gradient(ellipse 100% 100% at ${at}, #000 0%, rgba(0,0,0,.6) 35%, transparent 70%)`;

function HexCorner({ side, delay, line, glow, motif }: { side: "left" | "right"; delay: string; line: string; glow: string; motif: Motif }) {
  const HEX_TILE = hexTile(line, motif.hex);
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
          animationDirection: motif.reverse ? "reverse" : undefined,
          backgroundImage: `linear-gradient(${motif.angle}deg, rgba(${glow},0) 38%, rgba(${glow},.95) 50%, rgba(${glow},0) 62%)`,
          WebkitMaskImage: `${HEX_TILE}, ${fade(at)}`,
          maskImage: `${HEX_TILE}, ${fade(at)}`,
          WebkitMaskComposite: "source-in",
          maskComposite: "intersect",
        }}
      />
    </>
  );
}

const STRAND_SETS = {
  a: [
    "M-40 140 C 180 40, 360 280, 640 170 S 1000 60, 1300 230",
    "M-60 300 C 220 210, 440 400, 720 280 S 1060 160, 1320 340",
    "M820 -20 C 900 120, 1060 180, 1300 120",
  ],
  b: [
    "M-40 380 C 160 260, 320 100, 580 160 S 920 320, 1290 110",
    "M60 470 C 300 360, 540 420, 780 300 S 1110 100, 1300 190",
    "M-30 40 C 120 110, 260 60, 420 -20",
  ],
  c: [
    "M-40 220 C 240 120, 420 120, 640 220 S 1020 340, 1300 200",
    "M200 -30 C 300 120, 240 300, 460 380 S 860 360, 1010 520",
  ],
  d: [
    "M-40 90 C 260 160, 520 40, 780 120 S 1120 260, 1300 180",
    "M-40 260 C 220 330, 480 220, 760 300 S 1100 420, 1300 360",
    "M-40 420 C 300 470, 640 380, 920 450 S 1200 520, 1300 500",
  ],
} as const;

export function HeroFx({
  theme = "burgundy",
  motif: motifKey = "home",
  corners = ["right", "left"],
  strands = true,
}: {
  theme?: HeroTheme;
  /** Chi tiết riêng của trang (xem HERO_MOTIFS) */
  motif?: HeroMotif;
  /** Góc có tổ ong (trên). Mỗi trang chọn khác nhau để không giống hệt nhau. */
  corners?: ("left" | "right")[];
  strands?: boolean;
}) {
  const th = HERO_THEMES[theme];
  const motif: Motif = HERO_MOTIFS[motifKey];
  const gid = `hx-line-${theme}-${motifKey}`;
  return (
    <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className={`absolute inset-0 ${th.base}`} />
      {/* Quầng rất nhẹ sau tiêu đề */}
      <div
        className="absolute inset-x-0 top-[8%] mx-auto h-[420px] max-w-[900px]"
        style={{ backgroundImage: `radial-gradient(50% 50% at 50% 50%, rgba(${th.halo},0.14) 0%, rgba(${th.halo},0) 70%)` }}
      />
      {corners.map((c, i) => (
        <HexCorner key={c} side={c} delay={`${0.5 + i}s`} line={th.line} glow={th.glow} motif={motif} />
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
          {STRAND_SETS[motif.lines].map((d, i) => (
            <g key={i}>
              <path d={d} fill="none" stroke={`url(#${gid})`} strokeWidth={i === 0 ? 1.1 : 0.8} strokeDasharray={motif.dashed && i > 0 ? "3 7" : undefined} vectorEffect="non-scaling-stroke" />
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
      {/* Vài ngôi sao 4 cánh lấp lánh một lần rồi sáng mờ */}
      {motif.stars?.map(([x, y, size], i) => (
        <svg
          key={i}
          viewBox="0 0 20 20"
          className="hx-star absolute"
          style={{ left: x, top: y, width: size * 2, height: size * 2, animationDelay: `${1.2 + i * 0.45}s` }}
        >
          <path d="M10 0 C10.9 6.6 13.4 9.1 20 10 C13.4 10.9 10.9 13.4 10 20 C9.1 13.4 6.6 10.9 0 10 C6.6 9.1 9.1 6.6 10 0 Z" fill={`rgb(${th.glow})`} />
        </svg>
      ))}
    </div>
  );
}
