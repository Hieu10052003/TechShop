import { z } from "zod";

// ────────────────────────────────────────────────────────────
//  Auth
// ────────────────────────────────────────────────────────────

export const RegisterSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z
    .string()
    .min(8, "Mật khẩu tối thiểu 8 ký tự")
    .max(72, "Mật khẩu tối đa 72 ký tự")
    .regex(/[A-Z]/, "Cần ít nhất 1 chữ hoa")
    .regex(/[0-9]/, "Cần ít nhất 1 chữ số"),
  fullName: z.string().min(2).max(100),
  phone: z
    .string()
    .regex(/^(0|\+84)[0-9]{9,10}$/, "Số điện thoại VN không hợp lệ")
    .optional(),
});

export const LoginSchema = z.object({
  email: z.string().email("Email không hợp lệ"),
  password: z.string().min(1),
});

export type RegisterInput = z.infer<typeof RegisterSchema>;
export type LoginInput = z.infer<typeof LoginSchema>;

// ────────────────────────────────────────────────────────────
//  Cart
// ────────────────────────────────────────────────────────────

export const CartItemUpsertSchema = z.object({
  productId: z.string().min(1),
  quantity: z.coerce.number().int().min(1).max(99),
});

export const CartItemPatchSchema = z.object({
  quantity: z.coerce.number().int().min(1).max(99),
});

export type CartItemUpsertInput = z.infer<typeof CartItemUpsertSchema>;
export type CartItemPatchInput = z.infer<typeof CartItemPatchSchema>;

// ────────────────────────────────────────────────────────────
//  Order
// ────────────────────────────────────────────────────────────

export const AddressInputSchema = z.object({
  fullName: z.string().min(2).max(100),
  phone: z.string().regex(/^(0|\+84)[0-9]{9,10}$/),
  province: z.string().min(1),
  district: z.string().min(1),
  ward: z.string().min(1),
  street: z.string().min(1).max(255),
  isDefault: z.boolean().default(false),
});

export const CreateOrderSchema = z.object({
  addressId: z.string().min(1),
  paymentMethod: z.enum(["COD", "BANK_TRANSFER", "MOMO", "VNPAY", "CREDIT_CARD"]),
  note: z.string().max(500).optional(),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.coerce.number().int().min(1).max(99),
      })
    )
    .min(1, "Đơn hàng cần ít nhất 1 sản phẩm"),
});

export type AddressInput = z.infer<typeof AddressInputSchema>;
export type CreateOrderInput = z.infer<typeof CreateOrderSchema>;
