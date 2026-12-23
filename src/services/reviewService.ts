import { api } from "./api";
import type { Review } from "../types/api";

// Làm thêm: đánh giá sản phẩm
export async function getReviews(productId: number): Promise<Review[]> {
  const res = await api.get<Review[]>(`/products/${productId}/reviews`);
  return res.data;
}

// Gửi lại thì server cập nhật đánh giá cũ (mỗi khách một đánh giá cho mỗi sản phẩm)
export async function saveReview(productId: number, rating: number, comment: string): Promise<Review> {
  const res = await api.post<Review>(`/products/${productId}/reviews`, { rating, comment });
  return res.data;
}
