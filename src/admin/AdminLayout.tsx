import { Link, NavLink, Outlet, useNavigate } from "react-router-dom";
import { Icon, type IconName } from "../components/Icon";
import { useAdminAuth } from "./AdminAuthContext";

const links: { to: string; label: string; icon: IconName; end?: boolean }[] = [
  { to: "/admin", label: "Tableau de bord", icon: "LayoutDashboard", end: true },
  { to: "/admin/actualites", label: "Actualités", icon: "Newspaper" },
  { to: "/admin/postes", label: "Postes ouverts", icon: "BriefcaseBusiness" },
  { to: "/admin/candidatures", label: "Candidatures", icon: "FileText" },
  { to: "/admin/messages", label: "Messages", icon: "MessageSquare" },
];

export function AdminLayout() {
  const { email, logout } = useAdminAuth();
  const navigate = useNavigate();

  return (
    <div className="flex min-h-screen bg-slate-50">
      <aside className="fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-navy-950">
        <div className="flex h-20 items-center gap-3 px-6">
          <span className="clip-cut flex h-11 w-11 items-center justify-center bg-white/5">
            <Icon name="Flame" size={20} className="text-flame-500" strokeWidth={2.25} />
          </span>
          <span className="leading-none">
            <span className="block font-display text-lg font-bold tracking-tight text-white">PGS</span>
            <span className="mt-0.5 block text-[10px] font-semibold uppercase tracking-[0.18em] text-slate-400">
              Espace admin
            </span>
          </span>
        </div>

        <nav className="mt-4 flex-1 space-y-1 px-4">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              end={link.end}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-md px-4 py-2.5 text-sm font-semibold transition-colors ${
                  isActive ? "bg-white/10 text-white" : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon name={link.icon} size={17} className={isActive ? "text-flame-400" : ""} />
                  {link.label}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-white/10 p-4">
          <p className="truncate px-2 text-xs text-slate-500">{email}</p>
          <button
            onClick={() => {
              logout();
              navigate("/admin/login", { replace: true });
            }}
            className="mt-2 flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm font-semibold text-slate-300 transition-colors hover:bg-white/5 hover:text-white"
          >
            <Icon name="LogOut" size={16} />
            Déconnexion
          </button>
        </div>
      </aside>

      <div className="flex-1 pl-64">
        <header className="flex h-20 items-center justify-between border-b border-slate-200 bg-white px-8">
          <span className="font-display text-sm font-bold uppercase tracking-widest text-navy-950">
            Gestion du site
          </span>
          <Link
            to="/"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-2 text-sm font-semibold text-navy-500 transition-colors hover:text-flame-600"
          >
            Voir le site
            <Icon name="ExternalLink" size={14} />
          </Link>
        </header>
        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
