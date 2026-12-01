import { HeroFx } from "@/components/landing/HeroFx";
import { splitTitle } from "@/components/landing/SectionHead";


/** Đầu trang con: nhãn nhỏ (tuỳ chọn) + tiêu đề serif + một câu, căn trái, vài đường cong mảnh rất nhạt làm nền. */
export function PageHead({ title, lead, eyebrow, children }: { title: string; lead?: string; eyebrow?: string; children?: React.ReactNode }) {
  return (
    <header className="relative isolate mb-8 overflow-hidden bg-[#140409] pb-10 pt-10 text-white sm:pt-14 lg:mb-12 lg:pb-14 lg:pt-16">
      <HeroFx theme="wine" motif="faq" corners={["left"]} strands={false} />
      <div className="x-wrap relative">
        {eyebrow && <p className="x-eyebrow mb-5 !text-[#e8c766]">{eyebrow}</p>}
        <h1 className="x-display x-hero-title max-w-[52rem] text-white lg:!text-[clamp(3rem,1.6rem+3vw,4.5rem)]">{splitTitle(title)}</h1>
        {lead && <p className="x-lead mt-5 max-w-[40rem] !text-white/70">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
