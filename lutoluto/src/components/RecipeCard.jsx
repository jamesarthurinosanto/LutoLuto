export default function RecipeCard({ recipe, categoryName }) {
  return (
    <article className="h-full border border-neutral-200 bg-white p-4">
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
  );
}
