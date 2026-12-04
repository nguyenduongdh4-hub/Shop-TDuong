import { Link, NavLink } from "react-router";
import { useCart } from "../hooks/useCart";

export default function Header() {
  const { count } = useCart();

  return (
    <header className="header-wrap">
      <div className="promo-Ribbon">
        <div className="container promo-inner">
          <span>🍪 Mẻ bánh nướng mới ra lò mỗi sáng 8:00</span>
          <span className="promo-dot">•</span>
          <span>Miễn phí giao hàng cho đơn từ 199.000 đ</span>
          <span className="promo-dot">•</span>
          <span>Tặng hộp quà nơ lụa miễn phí</span>
        </div>
      </div>

      <div className="header">
        <div className="container header-inner">
          <Link to="/" className="logo">
            <span className="logo-badge">🧁</span>
            <span className="logo-text">
              Shop<span>TDuong</span>
              <small>Sweet Patisserie</small>
            </span>
          </Link>

          <nav className="nav">
            <NavLink to="/" end>
              Thực đơn bánh
            </NavLink>
            <NavLink to="/about">Câu chuyện tiệm</NavLink>
          </nav>

          <Link to="/cart" className="cart-link">
            <span>🛒 Giỏ bánh</span>
            <strong className="cart-pill-count">{count}</strong>
          </Link>
        </div>
      </div>
    </header>
  );
}
