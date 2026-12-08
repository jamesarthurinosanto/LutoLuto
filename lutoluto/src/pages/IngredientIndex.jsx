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

      <form onSubmit={handleSubmit} className="mx-auto mt-2 max-w-2xl rounded-2xl border border-line bg-white p-8 shadow-sm">
        <p className="mb-6 text-center text-ink">Select one or more ingredient:</p>

        <ul className="mx-auto max-w-md columns-2 gap-10">
          {ingredients.map((i) => (
            <li key={i.id} className="break-inside-avoid pb-3">
              <label className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1 text-sm font-medium text-ink hover:bg-sand">
                <input
                  type="checkbox"
                  checked={selected.includes(i.id)}
                  onChange={() => toggle(i.id)}
                  className="h-4 w-4 shrink-0 accent-leaf"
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
