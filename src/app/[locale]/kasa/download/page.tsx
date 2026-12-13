import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ArrowRight, Info, KeyRound, MonitorDown, Phone, ShoppingBag } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { PageShell } from "@/components/PageShell";
import { AppleIcon, WindowsIcon } from "@/components/site/BrandIcons";
import { HeroFx } from "@/components/landing/HeroFx";
import { KasaOsCards } from "@/components/kasa/KasaOsCards";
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
  const cards = [
    { os: "mac" as const, href: KASA_DOWNLOAD.mac, icon: <AppleIcon className="size-8 text-ink" />, title: t("macTitle"), file: t("macFile") },
    { os: "win" as const, href: KASA_DOWNLOAD.win, icon: <WindowsIcon className="size-7 text-ink" />, title: t("winTitle"), file: t("winFile") },
  ];
  const next = [
    { icon: MonitorDown, title: t("n1t"), desc: t("n1d") },
    { icon: KeyRound, title: t("n2t"), desc: t("n2d") },
    { icon: ShoppingBag, title: t("n3t"), desc: t("n3d") },
  ];
  return (
    <PageShell cta={false}>
      {/* Owner 2026-12-05: trang tải phải nhìn là hiểu: logo Kasa, hai nút tải thật to, rồi 3 bước sau khi tải. */}
      <section className="relative isolate overflow-hidden bg-[#0d070a] pb-14 pt-10 text-white sm:pb-16 sm:pt-14" aria-labelledby="kdl-title">
        <HeroFx theme="plum" motif="kasa" corners={["right"]} />
        <div className="x-wrap max-w-[52rem]">
          <div className="flex items-center gap-4">
            <img src="/images/kasa-icon.png" alt="" width={64} height={64} className="size-14 rounded-[16px] shadow-[0_10px_30px_-10px_rgba(0,0,0,0.6)] sm:size-16" />
            <span className="rounded-full border border-white/15 bg-white/[0.06] px-3 py-1 text-[13px] text-white/80">{t("pill")}</span>
          </div>
          <h1 id="kdl-title" className="x-display mt-6 text-white !text-[clamp(2.4rem,1.6rem+3vw,3.8rem)]">
            {t("title")}
          </h1>
          <p className="x-lead mt-3 !text-white/70">{t("pick")}</p>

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

          <div className="mt-9">
            <KasaOsCards cards={cards} yours={t("yours")} get={t("get")} />
          </div>
        </div>
      </section>

      <section className="bg-white py-12 sm:py-16" aria-labelledby="kdl-next">
        <div className="x-wrap max-w-[52rem]">
          <h2 id="kdl-next" className="x-title !text-[clamp(1.6rem,1.3rem+1.2vw,2.2rem)] text-ink">
            {t("nextTitle")}
          </h2>
          <ol className="mt-6 grid gap-3 sm:grid-cols-3">
            {next.map((s, i) => (
              <li key={s.title} className="rounded-[20px] border border-line bg-white p-5">
                <span className="flex items-center gap-3">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-[#800020] text-[15px] font-semibold text-white tabular-nums">{i + 1}</span>
                  <s.icon className="size-5 text-[#800020]/70" aria-hidden />
                </span>
                <p className="mt-4 text-[17px] font-semibold leading-snug text-ink">{s.title}</p>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{s.desc}</p>
              </li>
            ))}
          </ol>

          {/* Owner 2026-11-26: sau khi tải, khách liên hệ SalonGo để lấy mã kích hoạt (không tự gửi e-mail). */}
          <div className="mt-6 rounded-[20px] bg-[#17090f] p-5 text-white sm:flex sm:items-center sm:gap-6 sm:p-6">
            <div className="min-w-0 flex-1">
              <p className="flex items-center gap-2 text-[17px] font-semibold">
                <KeyRound className="size-4 text-[#d4af37]" aria-hidden />
                {t("contactTitle")}
              </p>
              <p className="mt-1 text-[14.5px] text-white/65">{t("contactText")}</p>
            </div>
            <ul className="mt-4 grid grid-cols-2 gap-2 sm:mt-0 sm:flex sm:shrink-0">
              <li className="col-span-2">
                <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="x-btn-onDark !min-h-[48px] w-full !justify-center gap-2 whitespace-nowrap text-[15px]">
                  <Phone className="size-4" aria-hidden />
                  {t("call")} {CONTACT_PHONE}
                </a>
              </li>
              <li>
                <a href={CONTACT_WHATSAPP} target="_blank" rel="noopener noreferrer" className="x-btn-ghostDark !min-h-[48px] w-full !justify-center text-[15px]">
                  {t("whatsapp")}
                </a>
              </li>
              <li>
                <a href={CONTACT_FACEBOOK} target="_blank" rel="noopener noreferrer" className="x-btn-ghostDark !min-h-[48px] w-full !justify-center text-[15px]">
                  {t("facebook")}
                </a>
              </li>
            </ul>
          </div>

          <p className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-[15px] text-muted">
            <Link href="/kasa#huong-dan" className="x-link inline-flex items-center gap-1">
              {t("guide")}
              <ArrowRight className="size-3.5" aria-hidden />
            </Link>
            <span>
              {t("noKey")}{" "}
              <Link href="/kasa/thanh-toan" className="x-link">
                {t("buy")}
              </Link>
            </span>
          </p>
        </div>
      </section>
    </PageShell>
  );
}
