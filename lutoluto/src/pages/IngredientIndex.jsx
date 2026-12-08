import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button, ButtonLink } from "../components/ui";
import { useIngredients } from "../context/IngredientContext";

export default function IngredientIndex() {
  const navigate = useNavigate();
  const { ingredients } = useIngredients();
  const [selected, setSelected] = useState([]);

  const toggle = (id) => {
    setSelected((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(selected.map((id) => ["id", id]));
    navigate(`/ingredients/recipes?${params}`);
  };

  return (
    <>
      <div className="flex justify-end">
        <ButtonLink to="/ingredients/new">Add Ingredient</ButtonLink>
      </div>

      <form onSubmit={handleSubmit} className="mx-auto max-w-2xl py-6">
        <p className="mb-6 text-center text-neutral-900">Select one or more ingredient:</p>

        <ul className="mx-auto max-w-md columns-2 gap-10">
          {ingredients.map((i) => (
            <li key={i.id} className="break-inside-avoid pb-3">
              <label className="flex cursor-pointer items-center gap-2 text-sm uppercase text-neutral-900">
                <input
                  type="checkbox"
                  checked={selected.includes(i.id)}
                  onChange={() => toggle(i.id)}
                  className="h-4 w-4 shrink-0 accent-neutral-700"
                />
                {i.name}
              </label>
            </li>
          ))}
        </ul>

        <div className="mt-6 text-right">
          <Button type="submit" disabled={selected.length === 0}>
            Show Recipes
          </Button>
        </div>
      </form>
    </>
  );
}
