import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/ProductList";
import ProductReviews from "../components/ProductReviews";
import type { Product } from "../data/products";
import { getProductById, getProducts } from "../services/productService";
import { getErrorMessage } from "../services/api";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [similarProducts, setSimilarProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    setLoading(true);
    setQuantity(1);
    getProductById(Number(id))
      .then((p) => {
        setProduct(p);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [id]);

  // BTVN 2: sản phẩm cùng danh mục, bỏ chính sản phẩm đang xem
  const categoryId = product?.categoryId;
  const productId = product?.id;
  useEffect(() => {
    if (!categoryId) return;
    getProducts({ categoryId, limit: 4 })
      .then((res) => setSimilarProducts(res.items.filter((p) => p.id !== productId)))
      .catch(() => setSimilarProducts([]));
  }, [categoryId, productId]);

  if (loading) return <p className="container status">Đang tải...</p>;

  if (error || !product) {
    return (
      <div className="container status">
        <p className="error">{error || "Không tìm thấy sản phẩm"}</p>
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
    <>
      <div className="container category-breadcrumb">
        <Link to="/" className="back-link">
          ← Quay lại thực đơn bánh
        </Link>
      </div>

      <div className="container detail">
        <div className="detail-media">
          <img
            src={product.image || "https://placehold.co/400x300?text=ShopTDuong"}
            alt={product.name}
          />
        </div>

        <div className="detail-info">
          <Link
            to={`/category/${encodeURIComponent(product.category)}`}
            className="product-category category-link"
          >
            🍪 {product.category}
          </Link>
          <h1>{product.name}</h1>
          <p className="product-price detail-price">
            {formatPrice(product.price)}
          </p>
          <p className="detail-desc">{product.description}</p>

          <div className="bakery-ticket">
            <div>
              <span>Tình trạng quầy</span>
              <strong>
                {product.stock > 0
                  ? `Còn lại ${product.stock} hộp tươi mới`
                  : "Đã hết mẻ hôm nay"}
              </strong>
            </div>
            <div>
              <span>Bảo quản</span>
              <strong>Ngăn mát / Nhiệt độ phòng thoáng mát</strong>
            </div>
            <div>
              <span>Đóng gói</span>
              <strong>Hộp giấy Kraft kèm túi giữ nhiệt</strong>
            </div>
          </div>

          {product.stock > 0 ? (
            <div className="detail-actions">
              <div className="detail-stepper">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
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
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock, q + 1))
                  }
                  disabled={quantity >= product.stock}
                >
                  +
                </button>
              </div>

              <button
                type="button"
                className="btn btn-outline"
                onClick={() => add(product, quantity)}
              >
                + Thêm vào giỏ
              </button>
              <button type="button" className="btn" onClick={handleBuy}>
                Mua ngay
              </button>
            </div>
          ) : (
            <span className="badge-out">Hết hàng</span>
          )}
        </div>
      </div>

      <ProductReviews
        key={product.id}
        productId={product.id}
        avgRating={product.avgRating}
        reviewCount={product.reviewCount}
        onSaved={() => getProductById(product.id).then(setProduct).catch(() => {})}
      />

      <div className="similar-section">
        <ProductList title="Sản phẩm cùng danh mục" items={similarProducts} />
      </div>
    </>
  );
}
