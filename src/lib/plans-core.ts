/**
 * Giá gói cho website: ánh xạ thuần (không fetch, không import alias) để test được bằng `node --test`.
 * Nguồn: GET https://app.salongo.eu/api/public/plans?currency=CZK. Lỗi / chưa có endpoint → FALLBACK_PLANS.
 */

/**
 * Gói "Chỉ EET" (chủ chốt 25/12/2026): DESK = EET Solo (1 IČO, 999 Kč/năm), EET_MINI 3 IČO, EET_TEAM 7, EET_PLUS 15,
 * EET_MAX không giới hạn IČO. Chỉ bán theo năm, chỉ tính tiền + EET + doanh thu + voucher, nhiều thiết bị, không tài khoản thợ.
 * Gói "Đầy đủ tính năng": BASIC, PRO, PREMIUM, PLATINUM.
 */
export type PlanCode = "DESK" | "EET_MINI" | "EET_TEAM" | "EET_PLUS" | "EET_MAX" | "BASIC" | "PRO" | "PREMIUM" | "PLATINUM";

/** Mã các gói chỉ EET, nhỏ trước. */
export const EET_CODES: readonly PlanCode[] = ["DESK", "EET_MINI", "EET_TEAM", "EET_PLUS", "EET_MAX"];
export const isEetCode = (code: string): boolean => (EET_CODES as readonly string[]).includes(code);

/** Giới hạn số lượng của gói đầy đủ (app limitsJson, chủ chốt 25/12/2026); null = không giới hạn. */
export type PlanCounts = { loyaltyCards: number | null; reviewEmailsPerMonth: number | null; loyaltyEvents: number | null };

export type SitePlan = {
  code: PlanCode;
  /** Giá phải trả / tháng (CZK), đã trừ giảm giá theo tháng nếu có */
  monthly: number;
  /** Giá gốc / tháng trước giảm giá (CZK); null = gói không giảm giá */
  listMonthly: number | null;
  /** % giảm theo tháng (nhãn "-20%"); null = không giảm */
  monthlyDiscountPct: number | null;
  /** Tổng trả theo năm (CZK); null = gói không bán theo năm */
  yearly: number | null;
  /** % giảm khi trả theo năm (để hiện nhãn "-10%"); null = không có */
  yearlyDiscountPct: number | null;
  /** Nhân viên mỗi chi nhánh; null = không giới hạn */
  staff: number | null;
  /** Số chi nhánh; null = không giới hạn. Mọi chi nhánh trong giới hạn dùng chung 1 gói (app 2026-12-01). */
  branches: number | null;
  /** Email marketing mỗi tháng cho cả gói (mọi chi nhánh dùng chung); 0 = gói không có. Không có "không giới hạn". */
  marketing: number;
  /** Số IČO tối đa của tiệm trong gói (app hỗ trợ nhiều IČO, chủ chốt 04/12/2026); thêm IČO: PLAN_EXTRA_ICO_CZK mỗi IČO. */
  icos: number;
  highlighted: boolean;
  /** true = gói chỉ bán theo năm (Studio): giá chính là `yearly`, không có kỳ tháng. */
  yearlyOnly: boolean;
  /** Trả trước 2 / 3 năm (chủ chốt 17/12/2026), ngắn trước; [] = gói chỉ bán tháng / 1 năm. */
  terms: SiteTerm[];
  /** "desk" = gói chỉ EET; "salon" = gói đầy đủ tính năng. */
  kind: "desk" | "salon";
  /** Thẻ tích điểm / email xin đánh giá mỗi tháng / sự kiện tích điểm cùng lúc (gói đầy đủ). */
  counts: PlanCounts;
  /** Trang đặt lịch theo giao diện riêng của tiệm (màu, mẫu, ảnh): từ Pro. */
  bookingPageDesign: boolean;
  /** Phí SalonGo trên khoản khách trả online (cọc / trả trước): % và tối thiểu (Kč). null = gói EET (không có lịch online). */
  onlineFee: { percent: number; min: number } | null;
};

