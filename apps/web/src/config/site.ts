export const siteConfig = {
  name: "TechShop",
  description: "Cửa hàng thiết bị công nghệ hàng đầu Việt Nam",
  url: "https://techshop.vn",
  locale: "vi-VN",
  author: "Nguyễn Quang Hiệu",
  keywords: [
    "techshop",
    "laptop",
    "điện thoại",
    "thiết bị công nghệ",
    "apple",
    "samsung",
    "gaming",
  ] as string[],
  social: {
    facebook: "https://facebook.com/techshop",
    instagram: "https://instagram.com/techshop",
    youtube: "https://youtube.com/techshop",
  },
  contact: {
    hotline: "1900 1234",
    email: "support@techshop.vn",
    address: "123 Nguyễn Trãi, Quận 1, TP.HCM",
  },
};

export type SiteConfig = typeof siteConfig;
