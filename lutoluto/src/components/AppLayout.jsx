import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const tabs = [
  { to: "/", label: "Home", match: (p) => p === "/" },
  { to: "/my-recipes", label: "My Recipes", match: (p) => p === "/my-recipes" },
  {
    to: "/categories",
    label: "Categories",
    match: (p) => p.startsWith("/categories") && !["/categories/new", "/categories/manage"].includes(p),
  },
  { to: "/categories/new", label: "Add Category", match: (p) => p === "/categories/new" },
  { to: "/categories/manage", label: "Manage Categories", match: (p) => p === "/categories/manage" },
];

export default function AppLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const appName = import.meta.env.VITE_APP_NAME;

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Header bar */}
      <header className="bg-neutral-200">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link to="/" className="text-2xl font-bold text-neutral-800">
            {appName}
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-neutral-600">@{user?.username}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded bg-white px-3 py-1.5 font-medium text-neutral-700 hover:bg-neutral-100"
            >
              Log Out
            </button>
          </div>
        </div>
      </header>

      {/* Tab row */}
      <nav className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-6 pt-4 sm:grid-cols-5" aria-label="Main">
        {tabs.map((tab) => {
          const active = tab.match(pathname);
          return (
            <Link
              key={tab.to}
              to={tab.to}
              aria-current={active ? "page" : undefined}
              className={
                "rounded py-2 text-center text-sm font-medium " +
                (active
                  ? "bg-neutral-100 text-neutral-900 ring-1 ring-neutral-300"
                  : "bg-neutral-200 text-neutral-700 hover:bg-neutral-300")
              }
            >
              {tab.label}
            </Link>
          );
        })}
      </nav>

      <main className="mx-auto max-w-5xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
}