/** Một kỳ trả trước nhiều năm: tổng tiền cả kỳ (CZK) và % giảm, đúng số app tính (Admin → Gói). */
export type SiteTerm = { years: number; total: number; discountPct: number };

/** Giá mỗi IČO thêm ngoài số IČO có trong gói salon (CZK / tháng, chủ chốt 04/12/2026). */
export const PLAN_EXTRA_ICO_CZK = 99;

/**
 * Gói "Bàn" (mã DESK trong app): cho người thuê bàn / ghế trong salon có IČO riêng. Chỉ tính tiền, hoá đơn,
 * doanh thu và EET bằng chứng chỉ của chính họ, không có lịch hẹn. Không nằm trong `plans` (bảng so sánh,
 * "giá từ …" và các gói salon giữ nguyên); web giới thiệu nó ở mục riêng.
 */
export type DeskPlan = {
  monthly: number;
  listMonthly: number | null;
  monthlyDiscountPct: number | null;
  yearly: number | null;
  yearlyDiscountPct: number | null;
  /** Trả trước 2 / 3 năm (Studio −5 % / −10 %, chủ chốt 17/12/2026); [] khi app chưa bán. */
  terms: SiteTerm[];
  /**
   * true = app đang bán gói (API trả về mã DESK): web hiện nút đăng ký / mua.
   * false = app chưa bán (API không có DESK, hoặc đang dùng giá dự phòng): web hiện "Sắp ra mắt" và giá dự kiến,
   * không có nút dẫn vào màn mua gói không tồn tại.
   */
  live: boolean;
  /**
   * true = gói chỉ bán theo năm (app gửi yearlyOnly; chủ chốt 01/12/2026: gói IČO riêng 899 Kč/năm vì phí thẻ ăn
   * 13–14 Kč mỗi lần trả 99 Kč/tháng). Khi đó giá chính là `yearly`; `monthly` chỉ để hiện "khoảng … Kč/tháng".
   */
  yearlyOnly: boolean;
};

/** Giá chính của gói IČO riêng: giá năm nếu chỉ bán theo năm, không thì giá tháng. */
export function deskHeadline(desk: DeskPlan): number {
  return desk.yearlyOnly && desk.yearly !== null ? desk.yearly : desk.monthly;
}

export type SitePlans = {
  trialDays: number;
  plans: SitePlan[];
  desk: DeskPlan;
  source: "api" | "fallback";
};

const CODES: readonly PlanCode[] = [...EET_CODES, "BASIC", "PRO", "PREMIUM", "PLATINUM"];

const NO_COUNTS: PlanCounts = { loyaltyCards: null, reviewEmailsPerMonth: null, loyaltyEvents: null };
/** Giới hạn số lượng khi app chưa gửi `counts` (chủ chốt 28/12/2026): Basic 300, Pro 2 000 thẻ tích điểm; sự kiện + email xin đánh giá không giới hạn; Premium + Platinum không giới hạn. */
const FALLBACK_COUNTS: Partial<Record<PlanCode, PlanCounts>> = {
  BASIC: { loyaltyCards: 300, reviewEmailsPerMonth: null, loyaltyEvents: null },
  PRO: { loyaltyCards: 2000, reviewEmailsPerMonth: null, loyaltyEvents: null },
};
const DESIGN_CODES: readonly PlanCode[] = ["PRO", "PREMIUM", "PLATINUM"];
/** Phí thanh toán online khi app chưa gửi (chủ chốt 25/12/2026, khớp salongo-production prepay-core FEE_BPS_BY_PLAN). */
const FALLBACK_ONLINE_FEE: Partial<Record<PlanCode, number>> = { BASIC: 8, PRO: 5, PREMIUM: 4.5, PLATINUM: 4 };
const FALLBACK_ONLINE_FEE_MIN = 15;
function onlineFeeOf(raw: Record<string, unknown> | null, code: PlanCode): SitePlan["onlineFee"] {
  const f = raw?.onlinePaymentFee as { percent?: unknown; minCents?: unknown } | null | undefined;
  if (raw && "onlinePaymentFee" in raw && f === null) return null;
  if (f && typeof f.percent === "number" && f.percent > 0 && f.percent < 100 && typeof f.minCents === "number" && f.minCents >= 0) {
    return { percent: f.percent, min: Math.round(f.minCents / 100) };
  }
  const pct = FALLBACK_ONLINE_FEE[code];
  return pct ? { percent: pct, min: FALLBACK_ONLINE_FEE_MIN } : null;
}

