import { NavLink } from "react-router";

const LINKS = [
  { to: "/admin/dashboard", label: "Thống kê" },
  { to: "/admin/products", label: "Sản phẩm" },
  { to: "/admin/orders", label: "Đơn hàng" },
  { to: "/admin/coupons", label: "Mã giảm giá" },
];

// Làm thêm: thanh chuyển giữa các trang quản trị
export default function AdminNav() {
  return (
    <nav className="admin-nav" aria-label="Trang quản trị">
      {LINKS.map((l) => (
        <NavLink key={l.to} to={l.to}>
          {l.label}
        </NavLink>
      ))}
    </nav>
  );
}
