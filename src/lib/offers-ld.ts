import { siteConfig } from "@/lib/metadata";
import { deskHeadline, type SitePlans } from "@/lib/plans-core";
import { KASA_PRICE_CZK } from "@/lib/kasa";

/**
 * JSON-LD Offer cho giá trên web (trang chủ + /bang-gia dùng chung, để Google/AI thấy cùng một bộ giá):
 * - gói salon: giá mỗi tháng (unitCode MON),
 * - gói IČO riêng: chỉ bán theo năm → giá năm (unitCode ANN), không bao giờ ghi giá năm thành giá tháng,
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

/** Các gói thuê bao SalonGo (gói salon theo tháng + gói IČO riêng theo năm nếu app đang bán). */
export function subscriptionOffers(data: SitePlans, url: string, names: { plan: (code: string) => string; desk: string }) {
  const desk = data.desk;
  const deskYearly = desk.yearlyOnly && desk.yearly !== null;
  return [
    ...data.plans.map((p) => recurring(`${siteConfig.name} ${names.plan(p.code)}`, p.monthly, url, "MON")),
    ...(desk.live ? [recurring(`${siteConfig.name} – ${names.desk}`, deskHeadline(desk), url, deskYearly ? "ANN" : "MON")] : []),
  ];
}

/** Kasa: mua một lần, giá đúng số đang thu qua thẻ (src/lib/kasa.ts). */
export function kasaOffer(url: string, name = `${siteConfig.name} Kasa`) {
  return { "@type": "Offer", name, price: KASA_PRICE_CZK, priceCurrency: "CZK", url, availability: "https://schema.org/InStock" };
}
