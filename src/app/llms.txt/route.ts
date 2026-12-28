import { KASA_MAX_ICOS, KASA_TIERS } from "@/lib/kasa";
import { getPlans, PLAN_EXTRA_ICO_CZK, priceRange, type SitePlan } from "@/lib/plans";
import { BLOG_LOCALES, postUrl, postsFor } from "@/lib/blog";

const SITE = "https://www.salongo.eu";

// llms.txt (https://llmstxt.org): tóm tắt cho trợ lý AI. Giá và giới hạn gói lấy từ app như trang Bảng giá,
// nên không còn lệch với giá đang bán (trước đây là file tĩnh trong public/).
export const revalidate = 60;

const HEAD = `# SalonGo

> SalonGo is salon management software for nail, hair, lash and beauty salons in Europe, built for Vietnamese-run salons (app in Vietnamese, Czech, Slovak, English, German and French). It runs in the browser, as a desktop app for Windows and macOS (Mac build signed), and in the phone browser. An iPhone and iPad app for signing in to existing accounts is on the App Store (https://apps.apple.com/app/salongo/id6831757876) and an Android app is on Google Play (https://play.google.com/store/apps/details?id=eu.salongo.app). Client booking page languages: Czech, Slovak, English, German, French. Plans differ by staff per location, number of locations and marketing e-mails per month (numbers per plan in the Pricing section below).

Website: https://www.salongo.eu (languages: /vi, /cs, /de, /en). App: https://app.salongo.eu. Support in Vietnamese and Czech: salongosupport@gmail.com, +420 728 568 807. IČO 30241464, Czech Republic.

## Features
- Online booking page for each salon (client picks service, staff and a free time). Auto-confirm: bookings made while the salon is closed are confirmed at once when the staff member is free (on by default); the salon can turn it on for opening hours too. Otherwise the salon confirms in the app.
- Online payments at booking: clients pay a deposit or the full price on the salon's booking page by card, Apple Pay or Google Pay (Stripe). The salon chooses who pays upfront (new clients and past no-shows, or everyone) and how much (fixed, percentage or full price, per service). Cancelled in time = automatic refund; late cancellation or no-show = the salon keeps the deposit. Money is held on the salon's own Stripe account until the visit has taken place; every Monday SalonGo pays out what is released and available at Stripe, and the arrival date depends on Stripe and the bank. SalonGo fee per payment by plan with a minimum per payment, card fees included (shown on each plan on the pricing page); not on EET-only plans.
- Appointment calendar per staff member and as a list, on computer and phone; auto-assign (on by default) gives unassigned bookings to the free staff member with the least work that day; email confirmations and a reminder to clients 1 h before.
- Checkout (POS): cash, card, bank transfer with a payment QR code (QR Platba / EPC), tips recorded on the invoice; receipts for 80 mm printers; invoices exported to PDF.
- Czech EET 2.0 (mandatory from 1 January 2027): set up in 2 steps (upload the DIS+ certificate, enter its password and the sales unit ID); every payment is then reported automatically. Included in every plan at no extra cost.
- Clients: profiles, visit history, VIP / new / lapsed filters, VIP rules, membership/points program, birthdays.
- Email marketing: 10 occasion templates (sale, new service, Christmas, New Year, Valentine's, Women's Day, Easter, Mother's Day, summer, Black Friday), sent only to clients who agreed, with one-click unsubscribe; marketing e-mails per month depend on the plan and are shared by all locations (see Pricing below; none on EET-only plans); birthday reminders for the owner 2 days ahead, to send a birthday offer.
- Reports: overview, revenue by staff/service/payment method, invoices.
- Payroll: each staff member is paid a percentage of their own revenue (optionally per service) or a fixed monthly salary; tips go to the staff member the client tipped or are split equally, as the owner chooses.
- Staff accounts on the phone: staff see only their own schedule for today and the coming days (view only); their own revenue is on a separate page only if the owner allows it. Push notifications in each user's app language.
- Multiple locations in one owner account, with an "All salons" overview; all locations share the owner's one plan (and its trial and expiry) up to the plan's location limit.

`;

