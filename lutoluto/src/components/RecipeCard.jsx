import { Link } from "react-router-dom";

export default function RecipeCard({ recipe, categoryName }) {
  return (
    <Link
      to={`/recipes/${recipe.id}`}
      aria-label={`View recipe: ${recipe.title}`}
      className="group block h-full rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-tomato"
    >
      <article className="h-full overflow-hidden rounded-2xl border border-line bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-tomato/50 hover:shadow-md hover:shadow-tomato/10">
        <div
          className="flex aspect-[4/3] items-center justify-center bg-gradient-to-br from-tomato-tint to-sand text-6xl"
          role="img"
          aria-label={recipe.title}
        >
          {recipe.emoji}
        </div>
        <div className="p-4">
          {categoryName && (
            <p className="mb-2 inline-block rounded-full bg-leaf-tint px-2.5 py-0.5 text-xs font-semibold text-leaf-deep">
              {categoryName}
            </p>
          )}
          <h3 className="font-display text-lg font-semibold leading-snug text-ink group-hover:text-tomato">{recipe.title}</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink-soft">{recipe.description}</p>
        </div>
      </article>
    </Link>
  );
}
