import { Link } from "react-router";
import type { Product } from "../data/products";
import { getCategories } from "../utils/product";

type Props = {
  items: Product[];
};

const CATEGORY_ICONS: Record<string, string> = {
  "Bánh nướng": "🥐",
  "Kẹo dẻo": "🍬",
  Socola: "🍫",
  "Bánh lạnh": "🍰",
};

export default function CategoryList({ items }: Props) {
  const categories = getCategories(items);

  return (
    <section className="container category-section">
      <div className="section-head-row">
        <h2 className="section-title">Khám phá quầy bánh</h2>
        <span className="section-subtitle">Chọn nhanh theo hương vị yêu thích</span>
      </div>
      <div className="category-list">
        {categories.map((category) => {
          const count = items.filter((p) => p.category === category).length;
          return (
            <Link
              key={category}
              to={`/category/${encodeURIComponent(category)}`}
              className="category-chip"
            >
              <span className="category-icon">
                {CATEGORY_ICONS[category] ?? "🍪"}
              </span>
              <span className="category-meta">
                <strong>{category}</strong>
                <small>{count} món ngọt</small>
              </span>
              <span className="category-arrow">→</span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
