# ShopTDuong – Lab 1 đến Lab 8

Front-end cửa hàng bánh kẹo **ShopTDuong** viết bằng **React + TypeScript + React Router + Context API** cho học phần *Công nghệ lập trình hiện đại*. Từ Lab 7, dữ liệu lấy từ back-end Express [shop-TDuong-server](https://github.com/nguyenduongdh4-hub/shop-TDuong-server) qua axios; Lab 8 thêm đăng nhập, phân quyền và trang quản trị.

## Cấu trúc dự án

```text
├── public/images/           # Ảnh sản phẩm bánh kẹo
├── playground/
│   ├── es6.ts               # Lab 2: Thực hành 9 chủ đề cú pháp ES6+
│   └── test-cart.ts         # Lab 2: Kiểm thử hàm giỏ hàng & lọc sản phẩm
├── .env.example             # VITE_API_URL (địa chỉ API)
└── src/
    ├── components/          # Layout, Header, Banner, CategoryList, SearchBar, ProductCard,
    │                        # ProductList, Pagination, ProtectedRoute, Footer
    ├── context/             # CartContext (lưu localStorage), AuthContext (đăng nhập)
    ├── hooks/               # useCart, useAuth
    ├── pages/               # Trang chủ, chi tiết, danh mục, giỏ hàng, thanh toán, xác nhận đơn,
    │   │                    # đăng nhập, đăng ký, đơn của tôi, giới thiệu, 404
    │   └── admin/           # Lab 8: quản trị sản phẩm, quản trị đơn hàng
    ├── services/            # api.ts (axios + interceptor token), productService, orderService, authService
    ├── types/               # Kiểu dữ liệu trả về từ API
    ├── data/products.ts     # Kiểu Product
    └── utils/               # format.ts, product.ts, cart.ts
```

## Cách chạy dự án

Cần chạy back-end `shop-TDuong-server` ở cổng 4000 trước.

```bash
cp .env.example .env
npm install
npm run dev
```

Mở `http://localhost:5173`.

## Kiểm tra thư viện (BTVN Lab 8)

Chạy ngày 17/12/2026 bằng npm 11.17.0, Node.js 24.19.0:

```bash
npm audit
```

| Repo | Số gói đã quét | Kết quả |
|---|---|---|
| shop-TDuong (front-end) | 126 (36 dùng khi chạy, 91 chỉ dùng khi phát triển) | `found 0 vulnerabilities` |
| shop-TDuong-server (back-end) | 95 | `found 0 vulnerabilities` |

Cách xử lý:

- Lần này không có lỗ hổng nào nên không phải sửa gì.
- `npm outdated` chỉ báo vài bản vá nhỏ (vite 8.4.4, react-router 8.5.5, oxlint…), không liên quan bảo mật, nên giữ nguyên để không đổi phiên bản giữa chừng bài lab.
- Khi `npm audit` báo lỗi: chạy `npm audit fix` (không dùng `--force` vì có thể nâng bản chính làm hỏng code), rồi chạy lại `npm run build` và thử lại các trang. Nếu lỗi chỉ nằm trong gói dùng khi phát triển (vite, oxlint) thì không ảnh hưởng bản chạy thật, có thể chờ bản sửa.
