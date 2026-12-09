import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const tabs = [
  { to: "/", label: "Home", match: (p) => p === "/" },
  { to: "/my-recipes", label: "My Recipes", match: (p) => p === "/my-recipes" },
  {
    to: "/categories",
    label: "Categories",
    match: (p) => p.startsWith("/categories") && p !== "/categories/manage",
  },
  {
    to: "/ingredients",
    label: "Ingredient Index",
    match: (p) => p.startsWith("/ingredients") && p !== "/ingredients/manage",
  },
  { to: "/categories/manage", label: "Manage Categories", match: (p) => p === "/categories/manage" },
  { to: "/ingredients/manage", label: "Ingredient Mgmt", match: (p) => p === "/ingredients/manage" },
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
    <div className="min-h-screen bg-cream">
      {/* Header bar */}
      <header className="border-b-4 border-calamansi bg-tomato text-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-5">
          <Link to="/" className="font-display text-3xl font-bold tracking-tight text-white">
            {appName}
          </Link>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-white/85">@{user?.username}</span>
            <button
              type="button"
              onClick={handleLogout}
              className="rounded-full bg-white px-4 py-1.5 font-semibold text-tomato-deep transition hover:bg-calamansi hover:text-ink"
            >
              Log Out
            </button>
          </div>
        </div>
      </header>

      {/* Tab row */}
      <nav className="mx-auto grid max-w-5xl grid-cols-2 gap-3 px-6 pt-6 sm:grid-cols-3 lg:grid-cols-6" aria-label="Main">
        {tabs.map((tab) => {
          const active = tab.match(pathname);
          return (
            <Link
              key={tab.to}
              to={tab.to}
              aria-current={active ? "page" : undefined}
              className={
                "rounded-full py-2 text-center text-sm font-semibold transition " +
                (active
                  ? "bg-leaf text-white shadow-sm"
                  : "border border-line bg-white text-ink hover:border-leaf hover:text-leaf-deep")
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