/** Mã gói Bàn trong app (SubscriptionPlan.code). */
export const DESK_CODE = "DESK";

/** Giá dự phòng của gói Studio (mã DESK; chốt 15/12/2026: chỉ bán theo năm, 999 Kč/năm). */
export const FALLBACK_DESK: DeskPlan = {
  monthly: 83.25,
  listMonthly: null,
  monthlyDiscountPct: null,
  yearly: 999,
  yearlyDiscountPct: null,
  // Kỳ nhiều năm chỉ hiện khi app gửi (Admin → Gói đã bật): giá dự phòng không hứa kỳ chưa bán.
  terms: [],
  live: false,
  yearlyOnly: true,
};

// Khớp với các gói trong app (gói 2026-12, quyết định của chủ 01/12/2026). Trả theo năm giảm 10%.
const FALLBACK_DISCOUNT = 10;
const fb = (code: PlanCode, monthly: number, staff: number | null, branches: number | null, marketing: number, highlighted: boolean): SitePlan => ({
  code,
  monthly,
  listMonthly: null,
  monthlyDiscountPct: null,
  yearly: Math.floor(monthly * 12 * (1 - FALLBACK_DISCOUNT / 100)), // như app: làm tròn xuống Kč
  yearlyDiscountPct: FALLBACK_DISCOUNT,
  staff,
  branches,
  marketing,
  icos: FALLBACK_ICOS[code],
  highlighted,
  yearlyOnly: false,
  terms: [],
  kind: "salon",
  counts: FALLBACK_COUNTS[code] ?? NO_COUNTS,
  bookingPageDesign: DESIGN_CODES.includes(code),
  onlineFee: onlineFeeOf(null, code),
});

/** IČO của gói EET khi app chưa gửi số. 999+ = không giới hạn (EET Max). */
const EET_DEFAULT_ICOS: Partial<Record<PlanCode, number>> = { DESK: 1, EET_MINI: 3, EET_TEAM: 7, EET_PLUS: 15, EET_MAX: 999 };
/** Từ số này trở lên web ghi "Không giới hạn IČO" (app lưu EET Max là 999). */
export const UNLIMITED_ICOS = 999;
/** Số thợ tối đa của gói EET (cả gói, chủ chốt 30/12/2026): Solo/Mini/Team 20, Plus 30, Max không giới hạn. */
const EET_DEFAULT_STAFF: Partial<Record<PlanCode, number | null>> = { DESK: 20, EET_MINI: 20, EET_TEAM: 20, EET_PLUS: 30, EET_MAX: null };
const eetStaffOf = (code: PlanCode): number | null => (code in EET_DEFAULT_STAFF ? EET_DEFAULT_STAFF[code]! : 20);

/** Giới hạn của gói EET khi app chưa gửi số: 1 chi nhánh, không email marketing (thợ: không có tài khoản thợ). */
const STUDIO_DEFAULT_LIMITS = { staff: 20 as number | null, branches: 1 as number | null, icos: 1, marketing: 0 };

