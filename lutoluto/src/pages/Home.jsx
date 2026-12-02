import RecipeCard from "../components/RecipeCard";
import { useCategories } from "../context/CategoryContext";

// Recipe List (home page)
export default function Home() {
  const { recipes, getCategory } = useCategories();

  return (
    <>
      <h1 className="text-2xl font-bold text-neutral-900">Recipes</h1>
      <p className="mb-6 text-neutral-600">{recipes.length} Filipino recipes to cook today</p>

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
