export const apiConfig = {
  baseUrl: process.env.NEXT_PUBLIC_API_URL || "https://api.techshop.vn/v1",
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
    "Accept-Language": "vi-VN",
  },
  withCredentials: true,
} as const;

export const endpoints = {
  products: "/products",
  categories: "/categories",
  brands: "/brands",
  auth: {
    login: "/auth/login",
    register: "/auth/register",
    logout: "/auth/logout",
    refresh: "/auth/refresh",
    me: "/auth/me",
  },
  cart: "/cart",
  wishlist: "/wishlist",
  orders: "/orders",
  flashSale: "/flash-sale",
  coupons: "/coupons",
  reviews: "/reviews",
} as const;

export type ApiConfig = typeof apiConfig;
