import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import type { Coupon } from "../../types/api";
import { createCoupon, getCoupons, setCouponActive } from "../../services/couponService";
import type { CouponInput } from "../../services/couponService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";
import AdminNav from "../../components/AdminNav";

const EMPTY: CouponInput = { code: "", discountPercent: 10, minOrderTotal: 0, usageLimit: 100, expiresAt: null };

// Ngày trước giờ sau, ví dụ 28/2/2027 23:59
const formatDateTime = (iso: string) => {
  const d = new Date(iso);
  return `${d.toLocaleDateString("vi-VN")} ${d.toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" })}`;
};

// Trạng thái hiển thị: khóa > hết hạn > hết lượt > đang dùng
function couponState(c: Coupon): { label: string; className: string } {
  if (!c.isActive) return { label: "Đã khóa", className: "status-cancelled" };
  if (c.expired) return { label: "Hết hạn", className: "status-pending" };
  if (c.usedCount >= c.usageLimit) return { label: "Hết lượt", className: "status-pending" };
  return { label: "Đang dùng", className: "status-done" };
}

// Làm thêm: admin xem, tạo, khóa/mở mã giảm giá
export default function AdminCouponsPage() {
  const [coupons, setCoupons] = useState<Coupon[] | null>(null);
  const [form, setForm] = useState<CouponInput>(EMPTY);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const load = () => {
    getCoupons()
      .then(setCoupons)
      .catch((err) => setError(getErrorMessage(err)));
  };

  useEffect(() => {
    load();
  }, []);

  const handleChange = <K extends keyof CouponInput>(key: K, value: CouponInput[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setMessage("");
    setSubmitting(true);
    try {
      const created = await createCoupon(form);
      setMessage(`Đã tạo mã ${created.code}`);
      setForm(EMPTY);
      load();
    } catch (err) {
      setError(getErrorMessage(err)); // mã trùng: 409, sai dữ liệu: 400
    } finally {
      setSubmitting(false);
    }
  };

  const toggle = async (c: Coupon) => {
    setError("");
    setMessage("");
    try {
      const updated = await setCouponActive(c.code, !c.isActive);
      setCoupons((prev) => (prev ?? []).map((x) => (x.code === c.code ? updated : x)));
      setMessage(`${updated.isActive ? "Đã mở lại" : "Đã khóa"} mã ${c.code}`);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="container page-block admin-page">
      <div className="section-head-row">
        <h2 className="section-title">Mã giảm giá</h2>
        <AdminNav />
      </div>

      <form className="form admin-form" onSubmit={handleSubmit} noValidate>
        <h3>Tạo mã mới</h3>
        <div className="admin-form-grid coupon-form-grid">
          <label>
            Mã
            <input
              value={form.code}
              placeholder="VD: TET2027"
              maxLength={20}
              onChange={(e) => handleChange("code", e.target.value.toUpperCase())}
            />
          </label>
          <label>
            Giảm (%)
            <input
              type="number"
              min={1}
              max={90}
              value={form.discountPercent}
              onChange={(e) => handleChange("discountPercent", Number(e.target.value))}
            />
          </label>
          <label>
            Đơn tối thiểu (đ)
            <input
              type="number"
              min={0}
              step={1000}
              value={form.minOrderTotal}
              onChange={(e) => handleChange("minOrderTotal", Number(e.target.value))}
            />
          </label>
          <label>
            Số lượt dùng
            <input
              type="number"
              min={1}
              value={form.usageLimit}
              onChange={(e) => handleChange("usageLimit", Number(e.target.value))}
            />
          </label>
          <label>
            Hết hạn lúc
            <input
              type="datetime-local"
              value={form.expiresAt ?? ""}
              onChange={(e) => handleChange("expiresAt", e.target.value || null)}
            />
            <small className="hint">Để trống nếu không hết hạn</small>
          </label>
        </div>

        {error && (
          <p className="error form-server-error" role="alert">
            {error}
          </p>
        )}
        {message && (
          <p className="form-success" role="status">
            {message}
          </p>
        )}

        <div className="admin-form-actions">
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? "Đang lưu..." : "Tạo mã"}
          </button>
        </div>
      </form>

      {!coupons ? (
        !error && <p className="status">Đang tải mã giảm giá...</p>
      ) : coupons.length === 0 ? (
        <p className="empty">Chưa có mã giảm giá nào.</p>
      ) : (
        <div className="cart-table-wrap">
          <table className="cart-table admin-table">
            <thead>
              <tr>
                <th>Mã</th>
                <th>Giảm</th>
                <th>Đơn tối thiểu</th>
                <th>Đã dùng</th>
                <th>Hết hạn</th>
                <th>Trạng thái</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {coupons.map((c) => {
                const state = couponState(c);
                return (
                  <tr key={c.code}>
                    <td>
                      <code className="coupon-code">{c.code}</code>
                    </td>
                    <td className="cart-subtotal">{c.discountPercent}%</td>
                    <td>{c.minOrderTotal > 0 ? formatPrice(c.minOrderTotal) : "Không yêu cầu"}</td>
                    <td>
                      {c.usedCount}/{c.usageLimit}
                    </td>
                    <td>{c.expiresAt ? formatDateTime(c.expiresAt) : "Không hết hạn"}</td>
                    <td>
                      <span className={`status-pill ${state.className}`}>{state.label}</span>
                    </td>
                    <td className="admin-row-actions">
                      <button
                        type="button"
                        className={c.isActive ? "link-btn danger" : "link-btn coupon-enable"}
                        onClick={() => toggle(c)}
                      >
                        {c.isActive ? "Khóa" : "Mở lại"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