/** Gói chỉ EET: giá và giới hạn lấy từ app (Admin → Gói); thiếu số thì dùng mặc định. */
const studioPlan = (
  price: Omit<DeskPlan, "live" | "yearlyOnly">,
  yearlyOnly: boolean,
  limits: { staff: number | null; branches: number | null; icos: number; marketing: number } = STUDIO_DEFAULT_LIMITS,
  code: PlanCode = "DESK",
): SitePlan => ({
  code,
  kind: "desk",
  counts: NO_COUNTS,
  bookingPageDesign: false,
  onlineFee: null,
  ...price,
  staff: limits.staff,
  branches: limits.branches,
  marketing: limits.marketing,
  icos: limits.icos,
  highlighted: false,
  yearlyOnly,
});

/** IČO tối đa theo gói khi app chưa gửi số (maxIcos): Basic 2, Pro 6, Premium 10, Platinum 20 (chủ chốt 04/12/2026). */
const FALLBACK_ICOS: Record<PlanCode, number> = { DESK: 1, EET_MINI: 3, EET_TEAM: 7, EET_PLUS: 15, EET_MAX: 999, BASIC: 2, PRO: 6, PREMIUM: 10, PLATINUM: 20 };

/** Email marketing / tháng theo gói khi app chưa gửi số (app cũ): như gói 2026-12. */
const FALLBACK_MARKETING: Record<PlanCode, number> = { DESK: 0, EET_MINI: 0, EET_TEAM: 0, EET_PLUS: 0, EET_MAX: 0, BASIC: 300, PRO: 1500, PREMIUM: 5000, PLATINUM: 10000 };

/** Gói EET dự phòng (chủ chốt 25/12/2026, chỉ bán theo năm). */
const eetFallback = (code: PlanCode, yearly: number): SitePlan =>
  studioPlan({ ...FALLBACK_DESK, monthly: Math.round((yearly / 12) * 100) / 100, yearly }, true, { ...STUDIO_DEFAULT_LIMITS, staff: eetStaffOf(code), icos: EET_DEFAULT_ICOS[code] ?? 1 }, code);

export const FALLBACK_PLANS: SitePlans = {
  trialDays: 14,
  plans: [
    studioPlan(FALLBACK_DESK, true),
    eetFallback("EET_MINI", 1990),
    eetFallback("EET_TEAM", 2990),
    eetFallback("EET_PLUS", 4990),
    eetFallback("EET_MAX", 7990),
    fb("BASIC", 199, 3, 1, 300, false),
    fb("PRO", 599, 8, 2, 1500, true),
    fb("PREMIUM", 999, 20, 3, 5000, false),
    fb("PLATINUM", 1599, 45, 5, 10000, false),
  ],
  desk: FALLBACK_DESK,
  source: "fallback",
};

const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null;
const posInt = (v: unknown): v is number => typeof v === "number" && Number.isInteger(v) && v > 0;
const limit = (v: unknown): number | null | undefined => (v === null ? null : posInt(v) ? v : undefined);
/** IČO mỗi chi nhánh: app gửi maxIcoPerBranch (bản cũ: maxIcos). */
const icosOf = (raw: Record<string, unknown>): number | null =>
  posInt(raw.maxIcoPerBranch) ? raw.maxIcoPerBranch : posInt(raw.maxIcos) ? raw.maxIcos : null;
const countOf = (v: unknown): number | null | undefined => (v === null ? null : typeof v === "number" && Number.isInteger(v) && v >= 0 ? v : undefined);
/** `counts` của app; app cũ không gửi → số mặc định theo mã gói. */
function countsOf(raw: Record<string, unknown>, code: PlanCode): PlanCounts {
  const fb = FALLBACK_COUNTS[code] ?? NO_COUNTS;
  if (!isObj(raw.counts)) return fb;
  const c = raw.counts;
  const pick = (k: keyof PlanCounts) => {
    const v = countOf(c[k]);
    return v === undefined ? fb[k] : v;
  };
  return { loyaltyCards: pick("loyaltyCards"), reviewEmailsPerMonth: pick("reviewEmailsPerMonth"), loyaltyEvents: pick("loyaltyEvents") };
}

