import { Link } from "react-router";

export default function AboutPage() {
  return (
    <div className="container about-page">
      <div className="about-card">
        <span className="banner-tag">🧁 Sweet Patisserie Since 2026</span>
        <h2>Giới thiệu ShopTDuong</h2>
        <p>
          <strong>ShopTDuong</strong> khởi nguồn từ niềm đam mê những mẻ bánh
          nướng thơm lừng bơ sữa và kẹo ngọt thủ công tinh tế. Chúng mình tuyển
          chọn từng hộp bánh quy bơ Đan Mạch, socola tươi Truffle Bỉ, bánh Mochi
          Nhật Bản, bông lan mật ong Castella đến Macaron Pháp rực rỡ sắc màu.
        </p>

        <div className="about-pillars">
          <div className="pillar-item">
            <span>🧈</span>
            <h3>Nguyên liệu chuẩn vị</h3>
            <p>Sử dụng bơ lạt động vật, cacao nguyên chất và trái cây tươi chọn lọc mỗi ngày.</p>
          </div>
          <div className="pillar-item">
            <span>🔥</span>
            <h3>Ra lò tươi mới</h3>
            <p>Không trữ đông dài ngày, giữ trọn độ giòn xốp và lớp nhân kem mềm mịn.</p>
          </div>
          <div className="pillar-item">
            <span>🎁</span>
            <h3>Đóng gói quà tặng</h3>
            <p>Hộp cứng chỉn chu kèm túi giữ lạnh chuyên dụng cho các dòng bánh kem & socola tươi.</p>
          </div>
        </div>

        <Link to="/" className="btn about-cta">
          ← Khám phá bánh kẹo ngay hôm nay
        </Link>
      </div>
    </div>
  );
}
