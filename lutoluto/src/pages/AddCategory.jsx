import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, BackButton, Button } from "../components/ui";
import { useCategories } from "../context/CategoryContext";

export default function AddCategory() {
  const navigate = useNavigate();
  const { addCategory } = useCategories();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    try {
      const category = addCategory(name);
      navigate(`/categories/${category.id}`);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <BackButton to="/categories" />

      <form onSubmit={handleSubmit} className="mx-auto max-w-md py-6">
        <label htmlFor="name" className="mb-1 block text-sm text-ink">
          Category Name:
        </label>
        <input
          id="name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Merienda"
          required
          className="mb-4 w-full rounded-lg border border-line bg-white px-3 py-3 text-ink placeholder:text-ink-soft/60 focus:border-tomato focus:ring-2 focus:ring-tomato/25 focus:outline-none"
        />

        <Alert>{error}</Alert>

        <div className="mt-8 text-right">
          <Button type="submit" className="px-8">
            Confirm
          </Button>
        </div>
      </form>
    </>
  );
}
