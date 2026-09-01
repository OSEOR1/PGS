import { type FormEvent, useState } from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { Icon } from "../../components/Icon";
import { ApiError } from "../../lib/api";
import { useAdminAuth } from "../AdminAuthContext";

export function AdminLogin() {
  const { token, login } = useAdminAuth();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  if (token) return <Navigate to="/admin" replace />;

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const form = new FormData(e.currentTarget);
    try {
      await login(String(form.get("email")), String(form.get("password")));
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Connexion impossible.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-navy-950 px-5">
      <div className="w-full max-w-md rounded-xl border border-white/10 bg-navy-900 p-8 shadow-2xl sm:p-10">
        <div className="flex items-center gap-3">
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

        <h1 className="mt-8 font-display text-2xl font-bold text-white">Connexion</h1>
        <p className="mt-2 text-sm text-slate-400">Accédez au tableau de bord pour gérer le site.</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-300">Email</span>
            <input
              name="email"
              type="email"
              required
              placeholder="admin@pgs-togo.com"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-flame-500 focus:ring-2 focus:ring-flame-500/20"
            />
          </label>
          <label className="block">
            <span className="mb-1.5 block text-sm font-medium text-slate-300">Mot de passe</span>
            <input
              name="password"
              type="password"
              required
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm text-white outline-none transition-colors placeholder:text-slate-500 focus:border-flame-500 focus:ring-2 focus:ring-flame-500/20"
            />
          </label>

          {error && (
            <p className="flex items-center gap-2 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-400">
              <Icon name="XCircle" size={16} />
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="group inline-flex w-full items-center justify-center gap-2 clip-cut bg-gradient-to-r from-flame-400 to-flame-600 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-navy-950 shadow-lg shadow-flame-600/25 transition-all hover:brightness-105 disabled:opacity-70"
          >
            {loading ? (
              <>
                <Icon name="Clock" size={16} className="animate-spin" />
                Connexion…
              </>
            ) : (
              <>
                <Icon name="Lock" size={16} />
                Se connecter
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
