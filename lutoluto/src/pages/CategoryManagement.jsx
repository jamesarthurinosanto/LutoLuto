import { useState } from "react";
import { Link } from "react-router-dom";
import { Alert, Button, EmptyState } from "../components/ui";
import { useCategories } from "../context/CategoryContext";

export default function CategoryManagement() {
  const { categories, renameCategory, deleteCategory, recipesIn } = useCategories();
  const [editingId, setEditingId] = useState(null);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");

  const startEdit = (category) => {
    setEditingId(category.id);
    setDraft(category.name);
    setError("");
  };

  const cancelEdit = () => {
    setEditingId(null);
    setError("");
  };

  const saveEdit = (e) => {
    e.preventDefault();
    try {
      renameCategory(editingId, draft);
      cancelEdit();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleDelete = (category) => {
    const count = recipesIn(category.id).length;
    const warning = count
      ? ` Its ${count} ${count === 1 ? "recipe" : "recipes"} will no longer be listed under a category.`
      : "";
    if (window.confirm(`Delete “${category.name}”?${warning}`)) {
      deleteCategory(category.id);
      if (editingId === category.id) cancelEdit();
    }
  };

  if (categories.length === 0) {
    return (
      <EmptyState title="No categories to manage">
        <Link to="/categories/new" className="underline">
          Add a category
        </Link>
      </EmptyState>
    );
  }

  return (
    <div className="mx-auto max-w-lg py-6">
      <Alert>{error}</Alert>
      <ul className="space-y-3">
        {categories.map((c) => (
          <li key={c.id} className="flex items-center gap-3 rounded-xl border border-line bg-white px-4 py-3 shadow-sm">
            {editingId === c.id ? (
              <form onSubmit={saveEdit} className="flex flex-1 items-center gap-2">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  aria-label={`New name for ${c.name}`}
                  autoFocus
                  className="flex-1 rounded-lg border border-line bg-white px-3 py-1.5 text-sm text-ink focus:border-tomato focus:ring-2 focus:ring-tomato/25 focus:outline-none"
                />
                <Button type="submit">Save</Button>
                <Button onClick={cancelEdit}>Cancel</Button>
              </form>
            ) : (
              <>
                <Link
                  to={`/categories/${c.id}`}
                  className="flex-1 font-display text-base font-semibold text-ink hover:text-tomato hover:underline"
                >
                  {c.name}
                </Link>
                <Button onClick={() => startEdit(c)}>Edit</Button>
                <Button variant="danger" onClick={() => handleDelete(c)}>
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
