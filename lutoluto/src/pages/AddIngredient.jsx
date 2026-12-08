import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Alert, BackButton, Button } from "../components/ui";
import { useIngredients } from "../context/IngredientContext";

export default function AddIngredient() {
  const navigate = useNavigate();
  const { addIngredient } = useIngredients();
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    try {
      addIngredient(name);
      navigate("/ingredients");
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <>
      <BackButton to="/ingredients" />

      <form onSubmit={handleSubmit} className="mx-auto max-w-md py-6">
        <label htmlFor="name" className="mb-1 block text-sm text-neutral-700">
          Ingredient Name:
        </label>
        <input
          id="name"
          name="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Malunggay"
          required
          className="mb-4 w-full rounded-sm border border-transparent bg-neutral-200 px-3 py-3 text-neutral-900 focus:border-neutral-400 focus:bg-white focus:outline-none"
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
