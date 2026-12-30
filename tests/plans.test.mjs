// Ánh xạ giá gói từ app (src/lib/plans-core.ts): `npm test` (Node 22.6+, chạy thẳng file .ts nhờ --experimental-strip-types)
import { test } from "node:test";
import assert from "node:assert/strict";
import { FALLBACK_PLANS, fillPlanMessages, formatNumber, fillPlanText, loadPlans, mapPlansResponse, maxYearlyDiscount, planTokens, priceRange } from "../src/lib/plans-core.ts";

const ok = {
  ok: true,
  currency: "CZK",
  trialDays: 120,
  updatedAt: "2026-11-12T10:00:00.000Z",
  plans: [
    { code: "PREMIUM", name: "Premium", isPopular: false, monthlyPriceCents: 89900, yearlyPriceCents: 970920, yearlyDiscountPct: 10, maxStaff: null, maxLocations: null },
    { code: "BASIC", name: "Basic", isPopular: false, monthlyPriceCents: 19900, yearlyPriceCents: 214950, yearlyDiscountPct: 10, maxStaff: 3, maxLocations: 1 },
    { code: "PRO", name: "Pro", isPopular: true, monthlyPriceCents: 49900, yearlyPriceCents: null, yearlyDiscountPct: null, maxStaff: 8, maxLocations: 3 },
  ],
};

test("API hợp lệ: CZK từ cents, yearly dùng nguyên giá app, sắp xếp BASIC→PREMIUM", () => {
  const r = mapPlansResponse(ok);
  assert.equal(r.source, "api");
  assert.equal(r.trialDays, 120);
  assert.deepEqual(r.plans.map((p) => p.code), ["BASIC", "PRO", "PREMIUM"]);
  assert.deepEqual(r.plans[0], { code: "BASIC", monthly: 199, listMonthly: null, monthlyDiscountPct: null, yearly: 2149.5, yearlyDiscountPct: 10, staff: 3, branches: 1, marketing: 300, icos: 2, highlighted: false, yearlyOnly: false, terms: [], kind: "salon", counts: { loyaltyCards: 300, reviewEmailsPerMonth: null, loyaltyEvents: null }, bookingPageDesign: false, onlineFee: { percent: 8, min: 15 } });
  assert.equal(r.plans[1].yearly, null);
  assert.equal(r.plans[1].highlighted, true);
  assert.equal(r.plans[2].staff, null);
  assert.deepEqual(priceRange(r), { low: 199, high: 899, count: 3 });
  assert.equal(maxYearlyDiscount(r), 10);
});

test("sai hợp đồng → null (dùng giá dự phòng)", () => {
  for (const bad of [
    null,
    "x",
    { ok: false },
    { ...ok, currency: "EUR" },
    { ...ok, plans: [] },
    { ...ok, plans: "x" },
    { ...ok, plans: [{ ...ok.plans[0], monthlyPriceCents: -1 }] },
    { ...ok, plans: [{ ...ok.plans[0], monthlyPriceCents: "199" }] },
    { ...ok, plans: [{ ...ok.plans[0], maxStaff: "3" }] },
    { ...ok, plans: [{ ...ok.plans[0], code: "GOLD" }] },
  ]) {
    assert.equal(mapPlansResponse(bad), null, JSON.stringify(bad));
  }
});

test("trialDays thiếu → 14; gói lạ bị bỏ qua", () => {
  const r = mapPlansResponse({ ...ok, trialDays: undefined, plans: [...ok.plans, { ...ok.plans[0], code: "GOLD" }] });
  assert.equal(r.trialDays, 14);
  assert.equal(r.plans.length, 3);
});

