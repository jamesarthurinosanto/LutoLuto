import { useParams } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import { BackButton, EmptyState } from "../components/ui";
import { useCategories } from "../context/CategoryContext";

export default function CategoryView() {
  const { id } = useParams();
  const { getCategory, recipesIn } = useCategories();
  const category = getCategory(id);

  if (!category) {
    return (
      <>
        <BackButton to="/categories" />
        <EmptyState title="Category not found" />
      </>
    );
  }

  const recipes = recipesIn(category.id);

  return (
    <>
      <div className="flex items-baseline gap-6">
        <BackButton to="/categories" />
        <p className="text-sm text-ink">
          Category: <span className="font-semibold">{category.name}</span>
        </p>
      </div>

      <h1 className="text-3xl font-semibold text-ink">{category.name}</h1>
      <p className="mb-6 text-ink-soft">
        {recipes.length} {recipes.length === 1 ? "recipe" : "recipes"} in this category
      </p>

      {recipes.length === 0 ? (
        <EmptyState title="No recipes in this category yet" />
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((r) => (
            <li key={r.id}>
              <RecipeCard recipe={r} />
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
