// Đoạn phim ngắn quay từ app hiện tại (không tiếng, không chữ; chú thích nằm trên trang, theo ngôn ngữ).
// Mỗi đoạn có bản ngang (máy tính) và bản dọc 4:5 (điện thoại), kèm ảnh bìa.
// Tiếng Séc, Anh, Đức có bản quay riêng trong /media/clips/<ngôn ngữ>/ (app chạy đúng ngôn ngữ đó); tiếng Việt dùng bản gốc.
export type ClipId = "booking" | "checkout" | "thuchi" | "customers" | "online" | "desk";
export type Clip = { id: ClipId; pc: string; mobile: string; posterPc: string; posterMobile: string };

const CLIP_LOCALES = ["cs", "en", "de"];
/** Thư mục video theo ngôn ngữ trang. */
export const clipDir = (locale?: string) => (locale && CLIP_LOCALES.includes(locale) ? `/media/clips/${locale}/` : "/media/clips/");

const c = (id: ClipId, base: string, dir = "/media/clips/"): Clip => ({
  id,
  pc: `${dir}${base}.mp4`,
  mobile: `${dir}${base}-mobile.mp4`,
  posterPc: `${dir}poster/${base}.jpg`,
  posterMobile: `${dir}poster/${base}-mobile.jpg`,
});

const BASES: [ClipId, string][] = [
  ["booking", "booking"],
  ["checkout", "checkout"],
  ["thuchi", "thu-chi"],
  ["customers", "customers"],
  ["online", "online-booking"],
  ["desk", "desk"],
];

/** Các đoạn phim cho ngôn ngữ trang. */
export const clipsFor = (locale?: string): Clip[] => BASES.map(([id, base]) => c(id, base, clipDir(locale)));

/** Bản tiếng Việt (gốc). */
export const CLIPS: Clip[] = clipsFor();
