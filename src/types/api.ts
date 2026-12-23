import type { Product } from "../data/products";

export type Category = {
  id: number;
  name: string;
};

export type ProductSort = "newest" | "price_asc" | "price_desc";

export type ProductQuery = {
  keyword?: string;
  categoryId?: number;
  inStock?: boolean;
  sort?: ProductSort;
  page?: number;
  limit?: number;
};

export type ProductPage = {
  items: Product[];
  total: number;
  page: number;
  totalPages: number;
};

export type OrderInput = {
  customerName: string;
  phone: string;
  address: string;
  items: { productId: number; quantity: number }[];
  couponCode?: string; // làm thêm: chỉ gửi mã, số tiền giảm do server tính
};

export type Order = {
  id: number;
  customerName: string;
  phone: string;
  address: string;
  couponCode: string | null;
  discount: number; // số tiền được giảm
  total: number; // số tiền khách trả thật (đã trừ discount)
  status: string;
  createdAt: string;
  items: { productId: number; name: string; quantity: number; unitPrice: number }[];
};

// ---------- Làm thêm ----------
export type Review = {
  id: number;
  rating: number;
  comment: string;
  createdAt: string;
  fullName: string;
};

export type Coupon = {
  code: string;
  discountPercent: number;
  minOrderTotal: number;
  expiresAt: string | null;
  usageLimit: number;
  usedCount: number;
  isActive: 0 | 1; // MySQL trả BOOLEAN dạng 0/1
  expired: 0 | 1;
  createdAt: string;
};

export type CouponCheck = {
  code: string;
  discountPercent: number;
  subtotal: number;
  discount: number;
  total: number;
};

export type StatsOverview = {
  days: number;
  from: string;
  revenueByDay: { date: string; revenue: number; orders: number }[];
  statusCounts: Record<string, number>;
  topProducts: { id: number; name: string; quantity: number; amount: number }[];
  totals: { revenue: number; orders: number; customers: number };
};
