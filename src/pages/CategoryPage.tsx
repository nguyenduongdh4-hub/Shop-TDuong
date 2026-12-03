import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getProducts } from "../services/productService";
import { filterProducts } from "../utils/product";

export default function CategoryPage() {
  const { name } = useParams();
  const categoryName = decodeURIComponent(name ?? "");

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getProducts()
      .then((data) => setProducts(data))
      .catch((err: Error) => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p className="container status">Đang tải danh mục...</p>;
  if (error) return <p className="container status error">{error}</p>;

  const filtered = filterProducts(products, { category: categoryName });

  return (
    <>
      <div className="container category-breadcrumb">
        <Link to="/" className="back-link">
          ← Tất cả sản phẩm
        </Link>
      </div>
      <ProductList title={`Danh mục: ${categoryName}`} items={filtered} />
    </>
  );
}
