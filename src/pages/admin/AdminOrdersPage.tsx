import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ORDER_STATUS_LABELS, getAllOrders, updateOrderStatus } from "../../services/orderService";
import type { AdminOrder, OrderStatus } from "../../services/orderService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";

const STATUSES = Object.keys(ORDER_STATUS_LABELS) as OrderStatus[];

// BTVN 1: admin xem toàn bộ đơn, lọc theo trạng thái và đổi trạng thái
export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<AdminOrder[] | null>(null);
  const [filter, setFilter] = useState<OrderStatus | "">("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  useEffect(() => {
    getAllOrders(filter || undefined)
      .then((data) => {
        setOrders(data);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)));
  }, [filter]);

  const changeStatus = async (order: AdminOrder, status: OrderStatus) => {
    if (status === "cancelled" && !confirm(`Hủy đơn #${order.id}? Tồn kho sẽ được cộng lại.`)) return;
    setError("");
    setMessage("");
    try {
      const updated = await updateOrderStatus(order.id, status);
      setOrders((prev) =>
        (prev ?? [])
          .map((o) => (o.id === order.id ? { ...o, status: updated.status } : o))
          .filter((o) => !filter || o.status === filter)
      );
      setMessage(`Đơn #${order.id}: ${ORDER_STATUS_LABELS[status]}`);
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <div className="container page-block admin-page">
      <div className="section-head-row">
        <h2 className="section-title">Quản trị đơn hàng</h2>
        <Link to="/admin/products" className="back-link">
          ← Quản trị sản phẩm
        </Link>
      </div>

      <div className="admin-toolbar">
        <label>
          Lọc theo trạng thái{" "}
          <select value={filter} onChange={(e) => setFilter(e.target.value as OrderStatus | "")}>
            <option value="">Tất cả</option>
            {STATUSES.map((s) => (
              <option key={s} value={s}>
                {ORDER_STATUS_LABELS[s]}
              </option>
            ))}
          </select>
        </label>
        {message && (
          <span className="form-success" role="status">
            {message}
          </span>
        )}
      </div>

      {error && (
        <p className="error form-server-error" role="alert">
          {error}
        </p>
      )}

      {!orders ? (
        !error && <p className="status">Đang tải đơn hàng...</p>
      ) : orders.length === 0 ? (
        <p className="empty">Không có đơn hàng nào.</p>
      ) : (
        <div className="cart-table-wrap">
          <table className="cart-table admin-table">
            <thead>
              <tr>
                <th>Mã đơn</th>
                <th>Khách hàng</th>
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
                  <td>
                    {o.customerName}
                    <small className="table-sub">{o.phone}</small>
                  </td>
                  <td>{new Date(o.createdAt).toLocaleString("vi-VN")}</td>
                  <td className="cart-subtotal">{formatPrice(o.total)}</td>
                  <td>
                    <select
                      aria-label={`Trạng thái đơn #${o.id}`}
                      className={`status-select status-${o.status}`}
                      value={o.status}
                      disabled={o.status === "cancelled"}
                      onChange={(e) => changeStatus(o, e.target.value as OrderStatus)}
                    >
                      {STATUSES.map((s) => (
                        <option key={s} value={s}>
                          {ORDER_STATUS_LABELS[s]}
                        </option>
                      ))}
                    </select>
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
