export const appConfig = {
  siteName: "TechShop",
  siteDescription: "Cửa hàng thiết bị công nghệ hiện đại",
  defaultLanguage: "vi",
  supportedLanguages: ["vi", "en"],
  currency: "VND",
  currencySymbol: "₫",
  dateFormat: "DD/MM/YYYY",
  timeFormat: "HH:mm",
  itemsPerPage: 12,
  flashSaleDuration: 8 * 60 * 60 * 1000,
} as const;

export const breakpoints = {
  sm: "640px",
  md: "768px",
  lg: "1024px",
  xl: "1280px",
  "2xl": "1440px",
} as const;

export const animation = {
  duration: {
    fast: 150,
    normal: 300,
    slow: 500,
  },
  ease: {
    default: [0.4, 0, 0.2, 1],
    bounce: [0.68, -0.55, 0.265, 1.55],
  },
} as const;

export type AppConfig = typeof appConfig;
