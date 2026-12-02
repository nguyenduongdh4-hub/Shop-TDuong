import type { CartItem } from "../utils/cart";
import { calcTotal } from "../utils/cart";
import { formatPrice } from "../utils/format";

type Props = {
  items: CartItem[];
  onChangeQuantity: (productId: number, quantity: number) => void;
  onRemove: (productId: number) => void;
  onClose: () => void;
};

export default function CartPanel({
  items,
  onChangeQuantity,
  onRemove,
  onClose,
}: Props) {
  return (
    <>
      <div className="cart-backdrop" onClick={onClose} aria-hidden="true" />
      <aside className="cart-panel">
        <div className="cart-head">
          <h2>Giỏ hàng</h2>
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Đóng giỏ hàng"
          >
            ✕
          </button>
        </div>

        {items.length === 0 ? (
          <p className="empty">Giỏ hàng đang trống.</p>
        ) : (
          <ul className="cart-list">
            {items.map(({ product, quantity }) => (
              <li key={product.id} className="cart-item">
                <div className="cart-item-info">
                  <strong>{product.name}</strong>
                  <p>{formatPrice(product.price)}</p>
                </div>
                <div className="qty">
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(product.id, quantity - 1)}
                  >
                    −
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={() => onChangeQuantity(product.id, quantity + 1)}
                    disabled={quantity >= product.stock}
                  >
                    +
                  </button>
                </div>
                <button
                  type="button"
                  className="link-btn"
                  onClick={() => onRemove(product.id)}
                >
                  Xóa
                </button>
              </li>
            ))}
          </ul>
        )}

        <div className="cart-total">
          <span>Tổng cộng</span>
          <strong>{formatPrice(calcTotal(items))}</strong>
        </div>
      </aside>
    </>
  );
}
