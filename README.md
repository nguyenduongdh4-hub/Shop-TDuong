# ShopTDuong – Lab 1

Trang chủ cửa hàng bánh kẹo **ShopTDuong** xây dựng bằng **React + TypeScript + Vite** cho học phần *Công nghệ lập trình hiện đại* (Lab 1).

## Cấu trúc dự án

```text
src/
├── components/
│   ├── Banner.tsx        # BTVN 1: Khối khuyến mãi nổi bật
│   ├── CategoryList.tsx  # BTVN 2: Danh mục bánh kẹo lọc từ mảng products
│   ├── Header.tsx        # Thanh điều hướng & giỏ hàng
│   ├── ProductCard.tsx   # Thẻ sản phẩm (+ BTVN 3: nhãn Hết hàng & khóa nút mua)
│   ├── ProductList.tsx   # Lưới 6 sản phẩm tự co giãn
│   └── Footer.tsx        # Chân trang
├── data/
│   └── products.ts       # Kiểu dữ liệu Product & danh sách 6 sản phẩm bánh kẹo (ảnh thật)
├── App.tsx
├── App.css
└── main.tsx
```

## Cách chạy dự án

```bash
npm install
npm run dev
```

Mở trình duyệt tại `http://localhost:5173`.
