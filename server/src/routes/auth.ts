import bcrypt from "bcryptjs";
import { Router } from "express";
import { pool } from "../db.js";
import { requireAuth, signAdminToken, type AuthedRequest } from "../middleware/auth.js";
import { loginRateLimit } from "../middleware/loginRateLimit.js";

export const authRouter = Router();

interface AdminRow {
  id: number;
  email: string;
  password_hash: string;
}

authRouter.post("/login", loginRateLimit, async (req, res) => {
  const { email, password } = req.body as { email?: string; password?: string };
  if (!email || !password) {
    res.status(400).json({ error: "Email et mot de passe requis." });
    return;
  }

  const { rows } = await pool.query<AdminRow>(
    "SELECT id, email, password_hash FROM admins WHERE email = $1",
    [email],
  );
  const admin = rows[0];

  if (!admin || !bcrypt.compareSync(password, admin.password_hash)) {
    res.status(401).json({ error: "Identifiants invalides." });
    return;
  }

  const token = signAdminToken({ id: admin.id, email: admin.email });
  res.json({ token, admin: { id: admin.id, email: admin.email } });
});

authRouter.get("/me", requireAuth, (req: AuthedRequest, res) => {
  res.json({ admin: req.admin });
});
