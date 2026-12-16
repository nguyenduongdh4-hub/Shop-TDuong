import axios from "axios";

// Một instance axios dùng chung: địa chỉ API đọc từ file .env
export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
});

export const TOKEN_KEY = "shopmini-token";

// Tự gắn token vào MỌI request nếu đã đăng nhập
api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// BTVN 3: token hết hạn/không hợp lệ (401 cho request CÓ gửi token) thì xóa token, về trang đăng nhập.
// Bỏ qua request không có token, ví dụ đăng nhập sai mật khẩu cũng trả 401.
// Bỏ qua /auth/me lúc mở trang: AuthContext tự xóa token, khách vẫn xem tiếp trang công khai.
api.interceptors.response.use(undefined, (err) => {
  if (
    axios.isAxiosError(err) &&
    err.response?.status === 401 &&
    err.config?.headers?.Authorization &&
    err.config.url !== "/auth/me"
  ) {
    localStorage.removeItem(TOKEN_KEY);
    if (window.location.pathname !== "/login") window.location.assign("/login");
  }
  return Promise.reject(err);
});

// Lấy câu thông báo lỗi dễ hiểu từ lỗi axios
export function getErrorMessage(err: unknown): string {
  if (axios.isAxiosError(err)) {
    const data = err.response?.data;
    // Lỗi kiểm tra dữ liệu từ back-end: { message, errors: [{ field, message }] }
    if (data?.errors?.length) return data.errors.map((e: { message: string }) => e.message).join("; ");
    if (data?.message) return data.message;
    if (err.code === "ERR_NETWORK") return "Không kết nối được máy chủ. Back-end đã chạy chưa?";
    return err.message;
  }
  return "Đã có lỗi xảy ra";
}
