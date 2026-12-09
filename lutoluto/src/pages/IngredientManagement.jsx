import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, EmptyState } from "../components/ui";
import { useIngredients } from "../context/IngredientContext";

export default function IngredientManagement() {
  const { ingredients, renameIngredient, deleteIngredient } = useIngredients();
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  const startEdit = (ingredient) => {
    setEditingId(ingredient.id);
    setDraft(ingredient.name);
    setError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setError("");
  };

  const saveEdit = (e) => {
    e.preventDefault();
    try {
      renameIngredient(editingId, draft);
      cancelEdit();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = (ingredient) => {
    if (window.confirm(`Delete “${ingredient.name}”?`)) {
      deleteIngredient(ingredient.id);
      if (editingId === ingredient.id) cancelEdit();
    }
  };

  if (ingredients.length === 0) {
    return (
      <EmptyState title="No ingredients to manage">
        <Link to="/ingredients/new" className="underline">
          Add an ingredient
        </Link>
      </EmptyState>
    );
  }

  return (
    <div className="mx-auto max-w-lg py-6">
      <Alert>{error}</Alert>
      <ul className="space-y-3">
        {ingredients.map((i) => (
          <li key={i.id} className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 shadow-sm">
            {editingId === i.id ? (
              <form onSubmit={saveEdit} className="flex flex-1 items-center gap-2">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  aria-label={`New name for ${i.name}`}
                  autoFocus
                  className="flex-1 rounded-lg border border-line bg-white px-3 py-1.5 text-sm text-ink focus:border-tomato focus:ring-2 focus:ring-tomato/25 focus:outline-none"
                />
                <Button type="submit">Save</Button>
                <Button onClick={cancelEdit}>Cancel</Button>
              </form>
            ) : (
              <>
                <Link
                  to={`/ingredients/recipes?id=${i.id}`}
                  className="flex-1 font-display text-base font-semibold text-ink hover:text-tomato hover:underline"
                >
                  {i.name}
                </Link>
                <Button onClick={() => startEdit(i)}>Edit</Button>
                <Button variant="danger" onClick={() => handleDelete(i)}>
                  Delete
                </Button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
