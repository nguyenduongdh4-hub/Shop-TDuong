import { Link } from "react-router";

export default function Banner() {
  return (
    <section className="container banner-section">
      <div className="banner">
        <div className="banner-content">
          <span className="banner-tag">✨ Tiệm bánh kẹo thủ công · Fresh Daily</span>
          <h1>Vị ngọt tan chảy đánh thức mọi giác quan</h1>
          <p>
            Từ hộp bánh quy bơ Đan Mạch giòn rụm, socola tươi Truffle Bỉ mịn
            màng đến bánh Mochi dâu tây mọng nước — làm mới mỗi ngày từ nguyên
            liệu bơ sữa tuyển chọn.
          </p>

          <div className="banner-cta-group">
            <a href="#products" className="btn banner-btn">
              Mua ngay
            </a>
            <Link to="/about" className="banner-secondary-btn">
              Tìm hiểu tiệm bánh →
            </Link>
          </div>

          <div className="banner-perks">
            <div>
              <strong>100%</strong>
              <span>Bơ sữa nguyên chất</span>
            </div>
            <div>
              <strong>2 Giờ</strong>
              <span>Giao lạnh nội thành</span>
            </div>
            <div>
              <strong>4.9 ★</strong>
              <span>Khách hàng yêu thích</span>
            </div>
          </div>
        </div>

        <div className="banner-showcase" aria-hidden="true">
          <div className="showcase-card showcase-main">
            <img src="/images/macaron-phap.jpg" alt="" />
            <span className="showcase-sticker">Best Seller 🍬</span>
          </div>
          <div className="showcase-card showcase-sub-top">
            <img src="/images/banh-mochi-dau.jpg" alt="" />
          </div>
          <div className="showcase-card showcase-sub-bottom">
            <img src="/images/banh-quy-bo.jpg" alt="" />
          </div>
        </div>
      </div>
    </section>
  );
}
