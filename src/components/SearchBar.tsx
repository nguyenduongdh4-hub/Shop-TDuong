import type { SortOrder } from "../utils/product";

type Props = {
  keyword: string;
  category: string;
  sort: SortOrder | "";
  inStockOnly: boolean;
  categories: string[];
  onKeywordChange: (value: string) => void;
  onCategoryChange: (value: string) => void;
  onSortChange: (value: SortOrder | "") => void;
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
            value={props.keyword}
            onChange={(e) => props.onKeywordChange(e.target.value)}
          />
        </div>

        <select
          value={props.category}
          onChange={(e) => props.onCategoryChange(e.target.value)}
        >
          <option value="">Tất cả quầy bánh</option>
          {props.categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>

        <select
          value={props.sort}
          onChange={(e) => props.onSortChange(e.target.value as SortOrder | "")}
        >
          <option value="">Sắp xếp mặc định</option>
          <option value="asc">Giá: Thấp → Cao</option>
          <option value="desc">Giá: Cao → Thấp</option>
        </select>

        <label className="stock-filter">
          <input
            type="checkbox"
            checked={props.inStockOnly}
            onChange={(e) => props.onInStockOnlyChange(e.target.checked)}
          />
          <span>Chỉ hiện sản phẩm còn hàng</span>
        </label>
      </div>
    </div>
  );
}
