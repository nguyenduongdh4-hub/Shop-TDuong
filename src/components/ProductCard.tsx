import { Link } from "react-router";
import type { Product } from "../data/products";
import { formatPrice, formatRating } from "../utils/format";
import RatingStars from "./RatingStars";
import { useCart } from "../hooks/useCart";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const { add } = useCart();
  const outOfStock = product.stock === 0;
  const lowStock = product.stock > 0 && product.stock <= 5;

  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-thumb">
        <img
          src={product.image || "https://placehold.co/400x300?text=ShopTDuong"}
          alt={product.name}
        />
        <span className="card-category-pill">{product.category}</span>
        {outOfStock && <span className="out-of-stock-badge">Hết hàng</span>}
        {lowStock && (
          <span className="low-stock-badge">Chỉ còn {product.stock}</span>
        )}
      </Link>

      <div className="product-body">
        <Link to={`/products/${product.id}`} className="product-title-link">
          <h3>{product.name}</h3>
        </Link>
        <p className="card-rating">
          {product.reviewCount && product.avgRating ? (
            <>
              <RatingStars value={product.avgRating} />
              <span>
                {formatRating(product.avgRating)} ({product.reviewCount} đánh giá)
              </span>
            </>
          ) : (
            <span>Chưa có đánh giá</span>
          )}
        </p>
        {product.description && (
          <p className="product-excerpt">{product.description}</p>
        )}

        <div className="product-footer-row">
          <p className="product-price">{formatPrice(product.price)}</p>
          <button
            type="button"
            className="btn card-add-btn"
            disabled={outOfStock}
            onClick={() => add(product)}
          >
            {outOfStock ? "Tạm hết" : "+ Thêm giỏ"}
          </button>
        </div>
      </div>
    </article>
  );
}
