import { Link } from "react-router";

const year = new Date().getFullYear();

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="footer-brand">🧁 ShopTDuong</p>
          <p>
            Tiệm bánh ngọt & kẹo thủ công mang hương vị ấm áp đến mọi buổi trà
            chiều của bạn.
          </p>
        </div>

        <div>
          <h4>Khám phá nhanh</h4>
          <ul>
            <li>
              <Link to="/">Thực đơn bánh kẹo</Link>
            </li>
            <li>
              <Link to="/cart">Giỏ bánh của bạn</Link>
            </li>
            <li>
              <Link to="/about">Câu chuyện tiệm bánh</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4>Liên hệ & Giờ mở cửa</h4>
          <p>Mở cửa: 08:00 – 21:30 hằng ngày</p>
          <p>Hotline: 1900 0000 · Email: hotro@shoptduong.vn</p>
        </div>
      </div>

      <div className="container footer-bottom">
        <p>© {year} ShopTDuong · Bài tập môn Công nghệ lập trình hiện đại</p>
      </div>
    </footer>
  );
}
