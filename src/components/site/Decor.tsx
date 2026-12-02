/**
 * Hoạ tiết nền tinh tế cho các khoảng trống lớn (premium 2026-12).
 * - <Honeycomb>: lưới tổ ong mảnh ở một góc khối tối, mờ dần vào giữa.
 * - <Strands>: vài đường cong mảnh "lộn xộn có chủ ý" trên nền trắng hoặc tối.
 * Chỉ để trang trí: aria-hidden, không bắt chuột, không ảnh hưởng bố cục (absolute).
 * Nằm dưới nội dung (-z-10): khối cha cần `isolate` (hoặc relative + z-index) để không lọt xuống dưới nền của khối cha.
 */

type Tone = "gold" | "platinum" | "light" | "ink";

const STROKE: Record<Tone, string> = {
  gold: "#d4af37",
  platinum: "#c4b5fd",
  light: "#ffffff",
  ink: "#800020",
};

type Corner = "tr" | "tl" | "br" | "bl";

const CORNER: Record<Corner, string> = {
  tr: "right-0 top-0",
  tl: "left-0 top-0",
  br: "right-0 bottom-0",
  bl: "left-0 bottom-0",
};

/** Tâm vùng đậm của mask nằm ở đúng góc, mờ dần ra phía trong. */
const MASK_AT: Record<Corner, string> = {
  tr: "100% 0%",
  tl: "0% 0%",
  br: "100% 100%",
  bl: "0% 100%",
};

export function Honeycomb({
  corner = "tr",
  tone = "gold",
  opacity = 0.32,
  className = "",
  id,
}: {
  corner?: Corner;
  tone?: Tone;
  opacity?: number;
  className?: string;
  /** id riêng cho pattern khi có nhiều tổ ong trên một trang */
  id: string;
}) {
  const mask = `radial-gradient(ellipse 100% 100% at ${MASK_AT[corner]}, #000 0%, rgba(0,0,0,.55) 38%, transparent 72%)`;
  return (
    <svg
      aria-hidden
      focusable="false"
      className={`pointer-events-none absolute -z-10 ${CORNER[corner]} h-[260px] w-[300px] sm:h-[360px] sm:w-[440px] ${className}`}
      style={{ opacity, WebkitMaskImage: mask, maskImage: mask }}
    >
      <defs>
        {/* Lục giác đỉnh nhọn, cạnh 14 px: ô lặp 24.25 × 42 */}
        <pattern id={id} width="24.249" height="42" patternUnits="userSpaceOnUse">
          <path
            d="M12.124 0 L24.249 7 L24.249 21 L12.124 28 L0 21 L0 7 Z M12.124 28 L12.124 42"
            fill="none"
            stroke={STROKE[tone]}
            strokeWidth="0.8"
          />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${id})`} />
    </svg>
  );
}

/**
 * Ba đường cong mảnh chạy chéo, mỗi đường mờ dần ở hai đầu.
 * `variant` đổi bộ đường để hai khối gần nhau không giống hệt nhau.
 */
const PATHS: Record<"a" | "b", string[]> = {
  a: [
    "M-40 120 C 180 20, 360 260, 620 150 S 980 40, 1280 210",
    "M-60 260 C 220 180, 420 360, 700 250 S 1040 140, 1300 320",
    "M200 -20 C 320 120, 260 260, 480 330 S 860 300, 1000 420",
  ],
  b: [
    "M-40 320 C 160 220, 300 60, 560 120 S 900 300, 1280 80",
    "M80 420 C 300 300, 520 380, 760 260 S 1100 60, 1300 160",
    "M900 -30 C 980 120, 1120 160, 1290 120",
  ],
};

export function Strands({
  tone = "ink",
  variant = "a",
  opacity = 0.14,
  className = "",
  id,
}: {
  tone?: Tone;
  variant?: "a" | "b";
  opacity?: number;
  className?: string;
  id: string;
}) {
  const c = STROKE[tone];
  return (
    <svg
      aria-hidden
      focusable="false"
      viewBox="0 0 1240 420"
      preserveAspectRatio="xMidYMid slice"
      className={`pointer-events-none absolute inset-0 -z-10 h-full w-full ${className}`}
      style={{ opacity }}
    >
      <defs>
        <linearGradient id={id} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor={c} stopOpacity="0" />
          <stop offset=".25" stopColor={c} stopOpacity="1" />
          <stop offset=".75" stopColor={c} stopOpacity="1" />
          <stop offset="1" stopColor={c} stopOpacity="0" />
        </linearGradient>
      </defs>
      {PATHS[variant].map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={`url(#${id})`}
          strokeWidth={i === 0 ? 1.2 : 0.8}
          vectorEffect="non-scaling-stroke"
          strokeDasharray={i === 2 ? "2 6" : undefined}
        />
      ))}
    </svg>
  );
}

/** Đường kẻ vàng gold mảnh, mờ hai đầu: dưới tiêu đề hoặc mép trên khối tối. */
export function GoldRule({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`block h-px bg-[linear-gradient(90deg,transparent,#b8912f_20%,#f5e6a8_50%,#b8912f_80%,transparent)] ${className}`}
    />
  );
}
