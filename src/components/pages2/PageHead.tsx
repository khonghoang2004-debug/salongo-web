import { Strands } from "@/components/site/Decor";

/** Đầu trang con: nhãn nhỏ (tuỳ chọn) + tiêu đề serif + một câu, căn trái, vài đường cong mảnh rất nhạt làm nền. */
export function PageHead({ title, lead, eyebrow, children }: { title: string; lead?: string; eyebrow?: string; children?: React.ReactNode }) {
  return (
    <header className="relative isolate overflow-hidden bg-white pb-8 pt-10 sm:pt-14 lg:pb-12 lg:pt-16">
      <Strands id="head-strands" tone="ink" variant="b" opacity={0.1} />
      <div className="x-wrap relative">
        {eyebrow && <p className="x-eyebrow mb-5">{eyebrow}</p>}
        <h1 className="x-display max-w-[52rem] text-ink lg:!text-[clamp(3rem,1.6rem+3vw,4.5rem)]">{title}</h1>
        {lead && <p className="x-lead mt-5 max-w-[40rem]">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
