import { Router } from "express";
import { pool } from "../db.js";
import { requireAuth } from "../middleware/auth.js";

function requiredField(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

export const publicContactMessagesRouter = Router();

publicContactMessagesRouter.post("/", async (req, res) => {
  const { firstName, lastName, email, phone, subject, message } = req.body as Record<string, unknown>;

  if (!requiredField(firstName) || !requiredField(lastName) || !requiredField(email) || !requiredField(subject) || !requiredField(message)) {
    res.status(400).json({ error: "Merci de compléter tous les champs obligatoires." });
    return;
  }

  const { rows } = await pool.query<{ id: number }>(
    "INSERT INTO contact_messages (first_name, last_name, email, phone, subject, message) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id",
    [
      firstName.trim(),
      lastName.trim(),
      email.trim(),
      typeof phone === "string" ? phone.trim() : null,
      subject.trim(),
      message.trim(),
    ],
  );

  res.status(201).json({ id: rows[0].id });
});

export const adminContactMessagesRouter = Router();
adminContactMessagesRouter.use(requireAuth);

adminContactMessagesRouter.get("/", async (_req, res) => {
  const { rows } = await pool.query("SELECT * FROM contact_messages ORDER BY created_at DESC, id DESC");
  res.json(rows);
});

adminContactMessagesRouter.patch("/:id", async (req, res) => {
  const { status } = req.body as { status?: string };
  const allowed = ["nouveau", "traite"];
  if (!status || !allowed.includes(status)) {
    res.status(400).json({ error: `Statut invalide (attendu : ${allowed.join(", ")}).` });
    return;
  }
  const { rowCount } = await pool.query("UPDATE contact_messages SET status = $1 WHERE id = $2", [
    status,
    req.params.id,
  ]);
  if (!rowCount) {
    res.status(404).json({ error: "Message introuvable." });
    return;
  }
  res.json({ ok: true });
});

adminContactMessagesRouter.delete("/:id", async (req, res) => {
  const { rowCount } = await pool.query("DELETE FROM contact_messages WHERE id = $1", [req.params.id]);
  if (!rowCount) {
    res.status(404).json({ error: "Message introuvable." });
    return;
  }
  res.status(204).send();
});
