import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { clearAuth, loadAuth } from "../lib/storage";

function navClass({ isActive }: { isActive: boolean }) {
  return [
    "block rounded px-3 py-2 text-sm",
    isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100",
  ].join(" ");
}

export function Layout() {
  const { t, i18n } = useTranslation();
  const nav = useNavigate();
  const auth = loadAuth();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 p-4">
          <Link to="/" className="text-lg font-semibold">
            {t("appTitle")}
          </Link>
          <div className="flex items-center gap-2">
            <span className="text-sm text-slate-500">{t("language")}</span>
            <select
              className="rounded border px-2 py-1 text-sm"
              value={i18n.language}
              onChange={(e) => i18n.changeLanguage(e.target.value)}
            >
              <option value="fr">Français</option>
              <option value="wo">Wolof</option>
              <option value="en">English</option>
            </select>
            {auth ? (
              <button
                className="ml-2 rounded border px-3 py-1 text-sm"
                onClick={() => {
                  clearAuth();
                  nav("/login");
                }}
              >
                Déconnexion
              </button>
            ) : (
              <Link className="ml-2 rounded bg-slate-900 px-3 py-1 text-sm text-white" to="/login">
                Connexion
              </Link>
            )}
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-4 p-4 md:grid-cols-[240px_1fr]">
        <aside className="rounded-lg border bg-white p-3">
          <nav className="space-y-1">
            <NavLink to="/dashboard" className={navClass}>
              Dashboard
            </NavLink>
            <NavLink to="/budget" className={navClass}>
              Budget
            </NavLink>
            <NavLink to="/procurement" className={navClass}>
              Achats & Paiements
            </NavLink>
            <NavLink to="/revenue" className={navClass}>
              Recettes
            </NavLink>
            <NavLink to="/exports" className={navClass}>
              Exports & Rapports
            </NavLink>
            <NavLink to="/audit" className={navClass}>
              Audit
            </NavLink>
            <NavLink to="/ai" className={navClass}>
              IA
            </NavLink>
            <NavLink to="/admin" className={navClass}>
              Admin (RBAC)
            </NavLink>
          </nav>
          <div className="mt-3 text-xs text-slate-500">
            API: <code>{import.meta.env.VITE_API_BASE_URL ?? "http://localhost:8000"}</code>
          </div>
        </aside>

        <main className="rounded-lg border bg-white p-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

