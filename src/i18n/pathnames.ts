import { routing } from "./routing";

type Localized = { vi: string; cs: string; en: string; de: string };

/** "/bang-gia#kasa" (cs) → "/cenik#kasa"; giữ ?query và #hash; đường dẫn không có trong bảng giữ nguyên. */
export function localizePath(locale: string, path: string): string {
  const m = /^([^?#]*)(.*)$/.exec(path)!;
  const base = m[1] || "/";
  const entry = (routing.pathnames as Record<string, string | Localized>)[base];
  const out = entry === undefined ? base : typeof entry === "string" ? entry : (entry[locale as keyof Localized] ?? base);
  return (out === "/" && m[1] === "" ? "" : out) + m[2];
}
