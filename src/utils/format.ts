export function formatPrice(value: number): string {
  return value.toLocaleString("vi-VN") + " đ";
}

// Làm thêm: điểm đánh giá kiểu Việt Nam, ví dụ 4,5
export function formatRating(value: number): string {
  return value.toLocaleString("vi-VN", { minimumFractionDigits: 1, maximumFractionDigits: 1 });
}
