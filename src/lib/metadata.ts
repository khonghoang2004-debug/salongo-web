export const siteConfig = {
  name: "SalonGo",
  logo: "/salongo-logo.svg?v=3",
  description:
    "SalonGo – app quản lý salon: lịch hẹn, đặt lịch online, tính tiền, tính lương và báo cáo doanh thu.",
  /** Domain chính — dùng cho metadataBase, Open Graph (Google lấy thumbnail) */
  url: "https://www.salongo.eu",
  /** Ảnh OG cho chia sẻ & kết quả tìm kiếm - 1200x630 pixels */
  ogImage: "/images/og-image-v3.png",
};

/** Ảnh OG theo ngôn ngữ trang: cs/en/de có bản riêng (chụp app đúng ngôn ngữ, tạo bằng scripts/og-image.mjs), còn lại dùng bản tiếng Việt. */
export const ogImageUrl = (locale?: string) =>
  `${siteConfig.url}${locale && ["cs", "en", "de"].includes(locale) ? siteConfig.ogImage.replace(".png", `-${locale}.png`) : siteConfig.ogImage}`;
