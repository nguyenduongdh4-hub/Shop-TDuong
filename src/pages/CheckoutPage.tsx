import { useState } from "react";
import type { FormEvent } from "react";
import { Link, useNavigate } from "react-router";
import { useCart } from "../hooks/useCart";
import { useAuth } from "../hooks/useAuth";
import { createOrder } from "../services/orderService";
import { checkCoupon } from "../services/couponService";
import type { CouponCheck } from "../types/api";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";

type FormData = {
  customerName: string;
  phone: string;
  address: string;
};

export default function CheckoutPage() {
  const { items, total, clear } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState<FormData>({
    customerName: user?.fullName ?? "",
    phone: "",
    address: "",
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState("");
  // Làm thêm: mã giảm giá. Số tiền ở đây chỉ để xem trước, server tính lại khi đặt hàng
  const [couponInput, setCouponInput] = useState("");
  const [coupon, setCoupon] = useState<CouponCheck | null>(null);
  const [couponError, setCouponError] = useState("");
  const [checkingCoupon, setCheckingCoupon] = useState(false);

  if (items.length === 0) {
    return (
      <div className="container status">
        <span className="empty-emoji">🧺</span>
        <p>Giỏ hàng đang trống.</p>
        <Link to="/" className="back-link">
          ← Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  // Giỏ đổi sau khi áp mã thì phải áp lại để tính đúng tiền giảm
  const applied = coupon && coupon.subtotal === total ? coupon : null;
  const payable = applied ? applied.total : total;

  const handleApplyCoupon = async (e: FormEvent) => {
    e.preventDefault();
    if (!couponInput.trim()) return;
    setCheckingCoupon(true);
    setCouponError("");
    try {
      setCoupon(await checkCoupon(couponInput.trim(), total));
    } catch (err) {
      setCoupon(null);
      setCouponError(getErrorMessage(err));
    } finally {
      setCheckingCoupon(false);
    }
  };

  const removeCoupon = () => {
    setCoupon(null);
    setCouponInput("");
    setCouponError("");
  };

  // Một hàm onChange dùng chung cho mọi ô nhập, dựa vào tên trường
  const handleChange = (name: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  // Kiểm tra ở client để báo lỗi nhanh; server vẫn kiểm tra lại
  const validate = (): boolean => {
    const e: Partial<FormData> = {};
    if (form.customerName.trim().length < 2) e.customerName = "Nhập họ tên";
    if (!/^0\d{9}$/.test(form.phone.trim())) e.phone = "Số điện thoại gồm 10 số, bắt đầu bằng 0";
    if (form.address.trim().length < 5) e.address = "Nhập địa chỉ giao hàng";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);
    setServerError("");
    try {
      const order = await createOrder({
        ...form,
        items: items.map((i) => ({ productId: i.product.id, quantity: i.quantity })),
        couponCode: applied?.code,
      });
      clear();
      navigate(`/orders/${order.id}`, { replace: true });
    } catch (err) {
      setServerError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="container checkout">
      <form className="form" onSubmit={handleSubmit} noValidate>
        <h2>Thông tin giao hàng</h2>
        <label>
          Họ tên
          <input
            value={form.customerName}
            aria-invalid={!!errors.customerName}
            onChange={(e) => handleChange("customerName", e.target.value)}
          />
          {errors.customerName && <small className="error">{errors.customerName}</small>}
        </label>
        <label>
          Số điện thoại
          <input
            type="tel"
            value={form.phone}
            aria-invalid={!!errors.phone}
            onChange={(e) => handleChange("phone", e.target.value)}
          />
          {errors.phone && <small className="error">{errors.phone}</small>}
        </label>
        <label>
          Địa chỉ
          <textarea
            rows={3}
            value={form.address}
            aria-invalid={!!errors.address}
            onChange={(e) => handleChange("address", e.target.value)}
          />
          {errors.address && <small className="error">{errors.address}</small>}
        </label>
        {serverError && (
          <p className="error form-server-error" role="alert">
            {serverError}
          </p>
        )}
        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Đang gửi..." : `Đặt hàng · ${formatPrice(payable)}`}
        </button>
      </form>

      <aside className="order-summary">
        <h3>Đơn hàng ({items.length} sản phẩm)</h3>
        {items.map(({ product, quantity }) => (
          <p key={product.id}>
            {product.name} × {quantity}
            <span>{formatPrice(product.price * quantity)}</span>
          </p>
        ))}
        <form className="coupon-box" onSubmit={handleApplyCoupon} noValidate>
          <label htmlFor="coupon-code">Mã giảm giá</label>
          <div className="coupon-row">
            <input
              id="coupon-code"
              value={couponInput}
              placeholder="VD: NGOT10"
              autoComplete="off"
              aria-invalid={!!couponError}
              onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
            />
            <button type="submit" className="btn btn-outline" disabled={checkingCoupon || !couponInput.trim()}>
              {checkingCoupon ? "Đang kiểm tra..." : "Áp dụng"}
            </button>
          </div>
          {couponError && (
            <small className="error" role="alert">
              {couponError}
            </small>
          )}
        </form>
        {applied && (
          <>
            <p>
              Tạm tính <span>{formatPrice(total)}</span>
            </p>
            <p className="coupon-applied">
              <span>
                Mã {applied.code} (-{applied.discountPercent}%){" "}
                <button type="button" className="link-btn" onClick={removeCoupon}>
                  Bỏ mã
                </button>
              </span>
              <span>-{formatPrice(applied.discount)}</span>
            </p>
          </>
        )}
        <p className="order-total">
          Tổng cộng <strong>{formatPrice(payable)}</strong>
        </p>
        <Link to="/cart" className="back-link">
          ← Sửa giỏ hàng
        </Link>
      </aside>
    </div>
  );
}
