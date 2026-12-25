"use client";

import { useEffect, useState, type ReactNode } from "react";

type Kind = "full" | "eet";

/**
 * Hai bảng giá tách riêng (chủ chốt 25/12/2026): "Đầy đủ tính năng" và "Chỉ EET".
 * Cả hai bảng đều được render ở server (SEO, JSON-LD); tab chỉ ẩn bảng kia. Link #eet / #plan-eet_* mở thẳng tab EET.
 */
export function PlanKindTabs({ labels, full, eet }: { labels: { group: string; full: string; eet: string }; full: ReactNode; eet: ReactNode }) {
  const [kind, setKind] = useState<Kind>("full");
  useEffect(() => {
    const fromHash = () => {
      const h = window.location.hash.toLowerCase();
      const next: Kind | null = h === "#eet" || h === "#plan-desk" || h.startsWith("#plan-eet_") ? "eet" : h === "#salon" || /^#plan-(basic|pro|premium|platinum)$/.test(h) ? "full" : null;
      if (!next) return;
      setKind(next);
      // The target was hidden while the other tab was open: scroll once it is shown.
      requestAnimationFrame(() => document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ block: "start" }));
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, []);

  return (
    <div>
      <div role="tablist" aria-label={labels.group} className="inline-flex rounded-full border border-white/15 bg-white/[0.06] p-1">
        {(["full", "eet"] as const).map((k) => (
          <button
            key={k}
            id={`plans-tab-${k}`}
            type="button"
            role="tab"
            aria-selected={kind === k}
            aria-controls={`plans-panel-${k}`}
            onClick={() => setKind(k)}
            className={`inline-flex min-h-11 items-center rounded-full px-5 text-[15px] font-semibold transition-colors motion-reduce:transition-none focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
              kind === k ? "bg-white text-ink" : "text-white/75 hover:text-white"
            }`}
          >
            {k === "full" ? labels.full : labels.eet}
          </button>
        ))}
      </div>
      <div id="plans-panel-full" role="tabpanel" aria-labelledby="plans-tab-full" hidden={kind !== "full"} className="mt-6">
        {full}
      </div>
      <div id="plans-panel-eet" role="tabpanel" aria-labelledby="plans-tab-eet" hidden={kind !== "eet"} className="mt-6">
        {eet}
      </div>
    </div>
  );
}