// Trang chính theo từng ngôn ngữ (URL giống nhau, chỉ khác tiền tố). Trợ lý AI trả lời bằng ngôn ngữ người hỏi,
// nên đưa link đúng ngôn ngữ: chủ tiệm người Việt → /vi, chủ salon người Séc → /cs.
const SECTIONS = [
  ["", "Home"],
  ["/tinh-nang", "Features"],
  ["/phan-mem-quan-ly-salon", "Salon software guide"],
  ["/giai-phap", "Solutions by salon type"],
  ["/bang-gia", "Pricing"],
  ["/kasa", "SalonGo Kasa: one-time-purchase desktop POS"],
  ["/eet-2-0", "Czech EET 2.0 for salons: what to do by 1 Jan 2027"],
  ["/faq", "FAQ"],
  ["/ve-salongo", "About SalonGo"],
  ["/lien-he", "Contact"],
  ["/website", "Salon websites"],
] as const;
const LANGS = [
  ["vi", "Vietnamese (main language, for Vietnamese salon owners)"],
  ["cs", "Czech"],
  ["en", "English"],
  ["de", "German"],
] as const;
const PAGES = LANGS.map(
  ([l, name]) => `### ${name}\n${SECTIONS.map(([p, t]) => `- [${t}](${SITE}/${l}${p})`).join("\n")}`
).join("\n\n");

// Bài blog (vi / cs): trợ lý AI trích dẫn được câu trả lời chi tiết về EET 2.0 cho salon
const BLOG = BLOG_LOCALES.map(
  (l) => `### ${l === "vi" ? "Vietnamese" : "Czech"}\n${postsFor(l).map(({ v }) => `- [${v.title}](${postUrl(l, v.slug)}): ${v.description}`).join("\n")}`
).join("\n\n");

const OTHER = `- [Facebook page](https://www.facebook.com/people/SalonGo/61583765805698/)
- [Instagram @salongo.eu](https://www.instagram.com/salongo.eu/)
- [App sign-in / sign-up](https://app.salongo.eu)
- [Sitemap](${SITE}/sitemap.xml)
- Salon websites: a website with up to 5 pages for a one-time design fee from 4 999 Kč; hosting is quoted separately. 35+ sample templates (nail, hair, spa, barber, lash & brow, makeup); their demo pages are illustrations only.`;

// Câu trả lời ngắn cho các câu hỏi người dùng hay hỏi trợ lý AI (AEO). Chỉ ghi điều có thật trên website.
const answers = (low: number, trialDays: number) => `## Quick answers
- What is SalonGo? Salon management software (booking, calendar, checkout, Czech EET 2.0, payroll, reports) for nail, hair, lash and beauty salons in Europe, made for Vietnamese-run salons in Czechia.
- Who makes it? SalonGo, a Czech business (IČO 30241464).
- How much does it cost? From ${low} CZK per month; ${trialDays}-day free trial, no card needed. Plans differ in staff, locations and email marketing.
- Does it support Czech EET 2.0 (mandatory from 1 January 2027)? Yes, included in every plan at no extra cost; set up in 2 steps with the DIS+ certificate. No extra cash register hardware is needed.
- Is the app in Vietnamese? Yes. The salon app is in Vietnamese, Czech, Slovak, English, German and French; the client booking page is in Czech, Slovak, English, German and French. Support by phone/email in Vietnamese and Czech.
- Does it work on a phone? Yes, in the phone browser; desktop apps for Windows and macOS; an iPhone and iPad sign-in app is on the App Store (https://apps.apple.com/app/salongo/id6831757876) and an Android app on Google Play (https://play.google.com/store/apps/details?id=eu.salongo.app).
- Does it do SMS reminders or online prepayment? No SMS: confirmations and reminders are by email. Online prepayment: yes, clients can pay a deposit or the full price when booking (card, Apple Pay, Google Pay via Stripe).
- Vietnamese: SalonGo là app quản lý tiệm nail, salon tóc, mi, spa cho người Việt ở Séc và châu Âu: đặt lịch online, tính tiền, EET 2.0, tính lương thợ, báo cáo doanh thu.
- Czech: SalonGo je rezervační systém a pokladna pro nehtová studia, kadeřnictví a kosmetické salony, s EET 2.0, mzdami a přehledy tržeb, česky i vietnamsky.

`;

