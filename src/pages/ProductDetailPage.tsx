import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import type { Product } from "../data/products";
import { getProductById } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [product, setProduct] = useState<Product | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  // Chạy lại mỗi khi id trên URL thay đổi
  useEffect(() => {
    let active = true;
    setLoading(true);
    setError("");
    getProductById(Number(id))
      .then((p) => {
        if (active) {
          setProduct(p);
          setQuantity(1);
        }
      })
      .catch((err: Error) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) return <p className="container status">Đang tải...</p>;
  if (error) return <p className="container status error">{error}</p>;

  if (!product) {
    return (
      <div className="container status">
        <p>Không tìm thấy sản phẩm.</p>
        <Link to="/" className="back-link">
          ← Về trang chủ
        </Link>
      </div>
    );
  }

  const handleBuy = () => {
    add(product, quantity);
    navigate("/cart");
  };

  return (
    <div className="container detail">
      <div className="detail-media">
        <img src={product.image} alt={product.name} />
      </div>
      <div className="detail-info">
        <span className="product-category">{product.category}</span>
        <h1>{product.name}</h1>
        <p className="product-price detail-price">
          {formatPrice(product.price)}
        </p>
        <p className="detail-desc">{product.description}</p>
        <p className="detail-stock">Còn lại: {product.stock} sản phẩm</p>

        {product.stock > 0 ? (
          <div className="detail-actions">
            <input
              type="number"
              min={1}
              max={product.stock}
              value={quantity}
              onChange={(e) => {
                const next = Number(e.target.value);
                if (!Number.isNaN(next)) {
                  setQuantity(Math.min(product.stock, Math.max(1, next)));
                }
              }}
            />
            <button type="button" className="btn" onClick={handleBuy}>
              Mua ngay
            </button>
          </div>
        ) : (
          <span className="badge-out">Hết hàng</span>
        )}
      </div>
    </div>
  );
}
