import { useEffect, useState } from "react";
import { useSearchParams } from "react-router";
import Banner from "../components/Banner";
import CategoryList from "../components/CategoryList";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";
import Pagination from "../components/Pagination";
import type { Product } from "../data/products";
import type { Category, ProductPage, ProductSort } from "../types/api";
import { getCategories, getProducts } from "../services/productService";
import { getErrorMessage } from "../services/api";

const SORTS: ProductSort[] = ["newest", "price_asc", "price_desc"];

export default function HomePage() {
  const [data, setData] = useState<ProductPage | null>(null);
  const [categories, setCategories] = useState<Category[]>([]);
  const [lowStock, setLowStock] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // BTVN 1: bộ lọc nằm trên URL (/?page=2&categoryId=1) để gửi link vẫn thấy đúng trang
  const [params, setParams] = useSearchParams();
  const keyword = params.get("keyword") ?? "";
  const categoryId = params.get("categoryId") ?? "";
  const inStock = params.get("inStock") === "1";
  const sortParam = params.get("sort") as ProductSort;
  const sort: ProductSort = SORTS.includes(sortParam) ? sortParam : "newest";
  const page = Math.max(1, Number(params.get("page")) || 1);

  // Danh mục: tải một lần
  useEffect(() => {
    getCategories().then(setCategories).catch(() => setCategories([]));
    // BTVN Lab 2: khu "Sản phẩm sắp hết hàng" (còn 1–5 cái)
    // shortcut: lấy tối đa 50 sản phẩm rồi lọc ở client, đủ cho 12 sản phẩm; nhiều hơn thì thêm tham số lọc tồn kho ở API
    getProducts({ limit: 50 })
      .then((res) => setLowStock(res.items.filter((p) => p.stock >= 1 && p.stock <= 5)))
      .catch(() => setLowStock([]));
  }, []);

  // Sản phẩm: tải lại mỗi khi điều kiện lọc hoặc trang thay đổi
  useEffect(() => {
    setLoading(true);
    // Chờ 400 ms sau lần gõ cuối mới gọi API (debounce)
    const timer = setTimeout(() => {
      getProducts({
        keyword: keyword || undefined,
        categoryId: categoryId ? Number(categoryId) : undefined,
        inStock: inStock || undefined,
        sort,
        page,
        limit: 8,
      })
        .then((res) => {
          setData(res);
          setError("");
        })
        .catch((err) => setError(getErrorMessage(err)))
        .finally(() => setLoading(false));
    }, 400);
    // Hàm dọn dẹp: hủy lần gọi cũ nếu người dùng gõ tiếp
    return () => clearTimeout(timer);
  }, [keyword, categoryId, inStock, sort, page]);

  // Ghi điều kiện lên URL; giá trị mặc định thì bỏ khỏi URL cho gọn.
  // Đổi bộ lọc thì quay về trang 1 (xóa page).
  const updateParams = (changes: Record<string, string>) => {
    setParams(
      (prev) => {
        const next = new URLSearchParams(prev);
        if (!("page" in changes)) next.delete("page");
        for (const [key, value] of Object.entries(changes)) {
          const isDefault = !value || (key === "sort" && value === "newest") || (key === "page" && value === "1");
          if (isDefault) next.delete(key);
          else next.set(key, value);
        }
        return next;
      },
      { replace: true }
    );
  };

  return (
    <>
      <Banner />
      <CategoryList categories={categories} />
      <div id="products">
        <SearchBar
          keyword={keyword}
          categoryId={categoryId}
          sort={sort}
          inStockOnly={inStock}
          categories={categories}
          onKeywordChange={(v) => updateParams({ keyword: v })}
          onCategoryChange={(v) => updateParams({ categoryId: v })}
          onSortChange={(v) => updateParams({ sort: v })}
          onInStockOnlyChange={(checked) => updateParams({ inStock: checked ? "1" : "" })}
        />
        {error && <p className="container status error">{error}</p>}
        {loading && !data && !error && <p className="container status">Đang tải sản phẩm...</p>}
        {data && !error && (
          <div className={loading ? "loading-fade" : ""}>
            <ProductList title="Sản phẩm" items={data.items} />
            <Pagination
              page={data.page}
              totalPages={data.totalPages}
              onChange={(p) => updateParams({ page: String(p) })}
            />
          </div>
        )}
      </div>
      {lowStock.length > 0 && <ProductList title="Sản phẩm sắp hết hàng" items={lowStock} />}
    </>
  );
}
