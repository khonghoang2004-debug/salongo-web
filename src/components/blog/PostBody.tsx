import type { Block } from "@/lib/blog";
import { RichText } from "./RichText";

const p = "text-[1.0625rem] leading-[1.75] text-[#3d3236] sm:text-[1.125rem]";

/** Thân bài blog: khối nội dung → HTML có ngữ nghĩa (h2 có id để mục lục nhảy tới). */
export function PostBody({ blocks }: { blocks: Block[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((b, i) => {
        switch (b.t) {
          case "h2":
            return (
              <h2 key={i} id={b.id} className="x-title scroll-mt-28 pt-6 text-ink">
                {b.text}
              </h2>
            );
          case "h3":
            return <h3 key={i} className="x-h3 pt-2 text-ink">{b.text}</h3>;
          case "p":
            return <p key={i} className={p}><RichText text={b.text} /></p>;
          case "ul":
            return (
              <ul key={i} className={`${p} list-disc space-y-2.5 pl-6 marker:text-brand-700`}>
                {b.items.map((it, k) => <li key={k} className="pl-1"><RichText text={it} /></li>)}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className={`${p} list-decimal space-y-2.5 pl-6 marker:font-semibold marker:text-brand-700`}>
                {b.items.map((it, k) => <li key={k} className="pl-1"><RichText text={it} /></li>)}
              </ol>
            );
          case "note":
            return (
              <aside key={i} className="rounded-2xl border border-[#E6D3A3] bg-[#FBF6E9] px-5 py-4 sm:px-6 sm:py-5">
                <p className="text-[1.0625rem] leading-[1.7] text-[#3d3236]"><RichText text={b.text} /></p>
              </aside>
            );
          case "table":
            return (
              <div key={i} className="-mx-5 overflow-x-auto px-5 sm:mx-0 sm:px-0">
                <table className="w-full min-w-[30rem] border-collapse text-left text-[1rem] leading-snug">
                  <thead>
                    <tr className="border-b-2 border-ink/15">
                      {b.head.map((h, k) => <th key={k} scope="col" className="py-3 pr-4 font-semibold text-ink">{h}</th>)}
                    </tr>
                  </thead>
                  <tbody>
                    {b.rows.map((r, k) => (
                      <tr key={k} className="border-b border-line align-top">
                        {r.map((c, j) =>
                          j === 0 ? (
                            <th key={j} scope="row" className="py-3 pr-4 font-normal text-ink"><RichText text={c} /></th>
                          ) : (
                            <td key={j} className="py-3 pr-4 text-[#3d3236]"><RichText text={c} /></td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
}
