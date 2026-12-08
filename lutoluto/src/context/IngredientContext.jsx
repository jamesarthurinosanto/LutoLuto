import { createContext, useContext, useEffect, useState } from "react";
import { load, save } from "../lib/storage";
import { SAMPLE_INGREDIENTS } from "../data/sample";

const USER_INGREDIENTS_KEY = "lutoluto.v2.userIngredients";

const IngredientContext = createContext(null);

// User-added ingredients are kept in this browser's localStorage.
export function IngredientProvider({ children }) {
  const [userIngredients, setUserIngredients] = useState(() => load(USER_INGREDIENTS_KEY, []));
  const ingredients = [...SAMPLE_INGREDIENTS, ...userIngredients];

  useEffect(() => {
    save(USER_INGREDIENTS_KEY, userIngredients);
  }, [userIngredients]);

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

  return (
    <IngredientContext.Provider value={{ ingredients, addIngredient }}>
      {children}
    </IngredientContext.Provider>
  );
}

export function useIngredients() {
  return useContext(IngredientContext);
}
