import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { Alert, BackButton, Button, EmptyState } from "../components/ui";
import { useCategories } from "../context/CategoryContext";

const initialForm = {
  title: "",
  categoryId: "",
  emoji: "🍽️",
  description: "",
  ingredients: "",
  steps: "",
};

function splitLines(value) {
  return value
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);
}

function recipeToForm(recipe) {
  if (!recipe) return initialForm;
  return {
    title: recipe.title,
    categoryId: recipe.categoryId,
    emoji: recipe.emoji,
    description: recipe.description,
    ingredients: recipe.ingredients?.join("\n") ?? "",
    steps: recipe.steps?.join("\n") ?? "",
  };
}

export default function AddRecipe() {
  const navigate = useNavigate();
  const { id } = useParams();
  const { categories, recipes, addRecipe, updateRecipe } = useCategories();
  const existingRecipe = id ? recipes.find((recipe) => recipe.id === id) : null;
  const isEditing = Boolean(id);
  const canEdit = existingRecipe?.isUserCreated;
  const [form, setForm] = useState(() => recipeToForm(canEdit ? existingRecipe : null));
  const [error, setError] = useState("");

  useEffect(() => {
    if (canEdit) setForm(recipeToForm(existingRecipe));
  }, [canEdit, existingRecipe]);

  const handleChange = (event) => {
    setForm((current) => ({ ...current, [event.target.name]: event.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    try {
      const recipeData = {
        ...form,
        ingredients: splitLines(form.ingredients),
        steps: splitLines(form.steps),
      };
      const recipe = isEditing ? updateRecipe(id, recipeData) : addRecipe(recipeData);
      navigate(`/recipes/${recipe.id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  if (isEditing && !canEdit) {
    return (
      <>
        <BackButton to="/my-recipes" />
        <EmptyState title="Recipe not found" />
      </>
    );
  }

  if (categories.length === 0) {
    return (
      <>
        <BackButton to="/my-recipes" />
        <EmptyState title="Add a category before creating a recipe">
          You can create one from the <Link to="/categories/new" className="underline">categories page</Link>.
        </EmptyState>
      </>
    );
  }

  return (
    <>
      <BackButton to="/my-recipes" />
      <h1 className="mb-6 text-3xl font-semibold text-ink">
        {isEditing ? "Edit Recipe" : "Add a Recipe"}
      </h1>

      <form onSubmit={handleSubmit} className="mx-auto max-w-xl space-y-5">
        <div>
          <label htmlFor="title" className="mb-1 block text-sm text-ink">Recipe name:</label>
          <input
            id="title"
            name="title"
            value={form.title}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-line bg-white px-3 py-2 text-ink placeholder:text-ink-soft/60 focus:border-tomato focus:ring-2 focus:ring-tomato/25 focus:outline-none"
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-[1fr_auto]">
          <div>
            <label htmlFor="categoryId" className="mb-1 block text-sm text-ink">Category:</label>
            <select
              id="categoryId"
              name="categoryId"
              value={form.categoryId}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-line bg-white px-3 py-2 text-ink placeholder:text-ink-soft/60 focus:border-tomato focus:ring-2 focus:ring-tomato/25 focus:outline-none"
            >
              <option value="" disabled>Select a category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>{category.name}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="emoji" className="mb-1 block text-sm text-ink">Card emoji:</label>
            <input
              id="emoji"
              name="emoji"
              value={form.emoji}
              onChange={handleChange}
              maxLength={8}
              className="w-24 rounded-lg border border-line bg-white px-3 py-2 text-ink placeholder:text-ink-soft/60 focus:border-tomato focus:ring-2 focus:ring-tomato/25 focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label htmlFor="description" className="mb-1 block text-sm text-ink">Description:</label>
          <textarea
            id="description"
            name="description"
            value={form.description}
            onChange={handleChange}
            required
            rows={3}
            className="w-full rounded-lg border border-line bg-white px-3 py-2 text-ink placeholder:text-ink-soft/60 focus:border-tomato focus:ring-2 focus:ring-tomato/25 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="ingredients" className="mb-1 block text-sm text-ink">Ingredients:</label>
          <textarea
            id="ingredients"
            name="ingredients"
            value={form.ingredients}
            onChange={handleChange}
            placeholder={"One ingredient per line"}
            required
            rows={5}
            className="w-full rounded-lg border border-line bg-white px-3 py-2 text-ink placeholder:text-ink-soft/60 focus:border-tomato focus:ring-2 focus:ring-tomato/25 focus:outline-none"
          />
        </div>

        <div>
          <label htmlFor="steps" className="mb-1 block text-sm text-ink">Directions:</label>
          <textarea
            id="steps"
            name="steps"
            value={form.steps}
            onChange={handleChange}
            placeholder={"One step per line"}
            required
            rows={6}
            className="w-full rounded-lg border border-line bg-white px-3 py-2 text-ink placeholder:text-ink-soft/60 focus:border-tomato focus:ring-2 focus:ring-tomato/25 focus:outline-none"
          />
        </div>

        <Alert>{error}</Alert>
        <div className="text-right">
          <Button type="submit" className="px-8">
            {isEditing ? "Save Changes" : "Save Recipe"}
          </Button>
        </div>
      </form>
    </>
  );
}
