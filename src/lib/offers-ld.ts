import { siteConfig } from "@/lib/metadata";
import type { SitePlans } from "@/lib/plans-core";
import { KASA_PRICE_CZK } from "@/lib/kasa";

/**
 * JSON-LD Offer cho giá trên web (trang chủ + /bang-gia dùng chung, để Google/AI thấy cùng một bộ giá):
 * - gói salon: giá mỗi tháng (unitCode MON),
 * - Kasa: mua một lần (không có UnitPriceSpecification).
 */
type Unit = "MON" | "ANN";

function recurring(name: string, price: number, url: string, unit: Unit) {
  return {
    "@type": "Offer",
    name,
    price,
    priceCurrency: "CZK",
    url,
    availability: "https://schema.org/InStock",
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price,
      priceCurrency: "CZK",
      unitCode: unit,
      referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: unit },
    },
  };
}

/** Các gói salon SalonGo, giá theo tháng (gói IČO riêng đã bỏ 04/12/2026: tiệm thêm IČO vào gói salon). */
export function subscriptionOffers(data: SitePlans, url: string, names: { plan: (code: string) => string }) {
  // Studio chỉ bán theo năm: Offer giá năm (unitCode ANN).
  return data.plans.map((p) =>
    p.yearlyOnly && p.yearly !== null
      ? recurring(`${siteConfig.name} ${names.plan(p.code)}`, p.yearly, url, "ANN")
      : recurring(`${siteConfig.name} ${names.plan(p.code)}`, p.monthly, url, "MON"));
}

/** Kasa: mua một lần, giá đúng số đang thu qua thẻ (src/lib/kasa.ts). */
export function kasaOffer(url: string, name = `${siteConfig.name} Kasa`) {
  return { "@type": "Offer", name, price: KASA_PRICE_CZK, priceCurrency: "CZK", url, availability: "https://schema.org/InStock" };
}
