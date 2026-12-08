import RecipeCard from "../components/RecipeCard";
import { useCategories } from "../context/CategoryContext";

// Recipe List (home page)
export default function Home() {
  const { recipes, getCategory } = useCategories();

  return (
    <>
      <h1 className="text-3xl font-semibold text-ink">Recipes</h1>
      <p className="mb-6 text-ink-soft">{recipes.length} Filipino recipes to cook today</p>

      <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {recipes.map((r) => (
          <li key={r.id}>
            <RecipeCard recipe={r} categoryName={getCategory(r.categoryId)?.name} />
          </li>
        ))}
      </ul>
    </>
  );
}