/**
 * Đọc JSON của /api/public/plans. Trả null khi sai hợp đồng (người gọi dùng FALLBACK_PLANS).
 * yearlyPriceCents dùng nguyên giá app gửi (không tự làm tròn).
 */
type Price = Omit<DeskPlan, "live" | "yearlyOnly">;

/** Giá của một gói trong JSON của app (cents → CZK). null = sai hợp đồng. */
function mapPrice(raw: Record<string, unknown>): Price | null {
  const monthlyCents = raw.monthlyPriceCents;
  if (!posInt(monthlyCents)) return null;
  const yearlyCents = raw.yearlyPriceCents;
  if (yearlyCents !== null && yearlyCents !== undefined && !posInt(yearlyCents)) return null;
  const pct = raw.yearlyDiscountPct;
  // Giảm giá theo tháng (tuỳ chọn): app gửi giá gốc + % thì web hiện giá gốc gạch ngang
  const list = raw.monthlyListPriceCents;
  const hasList = posInt(list) && list > monthlyCents;
  const mPct = raw.monthlyDiscountPct;
  return {
    monthly: monthlyCents / 100,
    listMonthly: hasList ? list / 100 : null,
    monthlyDiscountPct: !hasList
      ? null
      : typeof mPct === "number" && mPct > 0 && mPct < 100
        ? mPct
        : Math.round((1 - monthlyCents / list) * 100),
    yearly: posInt(yearlyCents) ? yearlyCents / 100 : null,
    yearlyDiscountPct: typeof pct === "number" && pct > 0 && pct < 100 ? pct : null,
    terms: mapTerms(raw.terms),
  };
}

/** `terms` của app (2+ năm). App cũ không gửi → []; mục sai bị bỏ qua, không làm hỏng cả gói. */
function mapTerms(v: unknown): SiteTerm[] {
  if (!Array.isArray(v)) return [];
  const out: SiteTerm[] = [];
  for (const t of v) {
    if (!isObj(t) || !posInt(t.years) || t.years < 2 || t.years > 10 || !posInt(t.priceCents)) continue;
    const d = t.discountPct;
    if (out.some((x) => x.years === t.years)) continue;
    out.push({ years: t.years, total: t.priceCents / 100, discountPct: typeof d === "number" && Number.isInteger(d) && d >= 0 && d < 100 ? d : 0 });
  }
  return out.sort((a, b) => a.years - b.years);
}

