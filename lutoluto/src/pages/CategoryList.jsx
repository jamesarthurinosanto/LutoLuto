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
            className="block rounded-sm bg-neutral-200 px-3 py-3 text-center text-sm font-semibold uppercase tracking-wide text-neutral-800 transition hover:bg-neutral-300"
          >
            {c.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
