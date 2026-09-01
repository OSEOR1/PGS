import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { Router } from "express";
import multer from "multer";
import { pool, uploadsDir } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

interface ApplicationRow {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  department: string;
  position: string | null;
  message: string;
  cv_filename: string;
  cv_path: string;
  status: string;
  created_at: string;
}

const upload = multer({
  storage: multer.diskStorage({
    destination: (_req, _file, cb) => {
      fs.mkdirSync(uploadsDir, { recursive: true });
      cb(null, uploadsDir);
    },
    filename: (_req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase() === ".pdf" ? ".pdf" : "";
      cb(null, `${crypto.randomUUID()}${ext}`);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    if (file.mimetype !== "application/pdf") {
      cb(new Error("Le CV doit être un fichier PDF."));
      return;
    }
    cb(null, true);
  },
});

function requiredField(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export const publicApplicationsRouter = Router();

publicApplicationsRouter.post("/", (req, res) => {
  upload.single("cv")(req, res, async (err) => {
    if (err) {
      res.status(400).json({ error: err instanceof Error ? err.message : "Fichier invalide." });
      return;
    }

    const { firstName, lastName, email, phone, department, position, message } = req.body as Record<
      string,
      unknown
    >;

    if (
      !requiredField(firstName) ||
      !requiredField(lastName) ||
      !requiredField(email) ||
      !requiredField(phone) ||
      !requiredField(department) ||
      !requiredField(message)
    ) {
      if (req.file) fs.unlink(req.file.path, () => {});
      res.status(400).json({ error: "Merci de compléter tous les champs obligatoires." });
      return;
    }

    if (!req.file) {
      res.status(400).json({ error: "Le CV (PDF) est obligatoire." });
      return;
    }

    const { rows } = await pool.query<{ id: number }>(
      `INSERT INTO applications
        (first_name, last_name, email, phone, department, position, message, cv_filename, cv_path)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
       RETURNING id`,
      [
        firstName.trim(),
        lastName.trim(),
        email.trim(),
        phone.trim(),
        department.trim(),
        typeof position === "string" ? position.trim() : null,
        message.trim(),
        req.file.originalname,
        req.file.filename,
      ],
    );

    res.status(201).json({ id: rows[0].id });
  });
});

export const adminApplicationsRouter = Router();
adminApplicationsRouter.use(requireAuth);

adminApplicationsRouter.get("/", async (_req, res) => {
  const { rows } = await pool.query(
    "SELECT id, first_name, last_name, email, phone, department, position, message, cv_filename, status, created_at FROM applications ORDER BY created_at DESC, id DESC",
  );
  res.json(rows);
});

adminApplicationsRouter.patch("/:id", async (req, res) => {
  const { status } = req.body as { status?: string };
  const allowed = ["nouveau", "vu", "retenu", "rejete"];
  if (!status || !allowed.includes(status)) {
    res.status(400).json({ error: `Statut invalide (attendu : ${allowed.join(", ")}).` });
    return;
  }
  const { rowCount } = await pool.query("UPDATE applications SET status = $1 WHERE id = $2", [
    status,
    req.params.id,
  ]);
  if (!rowCount) {
    res.status(404).json({ error: "Candidature introuvable." });
    return;
  }
  res.json({ ok: true });
});

adminApplicationsRouter.get("/:id/cv", async (req, res) => {
  const { rows } = await pool.query<Pick<ApplicationRow, "cv_filename" | "cv_path">>(
    "SELECT cv_filename, cv_path FROM applications WHERE id = $1",
    [req.params.id],
  );
  const row = rows[0];
  if (!row) {
    res.status(404).json({ error: "Candidature introuvable." });
    return;
  }
  const filePath = path.join(uploadsDir, row.cv_path);
  res.download(filePath, row.cv_filename);
});

adminApplicationsRouter.delete("/:id", async (req, res) => {
  const { rows } = await pool.query<Pick<ApplicationRow, "cv_path">>(
    "SELECT cv_path FROM applications WHERE id = $1",
    [req.params.id],
  );
  const row = rows[0];
  if (!row) {
    res.status(404).json({ error: "Candidature introuvable." });
    return;
  }
  await pool.query("DELETE FROM applications WHERE id = $1", [req.params.id]);
  fs.unlink(path.join(uploadsDir, row.cv_path), () => {});
  res.status(204).send();
});
