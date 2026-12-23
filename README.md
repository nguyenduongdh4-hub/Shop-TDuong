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
    │   └── admin/           # Lab 8: quản trị sản phẩm, đơn hàng; làm thêm: thống kê, mã giảm giá
    ├── services/            # api.ts (axios + interceptor token), productService, orderService, authService,
    │                        # làm thêm: reviewService, couponService, statsService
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

## Chức năng làm thêm (ngoài các buổi lab)

Ba chức năng này không có trong đề Lab 1 đến Lab 8. Phần API, cách nâng cấp CSDL và các mã giảm giá mẫu được ghi trong README của [shop-TDuong-server](https://github.com/nguyenduongdh4-hub/shop-TDuong-server). Giao diện dùng lại màu, font và các class sẵn có của tiệm (`.form`, `.cart-table`, `.status-pill`, `.btn`), không thêm thư viện nào.

### 1. Đánh giá sản phẩm

- Thẻ sản phẩm (`ProductCard`) hiện 5 ngôi sao, điểm trung bình và số đánh giá, ví dụ "4,5 (3 đánh giá)". Sản phẩm chưa ai chấm thì ghi "Chưa có đánh giá".
- Trang chi tiết có mục "Khách nói gì về món này" (`components/ProductReviews.tsx`): điểm trung bình, danh sách đánh giá mới nhất trước, và form chọn sao + nhận xét tối đa 500 ký tự.
- Form chỉ hiện khi đã đăng nhập. Khách chưa nhận món đó mà vẫn gửi thì câu lỗi của server ("Chỉ khách đã mua và nhận sản phẩm này mới được đánh giá") hiện ngay dưới form. Gửi lại sẽ thay đánh giá cũ, điểm trung bình cập nhật ngay.

### 2. Mã giảm giá

- Trang thanh toán có ô "Mã giảm giá" và nút "Áp dụng". Mã hợp lệ thì phiếu bên phải hiện tạm tính, dòng giảm giá, tổng mới và nút "Bỏ mã"; nút đặt hàng cũng đổi sang số tiền sau giảm. Mã sai, hết hạn, hết lượt hoặc chưa đủ đơn tối thiểu thì hiện câu lỗi từ server.
- Số tiền giảm trên trang thanh toán chỉ để xem trước. Khi đặt hàng, front-end chỉ gửi `couponCode`, server tự tính lại.
- Trang đơn hàng (`/orders/:id`) hiện thêm tạm tính, dòng giảm giá kèm mã và số tiền khách trả.
- Trang `/admin/coupons` (chỉ admin): tạo mã mới, xem số lượt đã dùng, ngày hết hạn, trạng thái (Đang dùng, Hết hạn, Hết lượt, Đã khóa) và khóa hoặc mở lại từng mã.

### 3. Thống kê cho admin

Trang `/admin/dashboard` (chỉ admin) chọn được 7, 30 hoặc 90 ngày gần nhất và có:

- Ba ô tổng: doanh thu (không tính đơn hủy, đã trừ giảm giá), số đơn trong kỳ và tổng số tài khoản khách.
- Biểu đồ cột doanh thu theo ngày viết bằng HTML/CSS thuần, không dùng thư viện biểu đồ. Cột rộng tối đa 24px, bo 4px ở đầu cột, cột cao nhất có nhãn số tiền. Rê chuột hoặc dùng phím Tab lên một cột sẽ hiện ngày, doanh thu và số đơn. Nút "Xem số liệu dạng bảng" mở bảng số liệu cho người không xem được biểu đồ.
- Số đơn theo từng trạng thái và bảng 5 sản phẩm bán chạy nhất.

Các trang quản trị có thanh chuyển trang chung (`components/AdminNav.tsx`): Thống kê, Sản phẩm, Đơn hàng, Mã giảm giá. Link "Quản trị" trên header vẫn mở trang sản phẩm như Lab 8.

Đã kiểm tra: `npm run lint` không có lỗi (còn 4 cảnh báo cũ `set-state-in-effect` từ các lab trước), `npm run build` chạy được, `npm audit` báo `found 0 vulnerabilities`.
