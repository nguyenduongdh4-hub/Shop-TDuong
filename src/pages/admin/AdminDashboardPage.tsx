import { useEffect, useState } from "react";
import type { CSSProperties } from "react";
import { Link } from "react-router";
import type { StatsOverview } from "../../types/api";
import { getOverview } from "../../services/statsService";
import { ORDER_STATUS_LABELS } from "../../services/orderService";
import type { OrderStatus } from "../../services/orderService";
import { getErrorMessage } from "../../services/api";
import { formatPrice } from "../../utils/format";
import AdminNav from "../../components/AdminNav";

const RANGES = [7, 30, 90];

// Mốc trục dọc tròn số: 1, 2, 2.5, 5 x 10^n
function niceMax(value: number): number {
  if (value <= 0) return 100000;
  const step = 10 ** Math.floor(Math.log10(value));
  return [1, 2, 2.5, 5, 10].map((m) => m * step).find((v) => v >= value)!;
}

// Số gọn cho trục: 250k, 1,5 tr
function compact(value: number): string {
  if (value >= 1e6) return `${(value / 1e6).toLocaleString("vi-VN", { maximumFractionDigits: 1 })} tr`;
  if (value >= 1e3) return `${Math.round(value / 1e3)}k`;
  return String(value);
}

const dayLabel = (date: string) => date.slice(8, 10) + "/" + date.slice(5, 7);

// Làm thêm: thống kê doanh thu, trạng thái đơn, sản phẩm bán chạy (biểu đồ vẽ bằng HTML/CSS, không thư viện)
export default function AdminDashboardPage() {
  const [days, setDays] = useState(7);
  const [stats, setStats] = useState<StatsOverview | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getOverview(days)
      .then((data) => {
        setStats(data);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)));
  }, [days]);

  const rows = stats?.revenueByDay ?? [];
  const top = niceMax(Math.max(0, ...rows.map((r) => r.revenue)));
  const peak = rows.reduce((best, r, i) => (r.revenue > (rows[best]?.revenue ?? 0) ? i : best), -1);
  // Nhãn ngày dưới trục: đủ chỗ thì hiện hết, nhiều ngày thì cách quãng
  const labelEvery = rows.length <= 10 ? 1 : rows.length <= 31 ? 5 : 15;

  return (
    <div className="container page-block admin-page">
      <div className="section-head-row">
        <h2 className="section-title">Thống kê cửa hàng</h2>
        <AdminNav />
      </div>

      <div className="admin-toolbar">
        <label>
          Khoảng thời gian{" "}
          <select value={days} onChange={(e) => setDays(Number(e.target.value))}>
            {RANGES.map((d) => (
              <option key={d} value={d}>
                {d} ngày gần nhất
              </option>
            ))}
          </select>
        </label>
      </div>

      {error && (
        <p className="error form-server-error" role="alert">
          {error}
        </p>
      )}

      {!stats ? (
        !error && <p className="status">Đang tải thống kê...</p>
      ) : (
        <>
          <div className="stat-tiles">
            <div className="stat-tile">
              <span>Doanh thu {stats.days} ngày</span>
              <strong>{formatPrice(stats.totals.revenue)}</strong>
              <small>Không tính đơn đã hủy, đã trừ giảm giá</small>
            </div>
            <div className="stat-tile">
              <span>Đơn hàng {stats.days} ngày</span>
              <strong>{stats.totals.orders}</strong>
              <small>Trong đó {stats.statusCounts.cancelled ?? 0} đơn đã hủy</small>
            </div>
            <div className="stat-tile">
              <span>Khách hàng</span>
              <strong>{stats.totals.customers}</strong>
              <small>Tổng số tài khoản khách</small>
            </div>
          </div>

          <section className="dash-card" aria-labelledby="chart-title">
            <h3 id="chart-title">Doanh thu theo ngày</h3>
            <div className="bar-chart">
              <div className="bar-chart-axis" aria-hidden="true">
                <span>{compact(top)}</span>
                <span>{compact(top / 2)}</span>
                <span>0</span>
              </div>
              <div className="bar-chart-plot">
                {rows.map((r, i) => (
                  <div
                    key={r.date}
                    className={i > rows.length * 0.66 ? "bar-col tip-left" : "bar-col"}
                    tabIndex={0}
                    role="img"
                    aria-label={`${dayLabel(r.date)}: ${formatPrice(r.revenue)}, ${r.orders} đơn`}
                  >
                    <div className="bar" style={{ "--h": `${(r.revenue / top) * 100}%` } as CSSProperties}>
                      {i === peak && <span className="bar-value">{compact(r.revenue)}</span>}
                    </div>
                    <span className="bar-tip" aria-hidden="true">
                      {dayLabel(r.date)}
                      <strong>{formatPrice(r.revenue)}</strong>
                      {r.orders} đơn
                    </span>
                  </div>
                ))}
              </div>
              <div />
              <div className="bar-chart-x" aria-hidden="true">
                {rows.map((r, i) => (
                  <span key={r.date}>{(rows.length - 1 - i) % labelEvery === 0 ? dayLabel(r.date) : ""}</span>
                ))}
              </div>
            </div>
            <details className="chart-table">
              <summary>Xem số liệu dạng bảng</summary>
              <table className="cart-table">
                <thead>
                  <tr>
                    <th>Ngày</th>
                    <th>Số đơn</th>
                    <th>Doanh thu</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.date}>
                      <td>{r.date.split("-").reverse().join("/")}</td>
                      <td>{r.orders}</td>
                      <td>{formatPrice(r.revenue)}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </details>
          </section>

          <div className="dash-grid">
            <section className="dash-card" aria-labelledby="status-title">
              <h3 id="status-title">Đơn theo trạng thái</h3>
              <ul className="status-count-list">
                {(Object.keys(ORDER_STATUS_LABELS) as OrderStatus[]).map((s) => (
                  <li key={s}>
                    <span className={`status-pill status-${s}`}>{ORDER_STATUS_LABELS[s]}</span>
                    <strong>{stats.statusCounts[s] ?? 0}</strong>
                  </li>
                ))}
              </ul>
              <Link to="/admin/orders" className="back-link">
                Xử lý đơn hàng
              </Link>
            </section>

            <section className="dash-card" aria-labelledby="top-title">
              <h3 id="top-title">Bán chạy nhất</h3>
              {stats.topProducts.length === 0 ? (
                <p className="review-empty">Chưa bán được sản phẩm nào trong {stats.days} ngày qua.</p>
              ) : (
                <table className="cart-table top-table">
                  <thead>
                    <tr>
                      <th>Sản phẩm</th>
                      <th>Đã bán</th>
                      <th>Tiền hàng</th>
                    </tr>
                  </thead>
                  <tbody>
                    {stats.topProducts.map((p) => (
                      <tr key={p.id}>
                        <td>
                          <Link to={`/products/${p.id}`} className="table-link">
                            {p.name}
                          </Link>
                        </td>
                        <td>{p.quantity}</td>
                        <td>{formatPrice(p.amount)}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </section>
          </div>
        </>
      )}
    </div>
  );
}
