import RecipeCard from "../components/RecipeCard";
import { useCategories } from "../context/CategoryContext";

export default function MyRecipes() {
  const { recipes, getCategory } = useCategories();

  return (
    <>
      <h1 className="text-2xl font-bold text-neutral-900">My Recipes</h1>
      <p className="mb-6 text-neutral-600"> Recipes added:{recipes.length}</p>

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