export function mapPlansResponse(json: unknown): SitePlans | null {
  if (!isObj(json) || json.ok !== true || json.currency !== "CZK" || !Array.isArray(json.plans)) return null;
  const plans: SitePlan[] = [];
  const seen = new Set<string>();
  let desk: DeskPlan | null = null;
  for (const raw of json.plans) {
    if (!isObj(raw)) return null;
    const code = typeof raw.code === "string" ? raw.code.toUpperCase() : "";
    const isDesk = isEetCode(code);
    if (!isDesk && !CODES.includes(code as PlanCode)) continue; // gói lạ: website chưa có nhãn cho nó
    if (seen.has(code)) continue; // mã trùng: giữ bản đầu tiên
    seen.add(code);
    const price = mapPrice(raw);
    if (isDesk) {
      // Gói Bàn sai dữ liệu không được làm hỏng cả bảng giá: bỏ qua, web hiện "Sắp ra mắt"
      if (price) {
        const yearlyOnly = raw.yearlyOnly === true && price.yearly !== null;
        if (code === DESK_CODE) desk = { ...price, live: true, yearlyOnly };
        const st = limit(raw.maxStaff);
        const br = limit(raw.maxLocations);
        const mk = raw.marketingEmailsPerMonth;
        plans.push(
          studioPlan(price, yearlyOnly, {
            staff: st === undefined ? eetStaffOf(code as PlanCode) : st,
            branches: br === undefined ? STUDIO_DEFAULT_LIMITS.branches : br,
            icos: icosOf(raw) ?? EET_DEFAULT_ICOS[code as PlanCode] ?? 1,
            marketing: typeof mk === "number" && Number.isInteger(mk) && mk >= 0 ? mk : STUDIO_DEFAULT_LIMITS.marketing,
          }, code as PlanCode),
        );
      }
      continue;
    }
    if (!price) return null;
    const staff = limit(raw.maxStaff);
    const branches = limit(raw.maxLocations);
    if (staff === undefined || branches === undefined) return null;
    const mk = raw.marketingEmailsPerMonth;
    const marketing = typeof mk === "number" && Number.isInteger(mk) && mk >= 0 ? mk : FALLBACK_MARKETING[code as PlanCode];
    const icos = icosOf(raw) ?? FALLBACK_ICOS[code as PlanCode];
    const design = typeof raw.bookingPageDesign === "boolean" ? raw.bookingPageDesign : DESIGN_CODES.includes(code as PlanCode);
    plans.push({ code: code as PlanCode, ...price, staff, branches, marketing, icos, highlighted: raw.isPopular === true, yearlyOnly: false, kind: "salon", counts: countsOf(raw, code as PlanCode), bookingPageDesign: design, onlineFee: onlineFeeOf(raw, code as PlanCode) });
  }
  if (!plans.some((x) => x.kind === "salon")) return null;
  plans.sort((a, b) => CODES.indexOf(a.code) - CODES.indexOf(b.code));
  return {
    trialDays: posInt(json.trialDays) ? json.trialDays : FALLBACK_PLANS.trialDays,
    plans,
    desk: desk ?? FALLBACK_DESK,
    source: "api",
  };
}

/** Giá thấp nhất / cao nhất theo tháng (JSON-LD AggregateOffer). */
export function priceRange(p: SitePlans): { low: number; high: number; count: number } {
  // Studio chỉ bán theo năm: không tính vào "giá từ … / tháng".
  const m = p.plans.filter((x) => !x.yearlyOnly).map((x) => x.monthly);
  return { low: Math.min(...m), high: Math.max(...m), count: m.length };
}

/** % giảm theo năm để hiện trên nút chuyển tháng/năm: lớn nhất trong các gói (null nếu không gói nào có). */
export function maxYearlyDiscount(p: SitePlans): number | null {
  const v = p.plans.map((x) => x.yearlyDiscountPct).filter((x): x is number => x !== null);
  return v.length ? Math.max(...v) : null;
}

// ---------------------------------------------------------------------------------------------
// Tải giá (logic thuần, fetch truyền vào để test được)

export type PlansFetcher = () => Promise<{ status: number; ok: boolean; json: () => Promise<unknown> }>;
export type PlansLoaderState = { lastGood: SitePlans | null };

/**
 * - 404: endpoint chưa có trên app → lần tải tốt gần nhất nếu có, không thì giá dự phòng.
 * - Lỗi mạng / timeout / 5xx / JSON sai: dùng lần tải tốt gần nhất trong bộ nhớ; nếu chưa có thì
 *   lúc build → giá dự phòng (build không được hỏng), lúc chạy (ISR) → ném lỗi để Next giữ trang tốt cũ
 *   thay vì lưu trang có giá dự phòng.
 */
