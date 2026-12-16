import { Link } from "react-router";
import type { Category } from "../types/api";

type Props = {
  categories: Category[];
};

const CATEGORY_ICONS: Record<string, string> = {
  "Bánh nướng": "🥐",
  "Kẹo dẻo": "🍬",
  Socola: "🍫",
  "Bánh lạnh": "🍰",
};

export default function CategoryList({ categories }: Props) {
  if (categories.length === 0) return null;

  return (
    <section className="container category-section">
      <div className="section-head-row">
        <h2 className="section-title">Khám phá quầy bánh</h2>
        <span className="section-subtitle">Chọn nhanh theo hương vị yêu thích</span>
      </div>
      <div className="category-list">
        {categories.map((c) => (
          <Link
            key={c.id}
            to={`/category/${encodeURIComponent(c.name)}`}
            className="category-chip"
          >
            <span className="category-icon">{CATEGORY_ICONS[c.name] ?? "🍪"}</span>
            <span className="category-meta">
              <strong>{c.name}</strong>
              <small>Xem các món</small>
            </span>
            <span className="category-arrow">→</span>
          </Link>
        ))}
      </div>
    </section>
  );
}
