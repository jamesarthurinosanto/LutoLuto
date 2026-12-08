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
          className="flex aspect-video items-center justify-center rounded-2xl bg-gradient-to-br from-tomato-tint to-sand text-8xl"
          role="img"
          aria-label={recipe.title}
        >
          {recipe.emoji}
        </div>
        <h1 className="mt-6 text-4xl font-semibold text-ink">{recipe.title}</h1>
        {category && (
          <p className="mt-3 inline-block rounded-full bg-leaf-tint px-3 py-0.5 text-sm font-semibold text-leaf-deep">{category.name}</p>
        )}
        <p className="mt-4 text-lg leading-relaxed text-ink-soft">{recipe.description}</p>
        {recipe.ingredients?.length > 0 && (
          <section className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold text-ink">Ingredients</h2>
            <ul className="mt-3 list-disc space-y-2 pl-6 text-ink marker:text-tomato">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={`${id}-ingredient-${index}`}>{ingredient}</li>
              ))}
            </ul>
          </section>
        )}
        <section className="mt-8 rounded-2xl border border-line bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold text-ink">Directions</h2>
          {steps.length > 0 ? (
            <ol className="mt-3 list-decimal space-y-3 pl-6 leading-relaxed text-ink marker:font-bold marker:text-tomato">
              {steps.map((step, index) => (
                <li key={`${id}-step-${index}`}>{step}</li>
              ))}
            </ol>
          ) : (
            <p className="mt-3 text-ink-soft">Cooking directions haven’t been added yet.</p>
          )}
        </section>
      </article>
    </>
  );
}
