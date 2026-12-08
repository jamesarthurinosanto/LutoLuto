import { useSearchParams } from "react-router-dom";
import RecipeCard from "../components/RecipeCard";
import { BackButton, EmptyState } from "../components/ui";
import { useCategories } from "../context/CategoryContext";
import { useIngredients } from "../context/IngredientContext";

export default function IngredientRecipeView() {
  const [params] = useSearchParams();
  const { recipes: allRecipes } = useCategories();
  const { ingredients } = useIngredients();

  const selected = params
    .getAll("id")
    .map((id) => ingredients.find((i) => i.id === id))
    .filter(Boolean);

  if (selected.length === 0) {
    return (
      <>
        <BackButton to="/ingredients" />
        <EmptyState title="No ingredients selected" />
      </>
    );
  }

  // A recipe is shown only if it has ALL of the selected ingredients.
  const recipes = allRecipes.filter((recipe) => {
    const names = (recipe.ingredients ?? []).map((name) => name.toLowerCase());
    return selected.every((i) => names.includes(i.name.toLowerCase()));
  });

  return (
    <>
      <div className="flex items-baseline gap-6">
        <BackButton to="/ingredients" />
        <div className="flex flex-wrap items-center gap-2 text-sm text-ink">
          Ingredients:
          {selected.map((i) => (
            <span key={i.id} className="rounded-full bg-leaf-tint px-3 py-0.5 text-sm font-semibold text-leaf-deep">
              {i.name}
            </span>
          ))}
        </div>
      </div>

      <h1 className="text-3xl font-semibold text-ink">Recipes</h1>
      <p className="mb-6 text-ink-soft">
        {recipes.length} {recipes.length === 1 ? "recipe" : "recipes"} with the selected ingredients
      </p>

      {recipes.length === 0 ? (
        <EmptyState title="No recipes with these ingredients yet" />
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