test("giá dự phòng = bảng giá hiện tại trên web", () => {
  assert.equal(FALLBACK_PLANS.source, "fallback");
  assert.equal(FALLBACK_PLANS.trialDays, 14);
  assert.deepEqual(FALLBACK_PLANS.plans.map((p) => [p.code, p.monthly, p.yearly, p.staff, p.branches, p.highlighted]), [
    ["DESK", 83.25, 999, 20, 1, false],
    ["EET_MINI", 165.83, 1990, 20, 1, false],
    ["EET_TEAM", 249.17, 2990, 20, 1, false],
    ["EET_PLUS", 415.83, 4990, 30, 1, false],
    ["EET_MAX", 665.83, 7990, null, 1, false],
    ["BASIC", 199, 2149, 3, 1, false],
    ["PRO", 599, 6469, 8, 2, true],
    ["PREMIUM", 999, 10789, 20, 3, false],
    ["PLATINUM", 1599, 17269, 45, 5, false],
  ]);
  // Plans 2026-12: e-mail marketing per month, always a number (never "unlimited").
  assert.deepEqual(FALLBACK_PLANS.plans.map((p) => p.marketing), [0, 0, 0, 0, 0, 300, 1500, 5000, 10000]);
});

test("mã gói trùng: giữ bản đầu tiên", () => {
  const r = mapPlansResponse({ ...ok, plans: [...ok.plans, { ...ok.plans[1], monthlyPriceCents: 99900 }] });
  assert.equal(r.plans.length, 3);
  assert.equal(r.plans.find((p) => p.code === "BASIC").monthly, 199);
});

const reply = (status, body) => async () => ({ status, ok: status >= 200 && status < 300, json: async () => body });
const boom = async () => { throw new Error("timeout"); };

test("loadPlans: 404 → dự phòng; thành công được nhớ; lỗi sau đó → lần tốt gần nhất", async () => {
  const st = { lastGood: null };
  assert.equal(await loadPlans(reply(404, null), st, false), FALLBACK_PLANS);
  const good = await loadPlans(reply(200, ok), st, false);
  assert.equal(good.source, "api");
  assert.equal(await loadPlans(boom, st, false), good);
  assert.equal(await loadPlans(reply(503, null), st, false), good);
  assert.equal(await loadPlans(reply(200, { ok: false }), st, false), good);
});

test("loadPlans: chưa từng tải được — lúc build dùng dự phòng, lúc ISR ném lỗi", async () => {
  assert.equal(await loadPlans(boom, { lastGood: null }, true), FALLBACK_PLANS);
  assert.equal(await loadPlans(reply(500, null), { lastGood: null }, true), FALLBACK_PLANS);
  await assert.rejects(loadPlans(boom, { lastGood: null }, false));
  await assert.rejects(loadPlans(reply(502, null), { lastGood: null }, false));
  await assert.rejects(loadPlans(reply(200, { ok: true }), { lastGood: null }, false));
});

test("điền số liệu vào văn bản; không có giảm giá năm thì bỏ đoạn [[discount:…]]", () => {
  const t = planTokens(FALLBACK_PLANS, "en");
  assert.equal(fillPlanText("{days} days, from {from} CZK.[[discount: Save {discount}%.]] Pro {staffPro}/{branchesPro}", t), "14 days, from 199 CZK. Save 10%. Pro 8/2");
  const noDisc = mapPlansResponse({ ...ok, plans: ok.plans.map((p) => ({ ...p, yearlyPriceCents: null, yearlyDiscountPct: null })) });
  const t2 = planTokens(noDisc, "cs");
  assert.equal(fillPlanText("Ceník.[[discount: Ročně sleva {discount} %.]] {days} dní", t2), "Ceník. 120 dní");
  assert.deepEqual(fillPlanMessages({ a: { b: ["{from} Kč", "{n} x"] }, c: 1 }, t2), { a: { b: ["199 Kč", "{n} x"] }, c: 1 });
});

