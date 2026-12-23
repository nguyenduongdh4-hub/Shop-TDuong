import { api } from "./api";
import type { Order, OrderInput } from "../types/api";

export async function createOrder(input: OrderInput): Promise<Order> {
  const res = await api.post<Order>("/orders", input);
  return res.data;
}

export async function getOrderById(id: number): Promise<Order> {
  const res = await api.get<Order>(`/orders/${id}`);
  return res.data;
}

export type OrderSummary = { id: number; discount: number; total: number; status: string; createdAt: string };

export async function getMyOrders(): Promise<OrderSummary[]> {
  const res = await api.get<OrderSummary[]>("/orders/my");
  return res.data;
}

// BTVN 1: quản trị đơn hàng (chỉ admin)
export type OrderStatus = "pending" | "confirmed" | "shipping" | "done" | "cancelled";
export type AdminOrder = OrderSummary & { customerName: string; phone: string; address: string };

export async function getAllOrders(status?: OrderStatus): Promise<AdminOrder[]> {
  const res = await api.get<AdminOrder[]>("/orders", { params: { status } });
  return res.data;
}

export async function updateOrderStatus(id: number, status: OrderStatus): Promise<Order> {
  const res = await api.patch<Order>(`/orders/${id}/status`, { status });
  return res.data;
}

export const ORDER_STATUS_LABELS: Record<OrderStatus, string> = {
  pending: "Chờ xác nhận",
  confirmed: "Đã xác nhận",
  shipping: "Đang giao",
  done: "Hoàn thành",
  cancelled: "Đã hủy",
};

export const statusLabel = (status: string) => ORDER_STATUS_LABELS[status as OrderStatus] ?? status;
