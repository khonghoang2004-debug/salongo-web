/**
 * Nội dung blog dạng khối (không cần thư viện markdown). Trong chuỗi chữ dùng được:
 *   **chữ đậm**  và  [chữ](/duong-dan-noi-bo)  hoặc  [chữ](https://ngoai.cz)
 * Đường dẫn nội bộ viết theo tên thư mục (/bang-gia, /eet-2-0, /blog/slug…): tự đổi sang URL theo ngôn ngữ.
 */
export type BlogLocale = "vi" | "cs" | "en" | "de";

export type Block =
  | { t: "h2"; text: string; id: string }
  | { t: "h3"; text: string }
  | { t: "p"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  /** Ô ghi chú nổi bật (hạn chót, lưu ý quan trọng) */
  | { t: "note"; text: string }
  | { t: "table"; head: string[]; rows: string[][] };

export type PostVersion = {
  slug: string;
  /** Tiêu đề trên trang (H1) và trong danh sách */
  title: string;
  /** <title> riêng nếu cần ngắn hơn H1 (layout tự thêm " | SalonGo") */
  seoTitle?: string;
  /** Meta description, ~140–160 ký tự */
  description: string;
  /** Đoạn mở đầu dưới H1: trả lời thẳng câu hỏi chính (cho người đọc lướt và cho AI trích dẫn) */
  lead: string;
  body: Block[];
  faq?: { q: string; a: string }[];
};

export type Post = {
  id: string;
  /** YYYY-MM-DD */
  published: string;
  /** YYYY-MM-DD, chỉ khi nội dung thật sự đổi */
  updated?: string;
  versions: Partial<Record<BlogLocale, PostVersion>>;
};