test("giảm giá theo tháng: giá gốc + % khi app gửi monthlyListPriceCents", () => {
  const sale = { ...ok, plans: [{ ...ok.plans[1], monthlyPriceCents: 15900, monthlyListPriceCents: 19900, monthlyDiscountPct: 20 }] };
  const p = mapPlansResponse(sale).plans[0];
  assert.equal(p.monthly, 159);
  assert.equal(p.listMonthly, 199);
  assert.equal(p.monthlyDiscountPct, 20);
  const noPct = mapPlansResponse({ ...ok, plans: [{ ...ok.plans[1], monthlyPriceCents: 15000, monthlyListPriceCents: 20000 }] }).plans[0];
  assert.equal(noPct.monthlyDiscountPct, 25);
  const same = mapPlansResponse({ ...ok, plans: [{ ...ok.plans[1], monthlyListPriceCents: 19900 }] }).plans[0];
  assert.equal(same.listMonthly, null);
});

test("giới hạn Premium thành chữ theo số liệu app (không ghi 'không giới hạn' khi app đặt giới hạn)", () => {
  const fallback = planTokens(FALLBACK_PLANS, "vi");
  assert.equal(fallback.premiumLimitsCap, "Tối đa 20 thợ mỗi chi nhánh và 3 chi nhánh");
  assert.equal(fallback.mailsPlatinum, formatNumber(10000, "vi"));
  assert.equal(fallback.staffPlatinum, "45");
  const limited = mapPlansResponse({
    ...ok,
    plans: ok.plans.map((p) => (p.code === "PREMIUM" ? { ...p, maxStaff: null, maxLocations: 10 } : p)),
  });
  assert.equal(planTokens(limited, "vi").premiumLimits, "không giới hạn thợ, tối đa 10 chi nhánh");
  assert.equal(planTokens(limited, "en").premiumLimitsCap, "Unlimited staff, up to 10 locations");
  assert.equal(planTokens(limited, "cs").premiumLimits, "neomezený personál, až 10 poboček");
  assert.equal(planTokens(limited, "de").premiumLimits, "unbegrenzt Mitarbeiter, bis zu 10 Filialen");
  assert.equal(fillPlanText("{premiumLimitsCap} cho salon lớn.", planTokens(limited, "vi")), "Không giới hạn thợ, tối đa 10 chi nhánh cho salon lớn.");
});

test("gói Studio (DESK, 15/12/2026): là gói đầu tiên trong bảng, chỉ bán theo năm 999 Kč", () => {
  const studio = { code: "DESK", name: "Studio", isPopular: false, monthlyPriceCents: 8325, yearlyPriceCents: 99900, yearlyDiscountPct: null, maxStaff: 1, maxLocations: 1, yearlyOnly: true, kind: "desk" };
  const r = mapPlansResponse({ ...ok, plans: [...ok.plans, studio] });
  assert.deepEqual(r.plans.map((p) => p.code), ["DESK", "BASIC", "PRO", "PREMIUM"]);
  assert.deepEqual(r.plans[0], { code: "DESK", monthly: 83.25, listMonthly: null, monthlyDiscountPct: null, yearly: 999, yearlyDiscountPct: null, staff: 1, branches: 1, marketing: 0, icos: 1, highlighted: false, yearlyOnly: true, terms: [], kind: "desk", counts: { loyaltyCards: null, reviewEmailsPerMonth: null, loyaltyEvents: null }, bookingPageDesign: false, onlineFee: null });
  assert.equal(r.desk.live, true);
  assert.equal(planTokens(r, "vi").priceDesk, "999");
  // "giá từ … / tháng" chỉ tính gói có giá tháng
  assert.equal(priceRange(r).low, 199);
  // yearlyOnly mà không có giá năm → coi như bán theo tháng
  const noYear = mapPlansResponse({ ...ok, plans: [...ok.plans, { ...studio, yearlyPriceCents: null }] });
  assert.equal(noYear.plans[0].yearlyOnly, false);
});

