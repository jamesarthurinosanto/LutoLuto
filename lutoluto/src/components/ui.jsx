import { Link, useNavigate } from "react-router-dom";

const variants = {
  primary: "bg-tomato text-white shadow-sm hover:bg-tomato-deep",
  danger: "border border-tomato/40 bg-white text-tomato-deep hover:bg-tomato-tint",
};

function buttonClass(variant = "primary", className = "") {
  return (
    "inline-flex items-center justify-center rounded-full px-5 py-2 text-sm font-semibold transition " +
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-tomato focus-visible:ring-offset-2 focus-visible:ring-offset-cream disabled:cursor-not-allowed disabled:opacity-50 " +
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
    <Button
      onClick={() => (to ? navigate(to) : navigate(-1))}
      className="mb-6 !border !border-line !bg-white !text-ink hover:!bg-sand"
    >
      Back
    </Button>
  );
}

export function Alert({ children }) {
  if (!children) return null;
  return (
    <p role="alert" className="mb-4 rounded-lg border border-tomato/30 bg-tomato-tint px-3 py-2 text-sm text-tomato-deep">
      {children}
    </p>
  );
}

export function Notice({ children }) {
  if (!children) return null;
  return (
    <p className="mb-4 rounded-lg border border-leaf/30 bg-leaf-tint px-3 py-2 text-sm text-leaf-deep">
      {children}
    </p>
  );
}

export function EmptyState({ title, children }) {
  return (
    <div className="rounded-2xl border-2 border-dashed border-line bg-white/60 p-10 text-center">
      <p className="font-display text-lg font-semibold text-ink">{title}</p>
      {children && <div className="mt-2 text-sm text-ink-soft [&_a]:font-semibold [&_a]:text-tomato [&_a]:underline">{children}</div>}
    </div>
  );
}
