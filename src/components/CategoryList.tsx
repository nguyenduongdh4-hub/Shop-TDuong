import { Link } from "react-router";
import type { Product } from "../data/products";
import { getCategories } from "../utils/product";

type Props = {
  items: Product[];
};

export default function CategoryList({ items }: Props) {
  const categories = getCategories(items);

  return (
    <section className="container category-section">
      <h2 className="section-title">Danh mục bánh kẹo</h2>
      <div className="category-list">
        {categories.map((category) => (
          <Link
            key={category}
            to={`/category/${encodeURIComponent(category)}`}
            className="category-chip"
          >
            {category}
          </Link>
        ))}
      </div>
    </section>
  );
}