test("gói Studio: app chưa có / dữ liệu sai → không có thẻ Studio, không làm hỏng bảng giá", () => {
  const none = mapPlansResponse(ok);
  assert.equal(none.desk.live, false);
  assert.equal(none.desk.yearly, 999);
  assert.ok(!none.plans.some((p) => p.code === "DESK"));
  const bad = mapPlansResponse({ ...ok, plans: [...ok.plans, { code: "DESK", monthlyPriceCents: "149" }] });
  assert.equal(bad.plans.length, 3);
  assert.equal(bad.desk.live, false);
  assert.equal(FALLBACK_PLANS.desk.live, false);
  // Chỉ có Studio mà không có gói salon nào → sai hợp đồng
  assert.equal(mapPlansResponse({ ...ok, plans: [{ code: "DESK", monthlyPriceCents: 14900 }] }), null);
});

test("loadPlans: 404 sau khi đã tải được → giữ lần tốt gần nhất (không quay về giá dự phòng)", async () => {
  const st = { lastGood: null };
  const good = await loadPlans(reply(200, ok), st, false);
  assert.equal(await loadPlans(reply(404, null), st, false), good);
  // chưa từng tải được: 404 = endpoint chưa có → giá dự phòng (cả lúc build lẫn ISR)
  assert.equal(await loadPlans(reply(404, null), { lastGood: null }, false), FALLBACK_PLANS);
});

test("loadPlans: JSON hỏng / json() ném lỗi không làm sập, dùng lần tốt gần nhất", async () => {
  const st = { lastGood: null };
  const good = await loadPlans(reply(200, ok), st, false);
  const badJson = async () => ({ status: 200, ok: true, json: async () => { throw new SyntaxError("Unexpected token <"); } });
  assert.equal(await loadPlans(badJson, st, false), good);
  for (const body of [[], { ok: true, currency: "CZK", plans: [null] }, { ok: true, currency: "CZK", plans: [{ code: 5 }] }]) {
    assert.equal(await loadPlans(reply(200, body), st, false), good, JSON.stringify(body));
  }
});

test("formatNumber: theo ngôn ngữ trang, giống số trong văn bản", () => {
  const n = (s) => s.replace(/\u00a0|\u202f/g, " ");
  assert.equal(formatNumber(1599, "en"), "1,599");
  assert.equal(n(formatNumber(1599, "cs")), "1 599");
  assert.equal(formatNumber(1599, "de"), "1.599");
  assert.equal(formatNumber(1599, "vi"), "1.599");
  assert.equal(formatNumber(2149.5, "en"), "2,149.5");
  assert.equal(formatNumber(179.08, "en", 0), "179");
  assert.equal(n(formatNumber(1599, "xx")), "1 599");
  const lim = mapPlansResponse({ ...ok, plans: ok.plans.map((p) => (p.code === "PREMIUM" ? { ...p, monthlyPriceCents: 159900 } : p)) });
  assert.equal(planTokens(lim, "en").pricePremium, formatNumber(1599, "en"));
});

test("giảm giá theo năm: % ngoài (0, 100) bị bỏ, tổng năm lấy nguyên từ app", () => {
  for (const pct of [0, 100, -5, "10", null]) {
    const r = mapPlansResponse({ ...ok, plans: [{ ...ok.plans[1], yearlyDiscountPct: pct }] });
    assert.equal(r.plans[0].yearlyDiscountPct, null, String(pct));
    assert.equal(r.plans[0].yearly, 2149.5);
  }
  assert.equal(maxYearlyDiscount(mapPlansResponse({ ...ok, plans: ok.plans.map((p) => ({ ...p, yearlyDiscountPct: null })) })), null);
});

