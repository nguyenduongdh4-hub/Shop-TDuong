import { api } from "./api";
import type { Coupon, CouponCheck } from "../types/api";

// Làm thêm: mã giảm giá
export async function checkCoupon(code: string, subtotal: number): Promise<CouponCheck> {
  const res = await api.post<CouponCheck>("/coupons/check", { code, subtotal });
  return res.data;
}

// Admin
export type CouponInput = {
  code: string;
  discountPercent: number;
  minOrderTotal: number;
  usageLimit: number;
  expiresAt: string | null;
};

export async function getCoupons(): Promise<Coupon[]> {
  const res = await api.get<Coupon[]>("/coupons");
  return res.data;
}

export async function createCoupon(input: CouponInput): Promise<Coupon> {
  const res = await api.post<Coupon>("/coupons", input);
  return res.data;
}

export async function setCouponActive(code: string, isActive: boolean): Promise<Coupon> {
  const res = await api.patch<Coupon>(`/coupons/${code}`, { isActive });
  return res.data;
}
