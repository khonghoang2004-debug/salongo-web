import { getLocale, getTranslations } from "next-intl/server";
import { ArrowRight, Check, Download, PiggyBank, Printer, ReceiptText, Scissors, UserRound, Users, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { DesktopShot } from "@/components/landing/Shots";
import { Receipt } from "@/components/landing/Receipt";
import { SectionHead } from "@/components/landing/SectionHead";
import { KASA_EXTRA_ICO_CZK, KASA_ICO_PACKS, KASA_PRICE_CZK, kasaBankReady, kasaCardReady, kasaPrice } from "@/lib/kasa";
import { HeroFx } from "@/components/landing/HeroFx";
import { splitTitle } from "@/components/landing/SectionHead";

/** /kasa hero: EET 2.0 pill, name, one line, one-time price, Buy + Download, three short facts; POS screenshot. */
export async function KasaHero() {
  const t = await getTranslations("kasa.hero");
  const locale = await getLocale();
  return (
    <section className="relative isolate overflow-hidden bg-[#0d070a] pb-14 pt-12 text-white lg:pb-20 lg:pt-16" aria-labelledby="kasa-hero-title">
      {/* Mận đen + vàng: máy tính tiền của tiệm. Tổ ong góc trái, vệt sáng chạy qua */}
      <HeroFx theme="plum" motif="kasa" corners={["left"]} />
      <div className="x-wrap grid items-center gap-12 lg:grid-cols-12 lg:gap-8 [&>*]:min-w-0">
        <div className="lg:col-span-6 xl:col-span-5">
          <Link
            href="/eet-2-0"
            className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] py-1.5 pl-1.5 pr-4 text-[13.5px] text-white/80 transition-colors hover:border-white/40"
          >
            <span className="shrink-0 whitespace-nowrap rounded-full bg-[#E8F1EC] px-2 py-0.5 text-[12px] font-semibold text-[#2F5E47]">EET 2.0</span>
            <span className="truncate">{t("pill")}</span>
          </Link>
          <h1 id="kasa-hero-title" className="x-display x-hero-title mt-6 text-white max-sm:!text-[2.6rem] lg:!text-[clamp(3rem,1rem+3.6vw,4.6rem)]">
            {splitTitle(t("title"))}
          </h1>
          <p className="x-lead mt-5 max-w-[30rem] !text-white/70">{t("lead")}</p>
          <p className="mt-7 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="metal-gold-text text-[2.6rem] font-semibold tracking-[-0.04em] tabular-nums">{kasaPrice(locale)}</span>
            <span className="text-[15px] text-white/60">
              {t("once")} · {t("platforms")}
            </span>
          </p>
          <div data-cta className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Link href="/kasa/thanh-toan" className="x-btn-onDark metal-sheen !min-h-[52px] !px-7 text-base" data-shine="on">
              {kasaCardReady() || kasaBankReady() ? t("buy") : t("buyContact")}
            </Link>
            <Link href="/kasa/download" className="x-btn-ghostDark !min-h-[52px] !px-7 text-base">
              <Download className="size-4" aria-hidden />
              {t("download")}
            </Link>
          </div>
          <ul className="mt-7 flex flex-wrap gap-x-5 gap-y-2 text-[14.5px] text-white/75">
            {(["fact1", "fact2", "fact3"] as const).map((k) => (
              <li key={k} className="inline-flex items-center gap-1.5">
                <Check className="size-4 text-[#d4af37]" strokeWidth={2.5} aria-hidden />
                {t(k)}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative lg:col-span-6 xl:col-span-7">
          <div className="absolute -inset-x-5 -bottom-16 top-10 rounded-[28px] bg-white/[0.05] ring-1 ring-white/10 sm:-inset-x-8 lg:-right-[50vw] lg:left-10 lg:rounded-r-none" aria-hidden />
          <div className="relative pb-4 sm:pl-[8%]">
            <DesktopShot id="checkout" alt={t("alt")} priority className="x-hero-desktop" />
            {/* Printed receipt with EET codes over the shot's sidebar (the cloud app's menu is not part of Kasa) */}
            <Receipt className="absolute -bottom-8 left-0 hidden origin-bottom-left -rotate-2 scale-[0.6] sm:block lg:-left-4 xl:scale-[0.7]" />
          </div>
        </div>
      </div>
    </section>
  );
}

const TILES = [
  { key: "checkout", icon: Printer, tone: "bg-porcelain text-brand-700" },
  { key: "eet", icon: ReceiptText, tone: "bg-[#E8F1EC] text-[#2F5E47]" },
  { key: "thuchi", icon: PiggyBank, tone: "bg-emerald-50 text-emerald-700" },
  { key: "services", icon: Scissors, tone: "bg-violet-50 text-violet-700" },
  { key: "staff", icon: Users, tone: "bg-amber-50 text-amber-700" },
  { key: "customers", icon: UserRound, tone: "bg-sky-50 text-sky-700" },
] as const;

/** Six tiles: title + one short line (same tile style as the home FeatureGrid). */
export async function KasaFeatures() {
  const t = await getTranslations("kasa.features");
  return (
    <section className="x-section-tight bg-white" aria-labelledby="kasa-features-title">
      <div className="x-wrap">
        <h2 id="kasa-features-title" className="x-h2 text-ink">{t("title")}</h2>
        <ul className="mt-7 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3">
          {TILES.map(({ key, icon: Icon, tone }) => (
            <li key={key} className="rounded-2xl bg-porcelain/60 p-4 ring-1 ring-black/[0.05] sm:p-5">
              <span className={`grid size-10 place-items-center rounded-xl ${tone}`}>
                <Icon className="size-5" aria-hidden />
              </span>
              <h3 className="mt-3 text-[15.5px] font-semibold leading-snug tracking-[-0.01em] text-ink sm:text-[1.0625rem]">{t(`${key}.t`)}</h3>
              <p className="mt-1 text-[14px] leading-snug text-muted sm:text-[15px]">{t(`${key}.d`)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

type Cell = boolean | string;
/** Kasa vs SalonGo: two text rows, then ✓ / ✗ rows. */
export async function KasaCompare() {
  const t = await getTranslations("kasa.compare");
  const p = await getTranslations("kasa.pick");
  const rows: [string, Cell, Cell][] = [
    [t("price"), t("priceKasa"), t("priceGo")],
    [t("data"), t("dataKasa"), t("dataGo")],
    [t("appointments"), false, true],
    [t("booking"), false, true],
    [t("devices"), false, true],
    [t("eet"), true, true],
    [t("thuchi"), true, true],
    [t("staffRevenue"), true, true],
  ];
  const cell = (v: Cell) =>
    typeof v === "string" ? (
      <span className="text-[14.5px] font-medium text-ink sm:text-[15px]">{v}</span>
    ) : v ? (
      <>
        <Check className="mx-auto size-5 text-emerald-700" strokeWidth={2.5} aria-hidden />
        <span className="sr-only">{t("yes")}</span>
      </>
    ) : (
      <>
        <X className="mx-auto size-5 text-ink/30" strokeWidth={2.5} aria-hidden />
        <span className="sr-only">{t("no")}</span>
      </>
    );
  return (
    <section className="bg-white pb-[clamp(4.5rem,3rem+5vw,8rem)] pt-12" aria-labelledby="kasa-compare-title">
      <div className="x-wrap">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <h2 id="kasa-compare-title" className="text-[1.35rem] font-semibold tracking-[-0.015em] text-ink">{p("tableTitle")}</h2>
          <Link href="/" className="x-link shrink-0">
            {t("goLink")}
            <ArrowRight className="size-4" aria-hidden />
          </Link>
        </div>
        <div className="mt-7 overflow-hidden rounded-2xl bg-white ring-1 ring-black/[0.06]">
          <table className="w-full table-fixed border-collapse text-left">
            <colgroup>
              <col className="w-[40%]" />
              <col className="w-[30%]" />
              <col className="w-[30%]" />
            </colgroup>
            <thead>
              <tr className="border-b border-line">
                <td className="p-3 sm:p-4" />
                <th scope="col" className="bg-porcelain p-3 text-center text-[15px] font-semibold text-brand-800 sm:p-4">Kasa</th>
                <th scope="col" className="p-3 text-center text-[15px] font-semibold text-ink sm:p-4">SalonGo</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, k, g]) => (
                <tr key={label} className="border-b border-line last:border-b-0">
                  <th scope="row" className="p-3 text-[14.5px] font-normal text-ink/80 sm:p-4 sm:text-[15px]">{label}</th>
                  <td className="bg-porcelain p-3 text-center sm:p-4">{cell(k)}</td>
                  <td className="p-3 text-center sm:p-4">{cell(g)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/**
 * /kasa price section (owner 2026-12-01): one-time main code (1 IČO), extra IČO on the same computer one-time,
 * bundles for shops with many self-employed nail technicians. No monthly fee, no EET fee; prices are final
 * (SalonGo is not a VAT payer).
 */
export async function KasaPricing({ id = "gia", eyebrow, lead, tone = "white" }: { id?: string; eyebrow?: string; lead?: string; tone?: "white" | "porcelain" } = {}) {
  const t = await getTranslations("kasa.pricing");
  const locale = await getLocale();
  const packs = KASA_ICO_PACKS.map((p) => ({
    icos: p.icos,
    total: kasaPrice(locale, KASA_PRICE_CZK + p.extra),
    perIco: kasaPrice(locale, Math.round(p.extra / (p.icos - 1) / 10) * 10),
  }));
  return (
    <section id={id} className={`x-section scroll-mt-20 ${tone === "porcelain" ? "bg-porcelain" : "bg-white"}`} aria-labelledby={`${id}-kasa-pricing-title`}>
      <div className="x-wrap max-w-[60rem]">
        <SectionHead id={`${id}-kasa-pricing-title`} eyebrow={eyebrow ?? t("eyebrow")} title={t("title")} lead={lead ?? t("lead")} className="max-w-[46rem]" />

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className={`flex flex-col rounded-[24px] p-6 ring-1 ring-brand-700/15 ${tone === "porcelain" ? "bg-white" : "bg-porcelain"}`}>
            <p className="text-[14px] font-semibold uppercase tracking-[0.06em] text-brand-800">{t("mainLabel")}</p>
            <p className="mt-2 text-[2.4rem] font-semibold leading-none tracking-[-0.03em] text-ink tabular-nums">{kasaPrice(locale)}</p>
            <p className="mt-1 text-[14px] text-muted">{t("once")}</p>
            <ul className="mt-5 grid gap-2 text-[15px] text-ink">
              {(["m1", "m2", "m3", "m4"] as const).map((k) => (
                <li key={k} className="flex items-start gap-2">
                  <Check className="mt-0.5 size-4 shrink-0 text-emerald-700" strokeWidth={2.5} aria-hidden />
                  {t(k)}
                </li>
              ))}
            </ul>
          </div>
          <div className="flex flex-col rounded-[24px] bg-white p-6 ring-1 ring-line">
            <p className="text-[14px] font-semibold uppercase tracking-[0.06em] text-ink/70">{t("extraLabel")}</p>
            <p className="mt-2 text-[2.4rem] font-semibold leading-none tracking-[-0.03em] text-ink tabular-nums">
              {kasaPrice(locale, KASA_EXTRA_ICO_CZK)}
              <span className="ml-1 text-[1rem] font-medium tracking-normal text-muted">{t("perIco")}</span>
            </p>
            <p className="mt-1 text-[14px] text-muted">{t("once")}</p>
            <p className="mt-5 text-[15px] leading-relaxed text-ink/85">{t("extraText")}</p>
          </div>
        </div>

        <h3 className="mt-10 text-[1.2rem] font-semibold tracking-[-0.015em] text-ink">{t("packsTitle")}</h3>
        <p className="mt-1 text-[15px] text-muted">{t("packsLead")}</p>
        <ul className="mt-4 grid gap-3 sm:grid-cols-3">
          {packs.map((p) => (
            <li key={p.icos} className="rounded-2xl bg-white p-5 ring-1 ring-line">
              <p className="text-[15px] font-semibold text-ink">{t("pack", { count: p.icos })}</p>
              <p className="mt-2 text-[1.7rem] font-semibold leading-none tracking-[-0.02em] text-ink tabular-nums">{p.total}</p>
              <p className="mt-1.5 text-[13.5px] text-muted">{t("packNote", { price: p.perIco })}</p>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-[14px] text-muted">{t("note")}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Link href="/kasa/thanh-toan" className="x-btn-primary !min-h-[52px] !px-7 text-base">
            {t("buy")}
          </Link>
          <Link href="/kasa/download" className="x-btn-light !min-h-[52px] !px-7 text-base">
            <Download className="size-4" aria-hidden />
            {t("download")}
          </Link>
        </div>
      </div>
    </section>
  );
}