export async function loadPlans(fetcher: PlansFetcher, state: PlansLoaderState, isBuild: boolean): Promise<SitePlans> {
  const failed = (err: unknown): SitePlans => {
    if (state.lastGood) return state.lastGood;
    if (isBuild) return FALLBACK_PLANS;
    throw err instanceof Error ? err : new Error(String(err));
  };
  let res: Awaited<ReturnType<PlansFetcher>>;
  try {
    res = await fetcher();
  } catch (e) {
    return failed(e);
  }
  // 404 sau khi đã từng tải được (app deploy lỗi, route tạm mất) không được thay giá thật bằng giá dự phòng
  if (res.status === 404) return state.lastGood ?? FALLBACK_PLANS;
  if (!res.ok) return failed(new Error(`plans API HTTP ${res.status}`));
  let mapped: SitePlans | null = null;
  try {
    mapped = mapPlansResponse(await res.json());
  } catch (e) {
    return failed(e);
  }
  if (!mapped) return failed(new Error("plans API: response does not match the contract"));
  state.lastGood = mapped;
  return mapped;
}

// ---------------------------------------------------------------------------------------------
// Số liệu trong văn bản (messages/*.json): {days}, {from}, {discount}, {priceBasic|Pro|Premium|Platinum},
// {staffBasic|Pro|Premium|Platinum}, {branchesBasic|Pro|Premium|Platinum}, {mailsPro|Premium|Platinum} (email marketing
// / tháng), {priceDesk} (gói IČO riêng: giá năm nếu chỉ bán theo năm), {priceDeskMonthly} (giá đó chia 12), {premiumLimits} / {premiumLimitsCap} (giới hạn
// gói Premium thành chữ), {feeMin} (phí thanh toán online tối thiểu mỗi khoản, Kč). Đoạn "[[discount:…]]" chỉ hiện khi có giảm giá theo năm.

const NUMBER_LOCALE: Record<string, string> = { vi: "vi-VN", cs: "cs-CZ", en: "en-GB", de: "de-DE" };

/**
 * Số (giá CZK, số ngày, giới hạn) theo ngôn ngữ của trang: 1.599 (vi), 1,599 (en), 1 599 (cs), 1.599 (de).
 * Dùng chung cho văn bản (planTokens) và thẻ giá, để cùng một giá không hiện hai kiểu trên một trang.
 */
export function formatNumber(n: number, locale: string, maximumFractionDigits = 2): string {
  return new Intl.NumberFormat(NUMBER_LOCALE[locale] ?? "cs-CZ", { maximumFractionDigits }).format(n);
}

export function planTokens(p: SitePlans, locale: string): Record<string, string> {
  const num = (n: number) => formatNumber(n, locale);
  const by = (code: PlanCode) => p.plans.find((x) => x.code === code) ?? FALLBACK_PLANS.plans.find((x) => x.code === code)!;
  const lim = (n: number | null) => (n === null ? "∞" : num(n));
  const discount = maxYearlyDiscount(p);
  return {
    days: num(p.trialDays),
    from: num(priceRange(p).low),
    discount: discount === null ? "" : num(discount),
    priceBasic: num(by("BASIC").monthly),
    pricePro: num(by("PRO").monthly),
    pricePremium: num(by("PREMIUM").monthly),
    pricePlatinum: num(by("PLATINUM").monthly),
    staffBasic: lim(by("BASIC").staff),
    staffPro: lim(by("PRO").staff),
    staffPremium: lim(by("PREMIUM").staff),
    staffPlatinum: lim(by("PLATINUM").staff),
    branchesBasic: lim(by("BASIC").branches),
    branchesPro: lim(by("PRO").branches),
    branchesPremium: lim(by("PREMIUM").branches),
    branchesPlatinum: lim(by("PLATINUM").branches),
    mailsBasic: num(by("BASIC").marketing),
    mailsPro: num(by("PRO").marketing),
    mailsPremium: num(by("PREMIUM").marketing),
    mailsPlatinum: num(by("PLATINUM").marketing),
    premiumLimits: limitsPhrase(by("PREMIUM"), locale, num),
    premiumLimitsCap: capitalize(limitsPhrase(by("PREMIUM"), locale, num)),
    priceDesk: num(deskHeadline(p.desk)),
    /** IČO riêng per month (yearly price / 12 when sold yearly only), for "from 75 Kč/month" wording. */
    priceDeskMonthly: num(p.desk.yearlyOnly && p.desk.yearly !== null ? Math.round(p.desk.yearly / 12) : p.desk.monthly),
    /** Online payment fee minimum per payment (same for every full plan; Basic's row). */
    feeMin: num(by("BASIC").onlineFee?.min ?? FALLBACK_ONLINE_FEE_MIN),
  };
}