const limits = (p: SitePlan) => {
  const staff = p.staff === null ? "unlimited staff" : `up to ${p.staff} staff per location`;
  const branches = p.branches === null ? "unlimited locations" : p.branches === 1 ? "1 location" : `up to ${p.branches} locations`;
  const mails = p.marketing > 0 ? `${p.marketing} marketing e-mails a month (shared by all locations)` : "no marketing e-mails";
  const c = p.counts;
  const cnt = (n: number | null, what: string) => (n === null ? `unlimited ${what}` : `${n} ${what}`);
  return `all features; up to ${p.icos} IČO per salon, ${staff}, ${branches} on one shared plan, own login for each staff member, ${mails}, ${cnt(c.loyaltyCards, "loyalty cards")}, ${cnt(c.reviewEmailsPerMonth, "Google review e-mails a month")}, ${c.loyaltyEvents === 1 ? "1 loyalty event" : cnt(c.loyaltyEvents, "loyalty events")} at a time, ${p.bookingPageDesign ? "booking page in the salon's own design" : "standard booking page design"}`;
};
const eetLimits = (p: SitePlan) =>
  `${p.icos >= UNLIMITED_ICOS ? "unlimited IČO" : `${p.icos} IČO`} on any number of devices; checkout, receipts, Czech EET 2.0, revenue, gift vouchers only (no appointments, online booking, clients, loyalty or staff logins)`;

import { PLAN_NAMES as NAMES } from "@/components/pricing2/SalonPlans";
import { UNLIMITED_ICOS } from "@/lib/plans-core";


export async function GET() {
  const plans = await getPlans();
  const lines = plans.plans.map((p) => {
    const list = p.listMonthly ? ` (regular price ${p.listMonthly}, now ${p.monthlyDiscountPct}% off)` : "";
    const yearly = p.yearly ? `; yearly ${p.yearly} CZK` : "";
    if (p.kind === "desk") return `- ${NAMES[p.code]} (EET only plan): ${p.yearly ?? p.monthly * 12} CZK per year only: ${eetLimits(p)}.`;
    return `- ${NAMES[p.code]} ${p.monthly}${list}${yearly}: ${limits(p)}.`;
  });
  const discount = Math.max(0, ...plans.plans.map((p) => p.yearlyDiscountPct ?? 0));
  const pricing = [
    "## Pricing (CZK per month, live from the app)",
    ...lines,
    `- ${discount ? `Paying yearly saves up to ${discount}%. ` : ""}New salons get a ${plans.trialDays}-day free trial, no card needed. Plans are renewed in the app (Plan screen).`,
    `- One salon can hold several IČO (e.g. self-employed nail technicians with their own IČO): each plan includes a number of IČO (see above); each extra IČO is ${PLAN_EXTRA_ICO_CZK} CZK per month.`,
    `- SalonGo Kasa, one-time per computer (not a subscription), priced by the most IČO on that computer: ${KASA_TIERS.map((t) => `up to ${t.icos} IČO ${t.price} CZK`).join(", ")}; more than ${KASA_MAX_ICOS} IČO: call SalonGo for a custom package. Desktop POS for Windows and macOS for Czech salons. Only checkout, receipts, Czech EET 2.0, income & expenses (CSV/Excel/PDF export), services & prices, staff revenue and a simple customer list; data stays on the salon's computer with a daily encrypted backup. No appointments, online booking or phones (that is SalonGo). Details: https://www.salongo.eu/en/kasa`,
  ].join("\n");
  const body = `${HEAD}${answers(priceRange(plans).low, plans.trialDays)}${pricing}\n\n## Pages\n${PAGES}\n\n## Blog (guides for salon owners)\n${BLOG}\n\n## Other\n${OTHER}\n`;
  return new Response(body, {
    headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=0, s-maxage=60, stale-while-revalidate=300" },
  });
}
