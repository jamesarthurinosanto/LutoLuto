import { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../lib/storage";
import { SAMPLE_CATEGORIES, SAMPLE_RECIPES } from "../data/sample";

const CATEGORIES_KEY = "lutoluto.v2.categories";

const CategoryContext = createContext(null);

function makeId(name) {
  const slug = name.trim().toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  return `${slug || "category"}-${Date.now().toString(36)}`;
}

// Categories are kept in this browser's localStorage; recipes are fixed sample data.
// TODO: Replace with requests to the backend (VITE_API_URL) once it exists.
export function CategoryProvider({ children }) {
  const [categories, setCategories] = useState(() => load(CATEGORIES_KEY, SAMPLE_CATEGORIES));
  const recipes = SAMPLE_RECIPES;

  useEffect(() => {
    save(CATEGORIES_KEY, categories);
  }, [categories]);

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

  const getCategory = (id) => categories.find((c) => c.id === id);
  const recipesIn = (categoryId) => recipes.filter((r) => r.categoryId === categoryId);

  return (
    <CategoryContext.Provider
      value={{ categories, recipes, addCategory, renameCategory, deleteCategory, getCategory, recipesIn }}
    >
      {children}
    </CategoryContext.Provider>
  );
}

export function useCategories() {
  return useContext(CategoryContext);
}