const capitalize = (s: string) => (s ? s[0].toLocaleUpperCase() + s.slice(1) : s);

/**
 * Giới hạn của một gói thành cụm từ tự nhiên theo ngôn ngữ, lấy từ số liệu app gửi
 * (để chữ "không giới hạn" không mâu thuẫn với thẻ giá khi app đặt giới hạn cho gói).
 */
export function limitsPhrase(plan: SitePlan, locale: string, num: (n: number) => string): string {
  const s = plan.staff;
  const b = plan.branches;
  const csBranches = (n: number) => (n >= 2 && n <= 4 ? "pobočky" : n === 1 ? "pobočka" : "poboček");
  switch (locale) {
    case "en":
      if (s === null && b === null) return "unlimited staff and locations";
      if (s === null) return `unlimited staff, up to ${num(b!)} locations`;
      if (b === null) return `up to ${num(s)} staff per location, unlimited locations`;
      return `up to ${num(s)} staff per location and ${num(b)} locations`;
    case "cs":
      if (s === null && b === null) return "neomezený personál i\u00a0pobočky";
      if (s === null) return `neomezený personál, až ${num(b!)} ${csBranches(b!)}`;
      if (b === null) return `až ${num(s)} zaměstnanců na pobočku, neomezeně poboček`;
      return `až ${num(s)} zaměstnanců na pobočku a ${num(b)} ${csBranches(b)}`;
    case "de":
      if (s === null && b === null) return "unbegrenzt Mitarbeiter und Filialen";
      if (s === null) return `unbegrenzt Mitarbeiter, bis zu ${num(b!)} Filialen`;
      if (b === null) return `bis zu ${num(s)} Mitarbeiter pro Filiale, unbegrenzt Filialen`;
      return `bis zu ${num(s)} Mitarbeiter pro Filiale und ${num(b)} Filialen`;
    default:
      if (s === null && b === null) return "không giới hạn thợ và chi nhánh";
      if (s === null) return `không giới hạn thợ, tối đa ${num(b!)} chi nhánh`;
      if (b === null) return `tối đa ${num(s)} thợ mỗi chi nhánh, không giới hạn chi nhánh`;
      return `tối đa ${num(s)} thợ mỗi chi nhánh và ${num(b)} chi nhánh`;
  }
}

const TOKEN =
  /\{(days|from|discount|priceBasic|pricePro|pricePremium|pricePlatinum|staffBasic|staffPro|staffPremium|staffPlatinum|branchesBasic|branchesPro|branchesPremium|branchesPlatinum|mailsBasic|mailsPro|mailsPremium|mailsPlatinum|premiumLimits|premiumLimitsCap|priceDesk|priceDeskMonthly|feeMin)\}/g;
const DISCOUNT_PART = /\[\[discount:([\s\S]*?)\]\]/g;

export function fillPlanText(text: string, tokens: Record<string, string>): string {
  if (!text.includes("{") && !text.includes("[[")) return text;
  const withDiscount = text.replace(DISCOUNT_PART, (_, inner: string) => (tokens.discount ? inner : ""));
  return withDiscount.replace(TOKEN, (_, k: string) => tokens[k]);
}

/** Điền số liệu vào toàn bộ messages (giữ nguyên cấu trúc; chỉ tạo object mới khi cần). */
export function fillPlanMessages<T>(messages: T, tokens: Record<string, string>): T {
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") return fillPlanText(v, tokens);
    if (Array.isArray(v)) return v.map(walk);
    if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return walk(messages) as T;
}
