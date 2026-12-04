import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { formatPrice } from "../utils/format";
import { useCart } from "../hooks/useCart";

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { add } = useCart();

  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loadedId, setLoadedId] = useState<string | undefined>(undefined);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    let active = true;
    getProducts()
      .then((data) => {
        if (active) {
          setAllProducts(data);
          setError("");
          setQuantity(1);
        }
      })
      .catch((err: Error) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoadedId(id);
      });
    return () => {
      active = false;
    };
  }, [id]);

  const loading = loadedId !== id;
  if (loading) return <p className="container status">Đang tải...</p>;
  if (error) return <p className="container status error">{error}</p>;

  const product = allProducts.find((p) => p.id === Number(id));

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

  const similarProducts = allProducts
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 3);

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
          <img src={product.image} alt={product.name} />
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

      <div className="similar-section">
        <ProductList title="Sản phẩm tương tự" items={similarProducts} />
      </div>
    </>
  );
}
