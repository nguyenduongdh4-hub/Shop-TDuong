import type { Category, ProductSort } from "../types/api";

type Props = {
  keyword: string;
  categoryId: string;
  sort: ProductSort;
  inStockOnly: boolean;
  categories: Category[];
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: ProductSort) => void;
  onInStockOnlyChange: (checked: boolean) => void;
};

export default function SearchBar(props: Props) {
  return (
    <div className="container search-bar-wrap">
      <div className="search-bar">
        <div className="search-input-box">
          <span className="search-icon" aria-hidden="true">
            🔍
          </span>
          <input
            type="text"
            placeholder="Tìm tên bánh quy, kẹo dẻo, mochi, macaron..."
            aria-label="Tìm sản phẩm"
            value={props.keyword}
            onChange={(e) => props.onKeywordChange(e.target.value)}
          />
        </div>

        <select
          aria-label="Danh mục"
          value={props.categoryId}
          onChange={(e) => props.onCategoryChange(e.target.value)}
        >
          <option value="">Tất cả quầy bánh</option>
          {props.categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>

        <select
          aria-label="Sắp xếp"
          value={props.sort}
          onChange={(e) => props.onSortChange(e.target.value as ProductSort)}
        >
          <option value="newest">Mới nhất</option>
          <option value="price_asc">Giá: Thấp → Cao</option>
          <option value="price_desc">Giá: Cao → Thấp</option>
        </select>
      </div>

      <label className="stock-filter">
        <input
          type="checkbox"
          checked={props.inStockOnly}
          onChange={(e) => props.onInStockOnlyChange(e.target.checked)}
        />
        <span>Chỉ hiện sản phẩm còn hàng</span>
      </label>
    </div>
  );
}
