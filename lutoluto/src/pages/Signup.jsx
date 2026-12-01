import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FormField from "../components/FormField";

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (form.password.length < 8) {
      setError("Password must be at least 8 characters.");
      return;
    }
    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    // TODO: Replace with a real request to the backend (VITE_API_URL) once it exists.
    navigate("/login");
  };

  return (
    <main className="p-6 max-w-sm">
      <h1 className="text-2xl font-bold mb-4">Sign up</h1>

      <form onSubmit={handleSubmit}>
        <FormField
          label="Full name"
          id="name"
          value={form.name}
          onChange={handleChange}
          autoComplete="name"
        />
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
          autoComplete="new-password"
        />
        <FormField
          label="Confirm password"
          id="confirmPassword"
          type="password"
          value={form.confirmPassword}
          onChange={handleChange}
          autoComplete="new-password"
        />

        {error && <p role="alert" className="mb-4">{error}</p>}

        <button type="submit" className="border px-3 py-1">
          Create account
        </button>
      </form>

      <p className="mt-4">
        Already have an account? <Link to="/login" className="underline">Log in</Link>
      </p>
    </main>
  );
}
