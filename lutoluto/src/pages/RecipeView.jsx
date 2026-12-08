import { useParams } from "react-router-dom";
import { BackButton, EmptyState } from "../components/ui";
import { useCategories } from "../context/CategoryContext";
import { SAMPLE_RECIPE_DETAILS } from "../data/sample";

export default function RecipeView() {
  const { id } = useParams();
  const { recipes, getCategory } = useCategories();
  const recipe = recipes.find((item) => item.id === id);
  const details = SAMPLE_RECIPE_DETAILS.find((item) => item.id === id);

  if (!recipe) {
    return (
      <>
        <BackButton to="/" />
        <EmptyState title="Recipe not found" />
      </>
    );
  }

  const category = getCategory(recipe.categoryId);
  const steps = recipe.steps?.length ? recipe.steps : details?.steps ?? [];

  return (
    <>
      <BackButton to={recipe.isUserCreated ? "/my-recipes" : category ? `/categories/${category.id}` : "/"} />
      <article className="mx-auto max-w-2xl">
        <div
          className="flex aspect-video items-center justify-center bg-neutral-100 text-8xl"
          role="img"
          aria-label={recipe.title}
        >
          {recipe.emoji}
        </div>
        <h1 className="mt-6 text-3xl font-bold text-neutral-900">{recipe.title}</h1>
        {category && (
          <p className="mt-2 text-sm uppercase tracking-wide text-neutral-500">{category.name}</p>
        )}
        <p className="mt-4 text-neutral-700">{recipe.description}</p>
        {recipe.ingredients?.length > 0 && (
          <section className="mt-8">
            <h2 className="text-xl font-semibold text-neutral-900">Ingredients</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-neutral-700">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={`${id}-ingredient-${index}`}>{ingredient}</li>
              ))}
            </ul>
          </section>
        )}
        <section className="mt-8">
          <h2 className="text-xl font-semibold text-neutral-900">Directions</h2>
          {steps.length > 0 ? (
            <ol className="mt-3 list-decimal space-y-2 pl-6 text-neutral-700">
              {steps.map((step, index) => (
                <li key={`${id}-step-${index}`}>{step}</li>
              ))}
            </ol>
          ) : (
            <p className="mt-3 text-neutral-600">Cooking directions haven’t been added yet.</p>
          )}
        </section>
      </article>
    </>
  );
}
