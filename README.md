# ShopTDuong – Lab 1, Lab 2 & Lab 3

Ứng dụng cửa hàng bánh kẹo **ShopTDuong** xây dựng bằng **React + TypeScript + Vite** cho học phần *Công nghệ lập trình hiện đại*.

## Cấu trúc dự án

```text
├── playground/
│   ├── es6.ts            # Lab 2: Thực hành 9 chủ đề cú pháp ES6+
│   └── test-cart.ts      # Lab 2: Kiểm thử hàm giỏ hàng & lọc sản phẩm bằng Node.js
└── src/
    ├── components/
    │   ├── Banner.tsx        # Khối khuyến mãi nổi bật
    │   ├── CartPanel.tsx     # Lab 3: Khung giỏ hàng tương tác (tăng/giảm/xóa/tổng tiền)
    │   ├── Header.tsx        # Thanh điều hướng & nút mở giỏ hàng
    │   ├── ProductCard.tsx   # Thẻ sản phẩm + nút Thêm vào giỏ
    │   ├── ProductList.tsx   # Lưới sản phẩm & trạng thái rỗng
    │   ├── SearchBar.tsx     # Lab 3: Thanh tìm kiếm, lọc danh mục & sắp xếp có kiểm soát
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
```