test("gói 2026-12: PLATINUM được đọc, email marketing / tháng lấy từ app (thiếu thì theo mã gói)", () => {
  const plat = { code: "PLATINUM", name: "Platinum", isPopular: false, monthlyPriceCents: 159900, yearlyPriceCents: 1726900, yearlyDiscountPct: 10, maxStaff: 45, maxLocations: 5, marketingEmailsPerMonth: 10000 };
  const r = mapPlansResponse({ ...ok, plans: [plat, ...ok.plans.map((p) => (p.code === "PRO" ? { ...p, marketingEmailsPerMonth: 250 } : p))] });
  assert.deepEqual(r.plans.map((p) => p.code), ["BASIC", "PRO", "PREMIUM", "PLATINUM"]);
  assert.equal(r.plans.find((p) => p.code === "PRO").marketing, 250, "the app's number wins");
  assert.equal(r.plans.find((p) => p.code === "PREMIUM").marketing, 5000, "an older app without the field → plan default");
  assert.equal(r.plans.find((p) => p.code === "PLATINUM").marketing, 10000);
  const t = planTokens(r, "cs");
  assert.equal(t.pricePlatinum, formatNumber(1599, "cs"));
  assert.equal(fillPlanText("Platinum {staffPlatinum}/{branchesPlatinum}, {mailsPlatinum}", t), `Platinum 45/5, ${formatNumber(10000, "cs")}`);
});

test("IČO theo gói (Pro 6 từ 16/12/2026): lấy maxIcos từ app, thiếu thì Basic 2 / Pro 6 / Premium 10 / Platinum 20", () => {
  assert.deepEqual(FALLBACK_PLANS.plans.map((p) => p.icos), [1, 3, 7, 15, 999, 2, 6, 10, 20]);
  const r = mapPlansResponse({ ...ok, plans: ok.plans.map((p) => (p.code === "PRO" ? { ...p, maxIcos: 7 } : p)) });
  assert.equal(r.plans.find((p) => p.code === "PRO").icos, 7, "the app's number wins");
  assert.equal(r.plans.find((p) => p.code === "BASIC").icos, 2);
});

test("Admin → Gói: IČO từ maxIcoPerBranch, Studio lấy số thợ / chi nhánh / IČO từ app (17/12/2026)", () => {
  const desk = { code: "DESK", name: "Studio", monthlyPriceCents: 8300, yearlyPriceCents: 99900, yearlyDiscountPct: 0, maxStaff: 2, maxLocations: 1, maxIcoPerBranch: 1, marketingEmailsPerMonth: 0, yearlyOnly: true };
  const r = mapPlansResponse({ ...ok, plans: [desk, ...ok.plans.map((p) => (p.code === "PRO" ? { ...p, maxIcoPerBranch: 9 } : p))] });
  assert.equal(r.plans.find((p) => p.code === "PRO").icos, 9);
  const s = r.plans.find((p) => p.code === "DESK");
  assert.equal(s.staff, 2);
  assert.equal(s.branches, 1);
  const r2 = mapPlansResponse({ ...ok, plans: [{ ...desk, maxStaff: 4, maxLocations: 2, maxIcoPerBranch: 3 }, ...ok.plans] });
  const s2 = r2.plans.find((p) => p.code === "DESK");
  assert.deepEqual([s2.staff, s2.branches, s2.icos], [4, 2, 3]);
  const { maxStaff, maxLocations, maxIcoPerBranch, ...bare } = desk;
  const s3 = mapPlansResponse({ ...ok, plans: [bare, ...ok.plans] }).plans.find((p) => p.code === "DESK");
  assert.deepEqual([s3.staff, s3.branches, s3.icos], [20, 1, 1], "defaults when the app sends no numbers");
});

