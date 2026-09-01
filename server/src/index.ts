import "dotenv/config";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import { initDb } from "./db.js";
import { adminApplicationsRouter, publicApplicationsRouter } from "./routes/applications.js";
import { authRouter } from "./routes/auth.js";
import { adminContactMessagesRouter, publicContactMessagesRouter } from "./routes/contactMessages.js";
import { adminJobsRouter, publicJobsRouter } from "./routes/jobs.js";
import { adminNewsRouter, publicNewsRouter } from "./routes/news.js";

if (!process.env.JWT_SECRET) {
  console.error("JWT_SECRET doit être défini. Arrêt du serveur.");
  process.exit(1);
}

const app = express();
app.use(helmet());
app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));

app.use("/api/auth", authRouter);
app.use("/api/news", publicNewsRouter);
app.use("/api/jobs", publicJobsRouter);
app.use("/api/applications", publicApplicationsRouter);
app.use("/api/contact-messages", publicContactMessagesRouter);

app.use("/api/admin/news", adminNewsRouter);
app.use("/api/admin/jobs", adminJobsRouter);
app.use("/api/admin/applications", adminApplicationsRouter);
app.use("/api/admin/contact-messages", adminContactMessagesRouter);

const port = Number(process.env.PORT ?? 4000);

initDb()
  .then(() => {
    app.listen(port, () => {
      console.log(`[server] PGS API en écoute sur le port ${port}`);
    });
  })
  .catch((err) => {
    console.error("[db] Échec de l'initialisation de la base de données :", err);
    process.exit(1);
  });
