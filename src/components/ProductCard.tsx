import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { add } = useCart();
  const outOfStock = product.stock === 0;

  return (
    <div className="product-card">
      <Link to={`/products/${product.id}`} className="product-thumb">
        <img src={product.image} alt={product.name} />
        {outOfStock && <span className="out-of-stock-badge">Hết hàng</span>}
      </Link>
      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <Link to={`/products/${product.id}`} className="product-title-link">
          <h3>{product.name}</h3>
        </Link>
        <p className="product-price">{formatPrice(product.price)}</p>
        <button
          type="button"
          className="btn"
          disabled={outOfStock}
          onClick={() => add(product)}
        >
          Thêm vào giỏ
        </button>
      </div>
    </div>
  );
}
