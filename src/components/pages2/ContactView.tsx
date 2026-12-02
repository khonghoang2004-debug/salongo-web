import { getTranslations } from "next-intl/server";
import { ArrowUpRight, Check, Facebook, Mail, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_FACEBOOK, CONTACT_PHONE, CONTACT_WHATSAPP } from "@/lib/contact";
import { HeroFx } from "@/components/landing/HeroFx";
import { splitTitle } from "@/components/landing/SectionHead";

type Row = { label: string; value: string; href: string; action: string; ext: boolean; Icon: LucideIcon };

/** Trang Liên hệ: mỗi cách liên hệ là một thẻ bấm được (icon, nhãn, giá trị), gọn trên điện thoại. */
export async function ContactView() {
  const t = await getTranslations("pages2.contact");
  const rows: Row[] = [
    { label: t("phone"), value: CONTACT_PHONE, href: `tel:${CONTACT_PHONE.replace(/\s/g, "")}`, action: t("call"), ext: false, Icon: Phone },
    { label: t("whatsapp"), value: CONTACT_PHONE, href: CONTACT_WHATSAPP, action: t("write"), ext: true, Icon: MessageCircle },
    { label: t("email"), value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}`, action: t("send"), ext: false, Icon: Mail },
    { label: t("facebook"), value: "SalonGo", href: CONTACT_FACEBOOK, action: t("open"), ext: true, Icon: Facebook },
  ];
  return (
    <>
      <header className="relative isolate mb-8 overflow-hidden bg-[#0d070a] pb-12 pt-12 text-white sm:pt-16 lg:mb-12 lg:pt-20">
        <HeroFx theme="plum" motif="contact" corners={["right"]} strands={false} />
        <div className="x-wrap">
          <h1 className="x-display x-hero-title max-w-[52rem] text-white lg:!text-[clamp(3rem,1.6rem+3vw,4.5rem)]">{splitTitle(t("title"))}</h1>
          <p className="x-lead mt-5 max-w-[38rem] !text-white/70">{t("lead")}</p>
        </div>
      </header>

      <section className="bg-white pb-10 lg:pb-16">
        <div className="x-wrap grid gap-8 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
          <ul className="grid grid-cols-[minmax(0,1fr)] gap-3 lg:col-span-7 lg:self-start">
            {rows.map(({ label, value, href, action, ext, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  aria-label={`${action}: ${value}`}
                  className="group flex min-h-[72px] items-center gap-3.5 rounded-2xl bg-porcelain px-4 py-3.5 ring-1 ring-black/[0.05] transition hover:bg-white hover:ring-brand-700/30 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-700"
                >
                  <span className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-white text-brand-700 ring-1 ring-black/[0.06]">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[13px] text-muted">{label}</span>
                    <span className="block truncate text-[16px] font-semibold text-ink">{value}</span>
                  </span>
                  <ArrowUpRight className="size-4 shrink-0 text-brand-700 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </a>
              </li>
            ))}
          </ul>

          <div className="grid gap-3 lg:col-span-5">
            <div className="rounded-2xl px-4 py-4 ring-1 ring-line sm:px-5">
              <h2 className="text-[16px] font-semibold text-ink">{t("helpTitle")}</h2>
              <ul className="mt-3 space-y-2">
                {(["help1", "help2", "help3"] as const).map((k) => (
                  <li key={k} className="flex gap-2.5 text-[15px] leading-snug text-ink/80">
                    <Check className="mt-0.5 size-4 shrink-0 text-brand-700" strokeWidth={2.5} aria-hidden />
                    {t(k)}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
