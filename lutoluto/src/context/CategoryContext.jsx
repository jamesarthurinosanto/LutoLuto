import { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../lib/storage";
import { SAMPLE_CATEGORIES, SAMPLE_RECIPES } from "../data/sample";

const CATEGORIES_KEY = "lutoluto.v2.categories";
const USER_RECIPES_KEY = "lutoluto.v2.userRecipes";

const CategoryContext = createContext(null);

function makeId(name) {
  const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return `${slug || "category"}-${Date.now().toString(36)}`;
}

// Categories and user-created recipes are kept in this browser's localStorage.
// TODO: Replace with requests to the backend (VITE_API_URL) once it exists.
export function CategoryProvider({ children }) {
  const [categories, setCategories] = useState(() => load(CATEGORIES_KEY, SAMPLE_CATEGORIES));
  const [userRecipes, setUserRecipes] = useState(() => load(USER_RECIPES_KEY, []));
  const recipes = [...SAMPLE_RECIPES, ...userRecipes];

  useEffect(() => {
    save(CATEGORIES_KEY, categories);
  }, [categories]);

  useEffect(() => {
    save(USER_RECIPES_KEY, userRecipes);
  }, [userRecipes]);

  const checkName = (name, exceptId) => {
    const trimmed = name.trim();
    if (!trimmed) throw new Error("Enter a category name.");
    if (categories.some((c) => c.id !== exceptId && c.name.toLowerCase() === trimmed.toLowerCase())) {
      throw new Error("A category with that name already exists.");
    }
    return trimmed;
  };

  const addCategory = (name) => {
    const category = { id: makeId(name), name: checkName(name) };
    setCategories((prev) => [...prev, category]);
    return category;
  };

  const renameCategory = (id, name) => {
    const trimmed = checkName(name, id);
    setCategories((prev) => prev.map((c) => (c.id === id ? { ...c, name: trimmed } : c)));
  };

  const deleteCategory = (id) => {
    setCategories((prev) => prev.filter((c) => c.id !== id));
  };

  const addRecipe = ({ title, categoryId, emoji, description, ingredients, steps }) => {
    const recipeData = normalizeRecipeData(
      { title, categoryId, emoji, description, ingredients, steps },
      categories
    );
    const recipe = {
      id: `${makeId(recipeData.title)}-${Math.random().toString(36).slice(2, 8)}`,
      ...recipeData,
      isUserCreated: true,
    };
    setUserRecipes((prev) => [...prev, recipe]);
    return recipe;
  };

  const updateRecipe = (id, recipeData) => {
    const existing = userRecipes.find((recipe) => recipe.id === id);
    if (!existing) throw new Error("Recipe not found.");

    const updatedRecipe = {
      ...existing,
      ...normalizeRecipeData(recipeData, categories),
    };
    setUserRecipes((prev) => prev.map((recipe) => (recipe.id === id ? updatedRecipe : recipe)));
    return updatedRecipe;
  };

  const deleteRecipe = (id) => {
    if (!userRecipes.some((recipe) => recipe.id === id)) {
      throw new Error("Recipe not found.");
    }
    setUserRecipes((prev) => prev.filter((recipe) => recipe.id !== id));
  };

  const getCategory = (id) => categories.find((c) => c.id === id);
  const recipesIn = (categoryId) => recipes.filter((r) => r.categoryId === categoryId);

  return (
    <CategoryContext.Provider
      value={{
        categories,
        recipes,
        addCategory,
        renameCategory,
        deleteCategory,
        addRecipe,
        updateRecipe,
        deleteRecipe,
        getCategory,
        recipesIn,
      }}
    >
      {children}
    </CategoryContext.Provider>
  );
}

function normalizeRecipeData({ title, categoryId, emoji, description, ingredients, steps }, categories) {
  const trimmedTitle = typeof title === "string" ? title.trim() : "";
  const trimmedDescription = typeof description === "string" ? description.trim() : "";
  const normalizedIngredients = Array.isArray(ingredients)
    ? ingredients.filter((item) => typeof item === "string").map((item) => item.trim()).filter(Boolean)
    : [];
  const normalizedSteps = Array.isArray(steps)
    ? steps.filter((step) => typeof step === "string").map((step) => step.trim()).filter(Boolean)
    : [];

  if (!trimmedTitle) throw new Error("Enter a recipe name.");
  if (!categories.some((category) => category.id === categoryId)) {
    throw new Error("Select a valid category.");
  }
  if (!trimmedDescription) throw new Error("Enter a recipe description.");
  if (normalizedIngredients.length === 0) throw new Error("Enter at least one ingredient.");
  if (normalizedSteps.length === 0) throw new Error("Enter at least one direction.");

  return {
    categoryId,
    emoji: (typeof emoji === "string" ? emoji.trim() : "") || "🍽️",
    title: trimmedTitle,
    description: trimmedDescription,
    ingredients: normalizedIngredients,
    steps: normalizedSteps,
  };
}

export function useCategories() {
  return useContext(CategoryContext);
}
