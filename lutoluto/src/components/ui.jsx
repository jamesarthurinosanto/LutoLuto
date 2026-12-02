import { Link, useNavigate } from "react-router-dom";

const variants = {
  primary: "bg-neutral-300 text-neutral-900 hover:bg-neutral-400",
  danger: "bg-neutral-300 text-red-700 hover:bg-red-100",
};

function buttonClass(variant = "primary", className = "") {
  return (
    "inline-flex items-center justify-center rounded-sm px-4 py-1.5 text-sm font-medium transition " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 disabled:opacity-50 " +
    `${variants[variant]} ${className}`
  );
}

export function Button({ variant, className, ...props }) {
  return <button type="button" className={buttonClass(variant, className)} {...props} />;
}

export function ButtonLink({ variant, className, ...props }) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

export function BackButton({ to }) {
  const navigate = useNavigate();
  return (
    <Button onClick={() => (to ? navigate(to) : navigate(-1))} className="mb-6">
      Back
    </Button>
  );
}

export function Alert({ children }) {
  if (!children) return null;
  return (
    <p role="alert" className="mb-4 rounded-sm border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
      {children}
    </p>
  );
}

export function Notice({ children }) {
  if (!children) return null;
  return (
    <p className="mb-4 rounded-sm border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
      {children}
    </p>
  );
}

export function EmptyState({ title, children }) {
  return (
    <div className="border border-dashed border-neutral-300 p-10 text-center">
      <p className="font-semibold text-neutral-800">{title}</p>
      {children && <div className="mt-2 text-sm text-neutral-600">{children}</div>}
    </div>
  );
}
