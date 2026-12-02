import { Fragment, type ReactNode } from "react";
import { Link } from "@/i18n/navigation";

const TOKEN = /\*\*([^*]+)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/**
 * Chữ trong bài blog: **đậm** và [chữ](đường dẫn). Đường dẫn bắt đầu bằng "/" là trang nội bộ
 * (tự thêm ngôn ngữ, đổi sang URL theo ngôn ngữ); còn lại là link ngoài, mở tab mới.
 */
export function RichText({ text }: { text: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  for (const m of text.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push(text.slice(last, i));
    if (m[1] !== undefined) {
      out.push(<strong key={i} className="font-semibold text-ink">{m[1]}</strong>);
    } else {
      const [label, href] = [m[2], m[3]];
      out.push(
        href.startsWith("/") ? (
          <Link key={i} href={href} className="x-link">{label}</Link>
        ) : (
          <a key={i} href={href} target="_blank" rel="noopener noreferrer" className="x-link">{label}</a>
        )
      );
    }
    last = i + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out.map((n, k) => <Fragment key={k}>{n}</Fragment>)}</>;
}

/** Chuỗi thuần (bỏ ** và cú pháp link) cho JSON-LD / meta. */
export const plainText = (text: string) => text.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
