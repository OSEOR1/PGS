import { Router } from "express";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

interface NewsRow {
  id: number;
  date: string;
  title: string;
  description: string;
  created_at: string;
}

function validateNewsBody(body: unknown): { date: string; title: string; description: string } | null {
  const b = body as Record<string, unknown>;
  if (typeof b?.date !== "string" || !b.date.trim()) return null;
  if (typeof b?.title !== "string" || !b.title.trim()) return null;
  if (typeof b?.description !== "string" || !b.description.trim()) return null;
  return { date: b.date.trim(), title: b.title.trim(), description: b.description.trim() };
}

export const publicNewsRouter = Router();

publicNewsRouter.get("/", async (_req, res) => {
  const { rows } = await pool.query<NewsRow>("SELECT * FROM news ORDER BY created_at DESC, id DESC");
  res.json(rows);
});

export const adminNewsRouter = Router();
adminNewsRouter.use(requireAuth);

adminNewsRouter.get("/", async (_req, res) => {
  const { rows } = await pool.query<NewsRow>("SELECT * FROM news ORDER BY created_at DESC, id DESC");
  res.json(rows);
});

adminNewsRouter.post("/", async (req, res) => {
  const parsed = validateNewsBody(req.body);
  if (!parsed) {
    res.status(400).json({ error: "Champs invalides (date, title, description requis)." });
    return;
  }
  const { rows } = await pool.query<NewsRow>(
    "INSERT INTO news (date, title, description) VALUES ($1, $2, $3) RETURNING *",
    [parsed.date, parsed.title, parsed.description],
  );
  res.status(201).json(rows[0]);
});

adminNewsRouter.put("/:id", async (req, res) => {
  const parsed = validateNewsBody(req.body);
  if (!parsed) {
    res.status(400).json({ error: "Champs invalides (date, title, description requis)." });
    return;
  }
  const { rows } = await pool.query<NewsRow>(
    "UPDATE news SET date = $1, title = $2, description = $3 WHERE id = $4 RETURNING *",
    [parsed.date, parsed.title, parsed.description, req.params.id],
  );
  if (rows.length === 0) {
    res.status(404).json({ error: "Actualité introuvable." });
    return;
  }
  res.json(rows[0]);
});

adminNewsRouter.delete("/:id", async (req, res) => {
  const { rowCount } = await pool.query("DELETE FROM news WHERE id = $1", [req.params.id]);
  if (!rowCount) {
    res.status(404).json({ error: "Actualité introuvable." });
    return;
  }
  res.status(204).send();
});
