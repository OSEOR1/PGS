import { Router } from "express";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

interface JobRow {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  active: number;
  created_at: string;
}

function validateJobBody(
  body: unknown,
): { title: string; department: string; location: string; type: string; description: string; active: number } | null {
  const b = body as Record<string, unknown>;
  if (typeof b?.title !== "string" || !b.title.trim()) return null;
  if (typeof b?.department !== "string" || !b.department.trim()) return null;
  if (typeof b?.location !== "string" || !b.location.trim()) return null;
  if (typeof b?.type !== "string" || !b.type.trim()) return null;
  if (typeof b?.description !== "string" || !b.description.trim()) return null;
  return {
    title: b.title.trim(),
    department: b.department.trim(),
    location: b.location.trim(),
    type: b.type.trim(),
    description: b.description.trim(),
    active: b.active === false ? 0 : 1,
  };
}

export const publicJobsRouter = Router();

publicJobsRouter.get("/", async (_req, res) => {
  const { rows } = await pool.query<JobRow>(
    "SELECT * FROM job_postings WHERE active = 1 ORDER BY created_at DESC, id DESC",
  );
  res.json(rows);
});

export const adminJobsRouter = Router();
adminJobsRouter.use(requireAuth);

adminJobsRouter.get("/", async (_req, res) => {
  const { rows } = await pool.query<JobRow>("SELECT * FROM job_postings ORDER BY created_at DESC, id DESC");
  res.json(rows);
});

adminJobsRouter.post("/", async (req, res) => {
  const parsed = validateJobBody(req.body);
  if (!parsed) {
    res.status(400).json({ error: "Champs invalides." });
    return;
  }
  const { rows } = await pool.query<JobRow>(
    "INSERT INTO job_postings (title, department, location, type, description, active) VALUES ($1, $2, $3, $4, $5, $6) RETURNING *",
    [parsed.title, parsed.department, parsed.location, parsed.type, parsed.description, parsed.active],
  );
  res.status(201).json(rows[0]);
});

adminJobsRouter.put("/:id", async (req, res) => {
  const parsed = validateJobBody(req.body);
  if (!parsed) {
    res.status(400).json({ error: "Champs invalides." });
    return;
  }
  const { rows } = await pool.query<JobRow>(
    "UPDATE job_postings SET title = $1, department = $2, location = $3, type = $4, description = $5, active = $6 WHERE id = $7 RETURNING *",
    [parsed.title, parsed.department, parsed.location, parsed.type, parsed.description, parsed.active, req.params.id],
  );
  if (rows.length === 0) {
    res.status(404).json({ error: "Poste introuvable." });
    return;
  }
  res.json(rows[0]);
});

adminJobsRouter.delete("/:id", async (req, res) => {
  const { rowCount } = await pool.query("DELETE FROM job_postings WHERE id = $1", [req.params.id]);
  if (!rowCount) {
    res.status(404).json({ error: "Poste introuvable." });
    return;
  }
  res.status(204).send();
});
