import { ArrowDown } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { SIGNUP_URL, appLink } from "@/lib/app-links";
import { HeroFx, type HeroMotif, type HeroTheme } from "@/components/landing/HeroFx";
import { splitTitle } from "@/components/landing/SectionHead";

export type IndexItem = { id: string; label: string };

/**
 * Đầu trang Tính năng / Giải pháp: H1 + một câu bên trái; bên phải là mục lục chữ lớn (điểm nhớ của trang):
 * mỗi dòng một tính năng, ngăn bằng đường kẻ mảnh, bấm là xuống đúng phần.
 */
export function FeaturesHero({
  locale,
  title,
  lead,
  cta,
  secondary,
  secondaryHref = "/bang-gia",
  indexLabel,
  items,
  eyebrow,
  theme = "wine",
  corners = ["right"],
  motif = "features",
}: {
  locale: string;
  title: string;
  lead: string;
  cta: string;
  secondary: string;
  secondaryHref?: string;
  indexLabel: string;
  items: IndexItem[];
  eyebrow?: string;
  /** Nền tối riêng của trang (Tính năng: rượu vang, Giải pháp: đỏ đô) */
  theme?: HeroTheme;
  motif?: HeroMotif;
  corners?: ("left" | "right")[];
}) {
  return (
    <section className="relative isolate overflow-hidden bg-[#140409] pb-10 pt-12 text-white lg:pb-16 lg:pt-20">
      <HeroFx theme={theme} motif={motif} corners={corners} />
      <div className="x-wrap grid gap-12 lg:grid-cols-12 lg:gap-10 [&>*]:min-w-0">
        <div className="lg:col-span-6">
          {eyebrow && <p className="x-eyebrow !text-[#e8c766]">{eyebrow}</p>}
          <h1 className={`x-display x-hero-title text-white lg:!text-[clamp(3rem,1rem+3.4vw,4.4rem)] ${eyebrow ? "mt-5" : ""}`}>{splitTitle(title)}</h1>
          <p className="x-lead mt-6 max-w-[33rem] !text-white/70">{lead}</p>
          <div data-cta className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <a href={appLink(SIGNUP_URL, locale)} className="x-btn-onDark metal-sheen !min-h-[52px] !px-7 text-base" data-shine="on">
              {cta}
            </a>
            <Link href={secondaryHref} className="x-btn-ghostDark !min-h-[52px] !px-7 text-base">
              {secondary}
            </Link>
          </div>
        </div>

        <nav aria-labelledby="page-index" className="lg:col-span-5 lg:col-start-8 lg:pt-3">
          <p id="page-index" className="text-[13px] font-semibold uppercase tracking-[0.16em] text-[#e8c766]">
            {indexLabel}
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-5 border-t border-white/10 sm:gap-x-8 lg:grid-cols-1">
            {items.map((it) => (
              <li key={it.id} className="border-b border-white/10">
                <a
                  href={`#${it.id}`}
                  className="group flex min-h-[52px] items-center justify-between gap-4 py-2 text-[15px] font-medium leading-snug tracking-[-0.01em] text-white/90 transition-colors hover:text-[#e8c766] sm:text-[1.0625rem] lg:min-h-[56px] lg:text-[1.2rem]"
                >
                  {it.label}
                  <ArrowDown className="hidden size-4 shrink-0 text-white/30 sm:block transition-colors group-hover:text-[#e8c766]" aria-hidden />
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
