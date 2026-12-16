import { useEffect, useState } from "react";
import type { ReactNode } from "react";
import type { User } from "../types/auth";
import * as authService from "../services/authService";
import axios from "axios";
import { TOKEN_KEY } from "../services/api";
import { AuthContext } from "./authContextObject";
import type { AuthContextValue } from "./authContextObject";

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  // Có token thì phải chờ /auth/me xong mới biết đã đăng nhập hay chưa
  const [loading, setLoading] = useState(() => !!localStorage.getItem(TOKEN_KEY));

  // Mở trang: còn token thì lấy lại thông tin người dùng; token hỏng (401) thì xóa.
  // Lỗi mạng hay server tạm tắt thì giữ token, tải lại trang là đăng nhập lại được.
  useEffect(() => {
    if (!localStorage.getItem(TOKEN_KEY)) return;
    authService
      .getMe()
      .then(setUser)
      .catch((err) => {
        if (axios.isAxiosError(err) && err.response?.status === 401) localStorage.removeItem(TOKEN_KEY);
      })
      .finally(() => setLoading(false));
  }, []);

  const saveSession = (token: string, u: User) => {
    localStorage.setItem(TOKEN_KEY, token);
    setUser(u);
    return u;
  };

  const value: AuthContextValue = {
    user,
    loading,
    login: async (email, password) => {
      const { token, user: u } = await authService.login(email, password);
      return saveSession(token, u);
    },
    register: async (fullName, email, password) => {
      const { token, user: u } = await authService.register(fullName, email, password);
      return saveSession(token, u);
    },
    logout: () => {
      localStorage.removeItem(TOKEN_KEY);
      setUser(null);
    },
  };

  return <AuthContext value={value}>{children}</AuthContext>;
}
