import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import FormField from "../components/FormField";
import AuthLayout from "../components/AuthLayout";
import { Alert, Button, Notice } from "../components/ui";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const { login } = useAuth();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Enter your email and password.");
      return;
    }

    try {
      login(form);
      navigate(location.state?.from || "/", { replace: true });
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <AuthLayout title="Log In">
      <Notice>{location.state?.signedUp && "Account created. You can log in now."}</Notice>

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
          label="Password:"
          id="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          autoComplete="current-password"
        />

        <Alert>{error}</Alert>

        <div className="mt-6 text-center">
          <Button type="submit" className="px-8">
            Log In
          </Button>
        </div>
      </form>

      <p className="mt-6 text-center text-xs text-neutral-500">
        No account?{" "}
        <Link to="/signup" className="font-medium text-neutral-800 underline">
          Sign Up
        </Link>
        <br />
        Demo: demo@lutoluto.com (any password)
      </p>
    </AuthLayout>
  );
}
