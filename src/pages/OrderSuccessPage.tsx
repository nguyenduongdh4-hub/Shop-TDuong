import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import type { Order } from "../types/api";
import { getOrderById } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";

export default function OrderSuccessPage() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    getOrderById(Number(id))
      .then((o) => {
        setOrder(o);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="container status">Đang tải đơn hàng...</p>;

  if (error || !order) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy đơn hàng"}</p>
        <Link to="/" className="back-link">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  return (
    <div className="container order-success">
      <div className="order-success-head">
        <span className="empty-emoji">🎉</span>
        <h2>Đặt hàng thành công!</h2>
        <p>
          Mã đơn hàng <strong>#{order.id}</strong>. Tiệm sẽ gọi xác nhận trước khi giao bánh.
        </p>
      </div>

      <div className="order-info">
        <p>
          <span>Người nhận</span>
          <strong>{order.customerName}</strong>
        </p>
        <p>
          <span>Số điện thoại</span>
          <strong>{order.phone}</strong>
        </p>
        <p>
          <span>Địa chỉ</span>
          <strong>{order.address}</strong>
        </p>
        <p>
          <span>Trạng thái</span>
          <strong>{order.status === "pending" ? "Chờ xác nhận" : order.status}</strong>
        </p>
      </div>

      <div className="cart-table-wrap">
        <table className="cart-table">
          <thead>
            <tr>
              <th>Sản phẩm</th>
              <th>Đơn giá</th>
              <th>Số lượng</th>
              <th>Thành tiền</th>
            </tr>
          </thead>
          <tbody>
            {order.items.map((item) => (
              <tr key={item.productId}>
                <td>{item.name}</td>
                <td>{formatPrice(item.unitPrice)}</td>
                <td>{item.quantity}</td>
                <td className="cart-subtotal">{formatPrice(item.unitPrice * item.quantity)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <td colSpan={3}>Tổng cộng</td>
              <td className="cart-subtotal">{formatPrice(order.total)}</td>
            </tr>
          </tfoot>
        </table>
      </div>

      <Link to="/" className="btn order-success-btn">
        ← Tiếp tục mua sắm
      </Link>
    </div>
  );
}
