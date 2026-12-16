import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import ProductList from "../components/ProductList";
import type { Product } from "../data/products";
import { getCategories, getProducts } from "../services/productService";
import { getErrorMessage } from "../services/api";

export default function CategoryPage() {
  const { name } = useParams();
  const categoryName = decodeURIComponent(name ?? "");

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // URL chứa tên danh mục, API lọc theo id: tra id từ danh sách danh mục trước
  useEffect(() => {
    setLoading(true);
    getCategories()
      .then(async (categories) => {
        const category = categories.find((c) => c.name === categoryName);
        if (!category) {
          setError(`Không có danh mục "${categoryName}"`);
          return;
        }
        // shortcut: API cho tối đa 50 sản phẩm một trang, đủ cho tiệm hiện tại; danh mục lớn hơn thì thêm phân trang
        const res = await getProducts({ categoryId: category.id, limit: 50 });
        setProducts(res.items);
        setError("");
      })
      .catch((err) => setError(getErrorMessage(err)))
      .finally(() => setLoading(false));
  }, [categoryName]);

  if (loading) return <p className="container status">Đang tải danh mục...</p>;
  if (error) return <p className="container status error">{error}</p>;

  return (
    <>
      <div className="container category-breadcrumb">
        <Link to="/" className="back-link">
          ← Tất cả sản phẩm
        </Link>
      </div>
      <ProductList title={`Danh mục: ${categoryName}`} items={products} />
    </>
  );
}
