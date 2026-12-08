import { useState } from "react";
import RecipeCard from "../components/RecipeCard";
import { Button, ButtonLink, EmptyState, Alert } from "../components/ui";
import { useCategories } from "../context/CategoryContext";

export default function MyRecipes() {
  const { recipes: allRecipes, getCategory, deleteRecipe } = useCategories();
  const recipes = allRecipes.filter((recipe) => recipe.isUserCreated);
  const [error, setError] = useState("");

  const handleDelete = (recipe) => {
    if (!window.confirm(`Delete "${recipe.title}"? This cannot be undone.`)) return;

    try {
      deleteRecipe(recipe.id);
      setError("");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-neutral-900">My Recipes</h1>
          <p className="text-neutral-600">Recipes added: {recipes.length}</p>
        </div>
        <ButtonLink to="/recipes/new">Add Recipe</ButtonLink>
      </div>

      <Alert>{error}</Alert>

      {recipes.length === 0 ? (
        <EmptyState title="You haven't added any recipes yet">
          Use “Add Recipe” to save your first recipe.
        </EmptyState>
      ) : (
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {recipes.map((recipe) => (
            <li key={recipe.id}>
              <RecipeCard recipe={recipe} categoryName={getCategory(recipe.categoryId)?.name} />
              <div className="mt-3 flex justify-end gap-2">
                <ButtonLink to={`/recipes/${recipe.id}/edit`}>Edit</ButtonLink>
                <Button variant="danger" onClick={() => handleDelete(recipe)}>Delete</Button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
