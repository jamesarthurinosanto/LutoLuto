import { Link } from "react-router-dom";
import { EmptyState } from "../components/ui";
import { useCategories } from "../context/CategoryContext";

export default function CategoryList() {
  const { categories } = useCategories();

  if (categories.length === 0) {
    return (
      <EmptyState title="No categories yet">
        <Link to="/categories/new" className="underline">
          Add a category
        </Link>
      </EmptyState>
    );
  }

  return (
    <ul className="mx-auto grid max-w-3xl grid-cols-2 gap-6 py-6 sm:grid-cols-3">
      {categories.map((c) => (
        <li key={c.id}>
          <Link
            to={`/categories/${c.id}`}
            className="block rounded-2xl border border-line bg-white px-4 py-6 text-center font-display text-lg font-semibold text-ink shadow-sm transition hover:-translate-y-0.5 hover:border-leaf hover:bg-leaf-tint hover:text-leaf-deep hover:shadow-md"
          >
            {c.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
