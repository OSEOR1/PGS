import { createContext, type ReactNode, useContext, useMemo, useState } from "react";
import { ApiError } from "../lib/api";

const TOKEN_KEY = "pgs_admin_token";
const EMAIL_KEY = "pgs_admin_email";

interface AdminAuthValue {
  token: string | null;
  email: string | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AdminAuthContext = createContext<AdminAuthValue | null>(null);

export function AdminAuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem(TOKEN_KEY));
  const [email, setEmail] = useState<string | null>(() => localStorage.getItem(EMAIL_KEY));

  const value = useMemo<AdminAuthValue>(
    () => ({
      token,
      email,
      async login(loginEmail: string, password: string) {
        const res = await fetch("/api/auth/login", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ email: loginEmail, password }),
        });
        const body = await res.json();
        if (!res.ok) {
          throw new ApiError(res.status, body?.error ?? "Identifiants invalides.");
        }
        localStorage.setItem(TOKEN_KEY, body.token);
        localStorage.setItem(EMAIL_KEY, body.admin.email);
        setToken(body.token);
        setEmail(body.admin.email);
      },
      logout() {
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(EMAIL_KEY);
        setToken(null);
        setEmail(null);
      },
    }),
    [token, email],
  );

  return <AdminAuthContext.Provider value={value}>{children}</AdminAuthContext.Provider>;
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error("useAdminAuth must be used within AdminAuthProvider");
  return ctx;
}
