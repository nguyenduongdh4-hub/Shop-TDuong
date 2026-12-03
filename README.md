# ShopTDuong – Lab 1 đến Lab 4

Ứng dụng cửa hàng bánh kẹo **ShopTDuong** đa trang xây dựng bằng **React + TypeScript + React Router + Context API** cho học phần *Công nghệ lập trình hiện đại*.

## Cấu trúc dự án

```text
├── public/
│   ├── data/products.json   # Lab 4: Dữ liệu JSON giả lập API sản phẩm
│   └── images/              # Bộ ảnh chụp bánh kẹo thật
├── playground/
│   ├── es6.ts               # Lab 2: Thực hành 9 chủ đề cú pháp ES6+
│   └── test-cart.ts         # Lab 2: Kiểm thử hàm giỏ hàng & lọc sản phẩm
└── src/
    ├── components/
    │   ├── Layout.tsx       # Lab 4: Khung giao diện chung (Header + Outlet + Footer)
    │   ├── Header.tsx       # Thanh điều hướng NavLink & Link giỏ hàng
    │   ├── Banner.tsx       # Khối khuyến mãi nổi bật
    │   ├── CategoryList.tsx # Danh sách chip danh mục bánh kẹo
    │   ├── SearchBar.tsx    # Thanh tìm kiếm, lọc & sắp xếp có kiểm soát
    │   ├── ProductCard.tsx  # Thẻ sản phẩm liên kết trang chi tiết + thêm giỏ
    │   ├── ProductList.tsx  # Lưới sản phẩm & trạng thái rỗng
    │   └── Footer.tsx       # Chân trang
    ├── context/             # Lab 4: CartContext & lưu trữ localStorage
    ├── hooks/               # Lab 4: Custom hook useCart
    ├── pages/               # Lab 4: HomePage, ProductDetailPage, CategoryPage, CartPage, AboutPage, NotFoundPage
    ├── services/            # Lab 4: productService (fetch /data/products.json)
    ├── data/products.ts
    └── utils/               # format.ts, product.ts, cart.ts
```

## Cách chạy dự án

```bash
npm install
npm run dev
```
