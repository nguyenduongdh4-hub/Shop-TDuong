# ShopTDuong – Lab 1 & Lab 2

Trang chủ cửa hàng bánh kẹo **ShopTDuong** xây dựng bằng **React + TypeScript + Vite** cho học phần *Công nghệ lập trình hiện đại*.

## Cấu trúc dự án

```text
├── playground/
│   ├── es6.ts            # Lab 2: Thực hành 9 chủ đề cú pháp ES6+
│   └── test-cart.ts      # Lab 2: Kiểm thử hàm giỏ hàng & lọc sản phẩm bằng Node.js
└── src/
    ├── components/
    │   ├── Banner.tsx        # Khối khuyến mãi nổi bật
    │   ├── CategoryList.tsx  # Danh mục bánh kẹo (dùng getCategories)
    │   ├── Header.tsx        # Thanh điều hướng & giỏ hàng
    │   ├── ProductCard.tsx   # Thẻ sản phẩm (dùng formatPrice + nhãn Hết hàng)
    │   ├── ProductList.tsx   # Lưới sản phẩm tự co giãn
    │   └── Footer.tsx        # Chân trang
    ├── data/
    │   └── products.ts       # Kiểu dữ liệu Product & danh sách 6 sản phẩm bánh kẹo
    ├── utils/
    │   ├── format.ts         # Định dạng tiền tệ formatPrice
    │   ├── product.ts        # getCategories, filterProducts, searchByPriceRange, groupByCategory
    │   └── cart.ts           # 5 hàm xử lý giỏ hàng bất biến
    ├── App.tsx
    ├── App.css
    └── main.tsx
```

## Cách chạy dự án

```bash
npm install
npm run dev
node playground/es6.ts
node playground/test-cart.ts
```
