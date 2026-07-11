import { request, requestFull } from "@/lib/api-client";
import { productService } from "./product.service";

export { productService };
export type { ProductsQueryParams } from "./product.service";

// ────────────────────────────────────────────────────────────
//  Auth
// ────────────────────────────────────────────────────────────

import type { AuthSession, LoginInput, RegisterInput } from "@techshop/shared";

export const authService = {
  async login(input: LoginInput) {
    return request<AuthSession>({
      method: "POST",
      url: "/auth/login",
      data: input,
    });
  },
  async register(input: RegisterInput) {
    return request<AuthSession>({
      method: "POST",
      url: "/auth/register",
      data: input,
    });
  },
  async logout() {
    return request<{ message: string }>({
      method: "POST",
      url: "/auth/logout",
    });
  },
  async me() {
    return request<AuthSession>({
      method: "GET",
      url: "/auth/me",
    });
  },
};

// ────────────────────────────────────────────────────────────
//  Cart (placeholder — sẽ implement khi backend ready)
// ────────────────────────────────────────────────────────────

export const cartService = {
  async getCart() {
    return requestFull<unknown[]>({
      method: "GET",
      url: "/cart",
    }).catch(() => ({ data: [], meta: {} }));
  },
  async addItem(_productId: string, _quantity: number) {
    return { success: true };
  },
  async removeItem(_productId: string) {
    return { success: true };
  },
  async updateItem(_productId: string, _quantity: number) {
    return { success: true };
  },
};

// ────────────────────────────────────────────────────────────
//  Coupon (placeholder)
// ────────────────────────────────────────────────────────────

export const couponService = {
  async getAvailableCoupons() {
    return [];
  },
  async validateCoupon(_code: string, _subtotal: number) {
    return { valid: false, discount: 0 };
  },
};

// ────────────────────────────────────────────────────────────
//  Order (placeholder)
// ────────────────────────────────────────────────────────────

export const orderService = {
  async getShippingMethods() {
    return [];
  },
  async getPaymentMethods() {
    return [];
  },
  async createOrder(_payload: unknown) {
    return { orderId: "mock-" + Date.now() };
  },
};
