import { Link } from "react-router";

export default function AboutPage() {
  return (
    <div className="container about-page">
      <div className="about-card">
        <h2>Giới thiệu ShopTDuong</h2>
        <p>
          <strong>ShopTDuong</strong> là cửa hàng bánh kẹo trực tuyến chuyên
          cung cấp các dòng bánh quy bơ Đan Mạch, socola tươi Bỉ, bánh Mochi
          Nhật Bản, bánh bông lan Castella và Macaron Pháp tươi ngon mỗi ngày.
        </p>
        <p>
          Ứng dụng được xây dựng bằng <strong>React + TypeScript + Vite</strong>{" "}
          với kiến trúc đa trang sử dụng <strong>React Router</strong> và quản
          lý giỏ hàng toàn cục bằng <strong>Context API</strong> trong học phần{" "}
          <em>Công nghệ lập trình hiện đại</em>.
        </p>
        <Link to="/" className="back-link">
          ← Khám phá bánh kẹo ngay
        </Link>
      </div>
    </div>
  );
}
