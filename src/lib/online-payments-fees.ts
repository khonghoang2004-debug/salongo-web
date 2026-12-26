/**
 * Phí thanh toán online của SalonGo (khách trả cọc / trả trước khi đặt lịch online), chép từ app:
 * salongo-production src/lib/online-payments/prepay-core.ts. Dùng cho điều 9a trên trang Điều khoản.
 * Bảng giá lấy phí trực tiếp từ API của app (onlinePaymentFee), không dùng file này.
 */
export const FEE_BPS_BY_PLAN: Record<string, number> = {
  DESK: 700,
  STUDIO: 700,
  EET_MINI: 700,
  EET_TEAM: 700,
  EET_PLUS: 700,
  EET_MAX: 700,
  TRIAL: 800,
  BASIC: 800,
  PRO: 500,
  PREMIUM: 450,
  PLATINUM: 400,
};
/** Phí tối thiểu mỗi khoản: 15 Kč. */
export const MIN_FEE_MINOR = 1_500;
/** Khi hoàn tiền, tiệm chịu phí thẻ Stripe (1,5 % + 6,50 Kč), tối thiểu 12 Kč. */
export const FEE_KEPT_ON_REFUND_MINOR = 1_200;
export const STRIPE_CARD_COST_BPS = 150;
export const STRIPE_CARD_COST_FIXED_MINOR = 650;