test("trả trước 2 / 3 năm (17/12/2026): lấy tổng kỳ từ app, sắp theo số năm, mục sai bị bỏ", () => {
  const api = structuredClone(ok);
  api.plans[1].terms = [
    { years: 3, priceCents: 573100, discountPct: 20 },
    { years: 2, priceCents: 405900, discountPct: 15 },
    { years: 1, priceCents: 214900, discountPct: 10 },
    { years: 2, priceCents: 1, discountPct: 50 },
    { years: 4, priceCents: -5, discountPct: 10 },
    "x",
  ];
  const r = mapPlansResponse(api);
  assert.deepEqual(r.plans.find((p) => p.code === "BASIC").terms, [
    { years: 2, total: 4059, discountPct: 15 },
    { years: 3, total: 5731, discountPct: 20 },
  ]);
  // App cũ không gửi terms, giá dự phòng không hứa kỳ nhiều năm.
  assert.deepEqual(r.plans.find((p) => p.code === "PRO").terms, []);
  assert.ok(FALLBACK_PLANS.plans.every((p) => p.terms.length === 0));
});

test("gói Chỉ EET + giới hạn số lượng (25/12/2026)", () => {
  const eet = (code, cents, ico) => ({ code, name: code, monthlyPriceCents: Math.round(cents / 12), yearlyPriceCents: cents, yearlyDiscountPct: null, maxStaff: 3, maxLocations: 1, maxIcoPerBranch: ico, yearlyOnly: true, kind: "desk" });
  const api = structuredClone(ok);
  api.plans[0].counts = { loyaltyCards: 300, reviewEmailsPerMonth: 200, loyaltyEvents: 3 };
  api.plans[0].bookingPageDesign = true;
  api.plans[1].counts = { loyaltyCards: 70, reviewEmailsPerMonth: null, loyaltyEvents: "x" };
  api.plans.push(eet("EET_MAX", 799000, 999), eet("DESK", 99900, 1), eet("EET_MINI", 199000, 3));
  const r = mapPlansResponse(api);
  assert.deepEqual(r.plans.map((p) => p.code), ["DESK", "EET_MINI", "EET_MAX", "BASIC", "PRO", "PREMIUM"]);
  assert.deepEqual(r.plans.filter((p) => p.kind === "desk").map((p) => [p.yearly, p.icos, p.yearlyOnly]), [[999, 1, true], [1990, 3, true], [7990, 999, true]]);
  const by = (c) => r.plans.find((p) => p.code === c);
  assert.deepEqual(by("PREMIUM").counts, { loyaltyCards: 300, reviewEmailsPerMonth: 200, loyaltyEvents: 3 });
  assert.equal(by("PREMIUM").bookingPageDesign, true);
  // null = không giới hạn; giá trị sai → số mặc định của mã gói
  assert.deepEqual(by("BASIC").counts, { loyaltyCards: 70, reviewEmailsPerMonth: null, loyaltyEvents: null });
  assert.equal(by("BASIC").bookingPageDesign, false);
  assert.equal(r.desk.yearly, 999, "desk (EET Solo) stays the DESK plan, not another EET plan");
  assert.equal(priceRange(r).low, 199, "yearly-only EET plans stay out of the 'from … / month' price");
  assert.equal(planTokens(r, "vi").mailsBasic, "300");
});

test("phí thanh toán online: lấy từ app (onlinePaymentFee), thiếu thì dùng bảng mặc định, gói EET không có", () => {
  const api = structuredClone(ok);
  const pro = api.plans.find((p) => p.code === "PRO");
  if (pro) pro.onlinePaymentFee = { percent: 4.5, minCents: 1500 };
  const r = mapPlansResponse(api);
  const by = (c) => r.plans.find((p) => p.code === c);
  if (pro) assert.deepEqual(by("PRO").onlineFee, { percent: 4.5, min: 15 });
  assert.deepEqual(by("BASIC").onlineFee, { percent: 8, min: 15 });
  for (const p of r.plans.filter((x) => x.kind === "desk")) assert.equal(p.onlineFee, null);
});

test("planTokens: {feeMin} = phí online tối thiểu của gói Basic", () => {
  const tk = planTokens(FALLBACK_PLANS, "cs");
  assert.equal(tk.feeMin, "15");
  assert.equal(fillPlanText("min. {feeMin} Kč", tk), "min. 15 Kč");
});
