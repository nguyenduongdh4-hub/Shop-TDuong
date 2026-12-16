import { useEffect, useState } from "react";
import { Link } from "react-router";
import { getMyOrders, statusLabel } from "../services/orderService";
import type { OrderSummary } from "../services/orderService";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";

export default function MyOrdersPage() {
  const [orders, setOrders] = useState<OrderSummary[] | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getMyOrders()
      .then(setOrders)
      .catch((err) => setError(getErrorMessage(err)));
  }, []);

  if (error) return <p className="container status error">{error}</p>;
  if (!orders) return <p className="container status">Đang tải...</p>;

  return (
    <div className="container page-block">
      <h2 className="section-title">Đơn hàng của tôi</h2>
      {orders.length === 0 ? (
        <div className="empty">
          <p>Bạn chưa có đơn hàng nào.</p>
          <Link to="/" className="back-link">
            ← Chọn bánh ngay
          </Link>
        </div>
      ) : (
        <div className="cart-table-wrap">
          <table className="cart-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Ngày đặt</th>
                <th>Tổng tiền</th>
                <th>Trạng thái</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>
                    <Link to={`/orders/${o.id}`} className="table-link">
                      #{o.id}
                    </Link>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleString("vi-VN")}</td>
                  <td className="cart-subtotal">{formatPrice(o.total)}</td>
                  <td>
                    <span className={`status-pill status-${o.status}`}>{statusLabel(o.status)}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
