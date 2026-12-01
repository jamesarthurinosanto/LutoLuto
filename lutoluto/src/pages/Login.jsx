import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FormField from "../components/FormField";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    // TODO: Replace with a real request to the backend (VITE_API_URL) once it exists.
    if (!form.email || !form.password) {
      setError("Enter your email and password.");
      return;
    }

    navigate("/");
  };

  return (
    <main className="p-6 max-w-sm">
      <h1 className="text-2xl font-bold mb-4">Log in</h1>

      <form onSubmit={handleSubmit}>
        <FormField
          label="Email"
          id="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
        />
        <FormField
          label="Password"
          id="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          autoComplete="current-password"
        />

        {error && <p role="alert" className="mb-4">{error}</p>}

        <button type="submit" className="border px-3 py-1">
          Log in
        </button>
      </form>

      <p className="mt-4">
        Don’t have an account? <Link to="/signup" className="underline">Sign up</Link>
      </p>
    </main>
  );
}
