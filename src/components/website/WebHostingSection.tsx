import { getLocale, getTranslations } from "next-intl/server";
import { Lock } from "lucide-react";
import { WEBSITE_PRICE_KC, formatKc } from "@/lib/website-offer";
import { HostingPlans, type HostingPlan } from "./HostingPlans";
import { HOSTING_LINKS as LINKS, HOSTING_PRICES as PRICES, embeddedCheckoutReady, type HostingCycle, type HostingPlanKey } from "@/lib/hosting-plans";

/**
 * "Hosting & bảo trì" on /website (PREVIEW, owner prices 2026-11-22): monthly / yearly hosting paid by card through
 * Stripe (in-page Embedded Checkout when keys are set, else Payment Links; auto-renew, cancel any time, paused after 14 unpaid days; success page /website/cam-on).
 */
/** Stripe Customer Portal (billing.stripe.com/p/login/…); empty until the owner sends it. */
const PORTAL_URL = "";
const BANDS = {
  lite: "linear-gradient(135deg,#334155 0%,#64748b 55%,#94a3b8 100%)",
  basic: "linear-gradient(135deg,#1f2937 0%,#4b5563 50%,#9ca3af 100%)",
  pro: "linear-gradient(135deg,#3d0414 0%,#800020 55%,#b0284f 100%)",
};

export async function WebHostingSection() {
  const t = await getTranslations("webHosting");
  const locale = await getLocale();
  const money = (n: number) => (locale === "en" || locale === "de" ? `${n.toLocaleString("cs-CZ").replace(/\s/g, "\u00a0")} CZK` : formatKc(n));
  const faq = t.raw("faq") as { q: string; a: string }[];
  // In-page checkout once the Stripe keys are on Vercel; until then the Payment Links (new tab not needed).
  const inPage = embeddedCheckoutReady();
  // A plan without a Payment Link (yearly "lite") opens the contact form while the in-page checkout is off.
  const href = (plan: HostingPlanKey, cycle: HostingCycle) => {
    if (inPage) return `/${locale}/website/thanh-toan?plan=${plan}&cycle=${cycle}`;
    const link = LINKS[plan][cycle];
    return link ? `${link}?locale=${locale}` : "#lien-he";
  };
  const lite = money(PRICES.lite.y!);
  const plans: HostingPlan[] = [
    {
      key: "lite",
      name: t("planLite"),
      forWhom: t("forLite"),
      monthly: lite,
      yearly: lite,
      monthlyUrl: href("lite", "y"),
      yearlyUrl: href("lite", "y"),
      band: BANDS.lite,
      yearlyOnly: true,
      tag: t("tagLite"),
      inc: [t("inc.hosting"), t("inc.ssl"), t("inc.ownDomain")],
      exc: [t("inc.domain"), t("inc.domainCare"), t("inc.payMonthly")],
    },
    { key: "basic", name: t("planBasic"), forWhom: t("forBasic"), monthly: money(PRICES.basic.m!), yearly: money(PRICES.basic.y!), monthlyUrl: href("basic", "m"), yearlyUrl: href("basic", "y"), band: BANDS.basic, inc: [t("inc.domain"), t("inc.domainCare"), t("inc.hosting"), t("inc.ssl"), t("inc.payBoth")] },
    {
      key: "pro",
      name: t("planPro"),
      forWhom: t("forPro"),
      monthly: money(PRICES.pro.m!),
      yearly: money(PRICES.pro.y!),
      monthlyUrl: href("pro", "m"),
      yearlyUrl: href("pro", "y"),
      band: BANDS.pro,
      featured: true,
      intro: t("everythingIn"),
      inc: [t("inc.edits"), t("inc.sameDay")],
    },
  ];
  const labels = {
    monthly: t("monthly"), yearly: t("yearly"), perMonth: t("perMonth"), perYear: t("perYear"), yearGift: t("yearGift"),
    recommended: t("recommended"), cta: t("cta"), yearOnly: t("yearOnly"),
  };
  return (
    <section id="hosting" className="x-section scroll-mt-20 bg-white" aria-labelledby="hosting-title">
      <div className="x-wrap">
        <h2 id="hosting-title" className="x-h2 text-ink">{t("eyebrow")}</h2>
        <p className="mt-3 max-w-[38rem] text-[16px] leading-relaxed text-muted">{t("lead")}</p>

        <HostingPlans plans={plans} labels={labels} />

        <div className="mt-6 flex flex-col gap-2 text-[14px] text-muted">
          <span className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <Lock className="size-4 text-ink/60" aria-hidden />
            {t("secure")}{" "}
            {PORTAL_URL ? (
              <>
                <a href={PORTAL_URL} className="font-semibold text-brand-700 underline decoration-dotted underline-offset-4">{t("manage")}</a>
                <span className="hidden sm:inline">· {t("manageNote")}</span>
              </>
            ) : null}
          </span>
          <span>{t("buildFee", { price: formatKc(WEBSITE_PRICE_KC) })}</span>
        </div>

        <div className="mt-7 lg:max-w-[58rem]">
          <h3 className="text-[1.125rem] font-semibold text-ink">{t("faqTitle")}</h3>
          <div className="mt-3 divide-y divide-line rounded-2xl ring-1 ring-line">
            {faq.map((f) => (
              <details key={f.q} className="group px-5 py-4">
                <summary className="cursor-pointer list-none text-[15px] font-semibold text-ink">{f.q}</summary>
                <p className="mt-2 text-[14.5px] leading-relaxed text-muted">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
