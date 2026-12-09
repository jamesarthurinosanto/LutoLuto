import { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../lib/storage";
import { SAMPLE_INGREDIENTS } from "../data/sample";

const USER_INGREDIENTS_KEY = "lutoluto.v2.userIngredients";
const INGREDIENT_EDITS_KEY = "lutoluto.v2.ingredientEdits";

const IngredientContext = createContext(null);

// User-added ingredients are kept in this browser's localStorage.
export function IngredientProvider({ children }) {
  const [userIngredients, setUserIngredients] = useState(() => load(USER_INGREDIENTS_KEY, []));
  // Renames and deletions are stored as edits so built-in (sample) ingredients can be managed too.
  const [edits, setEdits] = useState(() => load(INGREDIENT_EDITS_KEY, { renamed: {}, deleted: [] }));
  const ingredients = [...SAMPLE_INGREDIENTS, ...userIngredients]
    .filter((i) => !edits.deleted.includes(i.id))
    .map((i) => (edits.renamed[i.id] ? { ...i, name: edits.renamed[i.id] } : i));

  useEffect(() => {
    save(USER_INGREDIENTS_KEY, userIngredients);
  }, [userIngredients]);

  useEffect(() => {
    save(INGREDIENT_EDITS_KEY, edits);
  }, [edits]);

  const addIngredient = (name) => {
    const trimmed = name.trim();
    if (!trimmed) throw new Error("Enter an ingredient name.");
    if (ingredients.some((i) => i.name.toLowerCase() === trimmed.toLowerCase())) {
      throw new Error("An ingredient with that name already exists.");
    }
    const ingredient = { id: `ingredient-${Date.now().toString(36)}`, name: trimmed };
    setUserIngredients((prev) => [...prev, ingredient]);
    return ingredient;
  };

  const renameIngredient = (id, name) => {
    const trimmed = name.trim();
    if (!trimmed) throw new Error("Enter an ingredient name.");
    if (ingredients.some((i) => i.id !== id && i.name.toLowerCase() === trimmed.toLowerCase())) {
      throw new Error("An ingredient with that name already exists.");
    }
    setEdits((prev) => ({ ...prev, renamed: { ...prev.renamed, [id]: trimmed } }));
  };

  const deleteIngredient = (id) => {
    setEdits((prev) => ({ ...prev, deleted: [...prev.deleted, id] }));
  };

  return (
    <IngredientContext.Provider value={{ ingredients, addIngredient, renameIngredient, deleteIngredient }}>
      {children}
    </IngredientContext.Provider>
  );
}

export function useIngredients() {
  return useContext(IngredientContext);
}
