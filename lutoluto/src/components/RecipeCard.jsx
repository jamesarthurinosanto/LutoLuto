import { Link } from "react-router-dom";

export default function RecipeCard({ recipe, categoryName }) {
  return (
    <Link
      to={`/recipes/${recipe.id}`}
      aria-label={`View recipe: ${recipe.title}`}
      className="block h-full rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-neutral-500"
    >
      <article className="h-full border border-neutral-200 bg-white p-4 transition hover:border-neutral-400">
        <div
          className="flex aspect-square items-center justify-center bg-neutral-100 text-6xl"
          role="img"
          aria-label={recipe.title}
        >
          {recipe.emoji}
        </div>
        <h3 className="mt-3 font-semibold text-neutral-900">{recipe.title}</h3>
        {categoryName && <p className="text-xs uppercase tracking-wide text-neutral-500">{categoryName}</p>}
        <p className="mt-1 text-sm text-neutral-600">{recipe.description}</p>
      </article>
    </Link>
  );
}
