import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { useLocale } from "next-intl";
import { localizeSrc, type Shot } from "@/lib/media";
import { DevicePhone } from "@/components/landing/Shots";

export type Pair = { problem: string; answer: string };

/**
 * Một loại tiệm: H2 viết như câu người ta tìm ("phần mềm quản lý tiệm nail"), một câu, rồi danh sách
 * "chuyện quen thuộc / SalonGo làm gì" ngăn bằng đường kẻ mảnh, và một lát cắt ảnh app thật.
 */
export function TypeSection({
  id,
  title,
  lead,
  pairs,
  problemLabel,
  answerLabel,
  link,
  shot,
  alt,
}: {
  id: string;
  title: string;
  lead: string;
  pairs: Pair[];
  problemLabel: string;
  answerLabel: string;
  link: { href: string; label: string };
  shot: Shot;
  alt: string;
}) {
  const locale = useLocale();
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-20 lg:scroll-mt-24">
      <div className="x-wrap">
        <div className="border-t border-line pt-10 sm:pt-12 lg:pt-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12 [&>*]:min-w-0">
            <div className="lg:col-span-5">
              <h2 id={`${id}-title`} className="x-title text-ink">
                {title}
              </h2>
              <p className="x-body mt-4 max-w-[30rem] text-[1.0625rem]">{lead}</p>
              <Link href={link.href} className="x-link mt-6 min-h-11">
                {link.label}
                <ArrowRight className="size-4" aria-hidden />
              </Link>
            </div>
            <dl className="lg:col-span-7">
              <div className="hidden grid-cols-2 gap-8 pb-3 text-[14px] text-muted sm:grid" aria-hidden>
                <span>{problemLabel}</span>
                <span>{answerLabel}</span>
              </div>
              {pairs.map((p) => (
                <div key={p.problem} className="grid gap-1 border-t border-line py-4 sm:grid-cols-2 sm:gap-8 sm:py-5">
                  <dt className="text-[15px] leading-relaxed text-muted">{p.problem}</dt>
                  <dd className="text-[15.5px] font-medium leading-relaxed text-ink">{p.answer}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Ảnh app hiện trọn vẹn: điện thoại trên di động, cửa sổ máy tính từ md */}
          <div className="mt-8 lg:mt-12">
            <DevicePhone shot={shot} alt={alt} className="mx-auto w-[210px] md:hidden" />
            <div className="hidden overflow-hidden rounded-[14px] ring-1 ring-black/[0.07] md:block">
              <img src={localizeSrc(shot.desktop, locale)} alt={alt} width={shot.dw} height={shot.dh} loading="lazy" decoding="async" className="block h-auto w-full" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
