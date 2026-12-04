import { Link } from "react-router";
import { useCart } from "../hooks/useCart";
import { formatPrice } from "../utils/format";

const FREE_SHIP_THRESHOLD = 199000;

export default function CartPage() {
  const { items, total, changeQuantity, remove, clear } = useCart();

  if (items.length === 0) {
    return (
      <div className="container status">
        <span className="empty-emoji">🧺</span>
        <h2>Giỏ hàng đang trống.</h2>
        <p>Hãy chọn vài hộp bánh quy bơ hay mochi ngọt ngào cho hôm nay nhé!</p>
        <Link to="/" className="btn empty-cta-btn">
          ← Tiếp tục mua sắm
        </Link>
      </div>
    );
  }

  const remainingFreeShip = Math.max(0, FREE_SHIP_THRESHOLD - total);
  const progressPercent = Math.min(100, (total / FREE_SHIP_THRESHOLD) * 100);

  return (
    <div className="container">
      <div className="section-head-row">
        <h2 className="section-title">Giỏ bánh của bạn</h2>
        <button type="button" className="clear-btn" onClick={clear}>
          Xóa hết
        </button>
      </div>

      <div className="cart-layout">
        <div className="cart-main-col">
          <div className="freeship-banner">
            <p>
              {remainingFreeShip === 0 ? (
                <>🎉 Đơn hàng đã đủ điều kiện <strong>Miễn phí giao hàng</strong>!</>
              ) : (
                <>
                  Mua thêm <strong>{formatPrice(remainingFreeShip)}</strong> để
                  được <strong>Miễn phí giao hàng</strong>!
                </>
              )}
            </p>
            <div className="freeship-track">
              <div
                className="freeship-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <div className="cart-table-wrap">
            <table className="cart-table">
              <thead>
                <tr>
                  <th>Sản phẩm</th>
                  <th>Đơn giá</th>
                  <th>Số lượng</th>
                  <th>Thành tiền</th>
                  <th></th>
                </tr>
              </thead>
              <tbody>
                {items.map(({ product, quantity }) => (
                  <tr key={product.id}>
                    <td>
                      <Link
                        to={`/products/${product.id}`}
                        className="cart-product-cell"
                      >
                        <img src={product.image} alt={product.name} />
                        <div>
                          <span>{product.name}</span>
                          <small>{product.category}</small>
                        </div>
                      </Link>
                    </td>
                    <td>{formatPrice(product.price)}</td>
                    <td>
                      <div className="qty">
                        <button
                          type="button"
                          onClick={() =>
                            changeQuantity(product.id, quantity - 1)
                          }
                        >
                          −
                        </button>
                        <span>{quantity}</span>
                        <button
                          type="button"
                          onClick={() =>
                            changeQuantity(product.id, quantity + 1)
                          }
                          disabled={quantity >= product.stock}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td className="cart-subtotal">
                      {formatPrice(product.price * quantity)}
                    </td>
                    <td>
                      <button
                        type="button"
                        className="link-btn"
                        onClick={() => remove(product.id)}
                      >
                        Xóa
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <aside className="cart-receipt">
          <h3>Phiếu tạm tính</h3>
          <div className="receipt-row">
            <span>Tạm tính</span>
            <span>{formatPrice(total)}</span>
          </div>
          <div className="receipt-row">
            <span>Phí vận chuyển</span>
            <span>
              {remainingFreeShip === 0 ? "Miễn phí" : formatPrice(25000)}
            </span>
          </div>
          <div className="receipt-divider" />
          <div className="receipt-row receipt-total">
            <span>Tổng cộng</span>
            <strong>{formatPrice(total)}</strong>
          </div>
          <button type="button" className="btn receipt-checkout-btn" disabled>
            Đặt hàng
          </button>
          <Link to="/" className="back-link receipt-continue">
            ← Chọn thêm bánh kẹo
          </Link>
        </aside>
      </div>
    </div>
  );
}
