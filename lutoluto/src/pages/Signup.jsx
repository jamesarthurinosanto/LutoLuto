import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import FormField from "../components/FormField";
import AuthLayout from "../components/AuthLayout";
import { Alert, Button } from "../components/ui";
import { useAuth } from "../context/AuthContext";

export default function Signup() {
  const navigate = useNavigate();
  const { signup } = useAuth();
  const [form, setForm] = useState({ email: "", username: "", password: "" });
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

    try {
      signup(form);
      navigate("/login", { state: { signedUp: true } });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthLayout title="Sign Up">
      <form onSubmit={handleSubmit}>
        <FormField
          label="Email:"
          id="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          autoComplete="email"
        />
        <FormField
          label="Username:"
          id="username"
          value={form.username}
          onChange={handleChange}
          autoComplete="username"
        />
        <FormField
          label="Password:"
          id="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          autoComplete="new-password"
        />

        <Alert>{error}</Alert>

        <div className="mt-6 text-center">
          <Button type="submit" className="px-8">
            Sign Up
          </Button>
        </div>
      </form>

      <p className="mt-6 text-center text-xs text-neutral-500">
        Have an account?{" "}
        <Link to="/login" className="font-medium text-neutral-800 underline">
          Log In
        </Link>
      </p>
    </AuthLayout>
  );
}
