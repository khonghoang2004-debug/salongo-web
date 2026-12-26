import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { APP_URL } from "./app-links";
import { loadPlans, visiblePlans, type PlansLoaderState, type SitePlans } from "./plans-core";

export { FALLBACK_PLANS, PLAN_EXTRA_ICO_CZK, FALLBACK_DESK, deskHeadline, formatNumber, priceRange, maxYearlyDiscount, type DeskPlan, type SitePlan, type SitePlans } from "./plans-core";

// PLANS_API_URL chỉ để thử với API giả ở máy local; mặc định là API thật của app
const PLANS_API = process.env.PLANS_API_URL || `${APP_URL}/api/public/plans?currency=CZK`;
// API của app được CDN giữ 10 phút; thêm số phút hiện tại vào URL để mỗi lần web làm mới đều lấy giá mới nhất
const freshUrl = () => `${PLANS_API}${PLANS_API.includes("?") ? "&" : "?"}m=${Math.floor(Date.now() / 60000)}`;

const state: PlansLoaderState = { lastGood: null };

/**
 * Giá gói lấy từ app (ISR: làm mới tối đa 1 phút một lần, chờ tối đa 3 s). Quy tắc dự phòng: xem loadPlans.
 * Chưa có endpoint (404) → giá cố định FALLBACK_PLANS; lỗi tạm thời lúc ISR → ném lỗi, Next giữ trang cũ.
 */
export function getPlans(): Promise<SitePlans> {
  return loadPlans(
    () =>
      fetch(freshUrl(), {
        next: { revalidate: 60 },
        signal: AbortSignal.timeout(3000),
        headers: { accept: "application/json" },
      }),
    state,
    process.env.NEXT_PHASE === PHASE_PRODUCTION_BUILD,
  ).then(visiblePlans);
}
