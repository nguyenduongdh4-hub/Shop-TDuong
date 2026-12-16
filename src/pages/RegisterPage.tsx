import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useLocation, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import { getErrorMessage } from "../services/api";

export default function RegisterPage() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from: string = location.state?.from || "/";

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    // Kiểm tra nhanh trên client; email trùng, mật khẩu yếu... do server báo
    if (password !== confirm) {
      setError("Hai mật khẩu không khớp");
      return;
    }
    setSubmitting(true);
    setError("");
    try {
      await register(fullName, email, password);
      navigate(from, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container auth-page">
      <form className="form" onSubmit={handleSubmit}>
        <h2>Đăng ký</h2>
        <label>
          Họ tên
          <input autoComplete="name" value={fullName} onChange={(e) => setFullName(e.target.value)} required />
        </label>
        <label>
          Email
          <input type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label>
          Mật khẩu
          <input
            type="password"
            autoComplete="new-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <small className="hint">Tối thiểu 8 ký tự, có cả chữ và số</small>
        </label>
        <label>
          Nhập lại mật khẩu
          <input
            type="password"
            autoComplete="new-password"
            value={confirm}
            onChange={(e) => setConfirm(e.target.value)}
            required
          />
        </label>
        {error && (
          <p className="error form-server-error" role="alert">
            {error}
          </p>
        )}
        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Đang tạo tài khoản..." : "Đăng ký"}
        </button>
        <p className="auth-switch">
          Đã có tài khoản?{" "}
          <Link to="/login" state={location.state}>
            Đăng nhập
          </Link>
        </p>
      </form>
    </div>
  );
}
