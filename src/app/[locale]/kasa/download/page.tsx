import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Download, Info, KeyRound, Phone } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PageShell } from "@/components/PageShell";
import { AppleIcon, WindowsIcon } from "@/components/site/BrandIcons";
import { KASA_DOWNLOAD } from "@/lib/kasa";
import { CONTACT_FACEBOOK, CONTACT_PHONE, CONTACT_WHATSAPP } from "@/lib/contact";
import { pageMetadata } from "@/lib/seo";

type Props = { params: Promise<{ locale: string }>; searchParams: Promise<{ soon?: string }> };

/** Kasa installers (download is free, activation needs a licence code). Indexed: people search "SalonGo Kasa download". */
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "kasa" });
  return pageMetadata({ locale, path: "/kasa/download", title: t("meta.downloadTitle"), description: t("download.lead") });
}

export default async function KasaDownloadPage({ params, searchParams }: Props) {
  const { locale } = await params;
  const { soon } = await searchParams;
  setRequestLocale(locale);
  const t = await getTranslations("kasa.download");
  const d = await getTranslations("downloads");
  const g = await getTranslations("kasa.nav");
  const btn =
    "group flex min-h-[76px] items-center gap-4 rounded-2xl border border-line bg-white px-5 text-left transition-colors hover:border-brand-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700";
  const items = [
    { href: KASA_DOWNLOAD.mac, icon: <AppleIcon className="size-7 shrink-0 text-ink" />, label: t("mac"), file: t("macFile") },
    { href: KASA_DOWNLOAD.win, icon: <WindowsIcon className="size-6 shrink-0 text-ink" />, label: t("win"), file: t("winFile") },
  ];
  return (
    <PageShell cta={false}>
      <section className="bg-white py-10 sm:py-14">
        <div className="x-wrap max-w-[44rem]">
          <h1 className="x-title !text-[clamp(2rem,1.5rem+2vw,3rem)] text-ink">{t("title")}</h1>
          <p className="mt-2 text-[16px] text-muted">{t("lead")}</p>

          {soon ? (
            <p role="status" className="mt-6 flex items-start gap-2 rounded-2xl border border-amber-200 bg-amber-50 px-4 py-3 text-[15px] text-amber-900">
              <Info className="mt-0.5 size-4 shrink-0" aria-hidden />
              <span>
                {t("soon")}{" "}
                <Link href="/lien-he" className="x-link">
                  {d("contact")}
                </Link>
              </span>
            </p>
          ) : null}

          <ul className="mt-8 grid gap-3">
            {items.map((it) => (
              <li key={it.href}>
                <a href={it.href} className={btn} rel="nofollow">
                  {it.icon}
                  <span className="min-w-0 flex-1">
                    <span className="block text-[16px] font-semibold text-ink">{it.label}</span>
                    <span className="block text-[13.5px] text-muted">{it.file}</span>
                  </span>
                  <Download className="size-4 shrink-0 text-ink/40 transition-colors group-hover:text-brand-700" aria-hidden />
                </a>
              </li>
            ))}
          </ul>

          {/* Owner 2026-11-26: after downloading, the customer contacts SalonGo for the activation code. */}
          <div className="mt-6 rounded-2xl bg-porcelain p-4 sm:p-5">
            <p className="flex items-start gap-2 text-[16px] font-semibold text-brand-800">
              <KeyRound className="mt-1 size-4 shrink-0" aria-hidden />
              {t("afterTitle")}
            </p>
            <p className="mt-1.5 pl-6 text-[14.5px] leading-relaxed text-brand-800/80">{t("afterText")}</p>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-[minmax(0,1.7fr)_1fr_1fr]">
              <li className="col-span-2 sm:col-span-1">
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="x-btn-primary !min-h-[48px] w-full !justify-center gap-2 text-[15px]">
                  <Phone className="size-4" aria-hidden />
                  <span className="truncate">
                    {t("call")} {CONTACT_PHONE}
                  </span>
                </a>
              </li>
              <li>
                <a href={CONTACT_WHATSAPP} target="_blank" rel="noopener noreferrer" className="x-btn-light !min-h-[48px] w-full !justify-center text-[15px]">
                  {t("whatsapp")}
                </a>
              </li>
              <li>
                <a href={CONTACT_FACEBOOK} target="_blank" rel="noopener noreferrer" className="x-btn-light !min-h-[48px] w-full !justify-center text-[15px]">
                  {t("facebook")}
                </a>
              </li>
            </ul>
          </div>

          <h2 className="mt-10 text-[1.15rem] font-semibold tracking-[-0.015em] text-ink">{t("steps")}</h2>
          <ol className="mt-3 border-t border-ink/80">
            {(["s1", "s2", "s3", "s4"] as const).map((k, i) => (
              <li key={k} className="grid grid-cols-[2rem_minmax(0,1fr)] gap-x-3 border-b border-line py-4">
                <span className="text-[1.3rem] font-semibold leading-none tracking-[-0.03em] text-ink/25 tabular-nums" aria-hidden>
                  {i + 1}
                </span>
                <p className="text-[15.5px] leading-snug text-ink">{t(k)}</p>
              </li>
            ))}
          </ol>
          <Link href="/kasa#huong-dan" className="x-link mt-5">
            {g("guide")}
          </Link>

          <p className="mt-8 text-[15px] text-muted">
            {t("noKey")}{" "}
            <Link href="/kasa/thanh-toan" className="x-link">
              {t("buy")}
            </Link>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
