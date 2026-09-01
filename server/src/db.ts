import bcrypt from "bcryptjs";
import fs from "node:fs";
import path from "node:path";
import { Pool } from "pg";

const dataDir = process.env.DATA_DIR ?? "./data";
export const uploadsDir = path.join(dataDir, "uploads");
fs.mkdirSync(uploadsDir, { recursive: true });

export const pool = new Pool({
  host: process.env.PGHOST ?? "localhost",
  port: Number(process.env.PGPORT ?? 5432),
  database: process.env.PGDATABASE ?? "pgs",
  user: process.env.PGUSER ?? "postgres",
  password: process.env.PGPASSWORD,
});

async function createSchema() {
  await pool.query(`
    CREATE TABLE IF NOT EXISTS admins (
      id SERIAL PRIMARY KEY,
      email TEXT NOT NULL UNIQUE,
      password_hash TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS news (
      id SERIAL PRIMARY KEY,
      date TEXT NOT NULL,
      title TEXT NOT NULL,
      description TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS job_postings (
      id SERIAL PRIMARY KEY,
      title TEXT NOT NULL,
      department TEXT NOT NULL,
      location TEXT NOT NULL,
      type TEXT NOT NULL,
      description TEXT NOT NULL,
      active INTEGER NOT NULL DEFAULT 1,
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS applications (
      id SERIAL PRIMARY KEY,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      department TEXT NOT NULL,
      position TEXT,
      message TEXT NOT NULL,
      cv_filename TEXT NOT NULL,
      cv_path TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'nouveau',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id SERIAL PRIMARY KEY,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      subject TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'nouveau',
      created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
    );
  `);
}

async function seedAdmin() {
  const { rows } = await pool.query("SELECT COUNT(*)::int AS count FROM admins");
  if (rows[0].count > 0) return;

  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !password) {
    console.warn(
      "[db] Aucun compte admin trouvé et ADMIN_EMAIL/ADMIN_PASSWORD ne sont pas définis — aucun compte n'a été créé.",
    );
    return;
  }

  const passwordHash = bcrypt.hashSync(password, 12);
  await pool.query("INSERT INTO admins (email, password_hash) VALUES ($1, $2)", [email, passwordHash]);
  console.log(`[db] Compte admin créé pour ${email}`);
}

async function seedContent() {
  const { rows: newsRows } = await pool.query("SELECT COUNT(*)::int AS count FROM news");
  if (newsRows[0].count === 0) {
    const seedNews = [
      {
        date: "Juin 2026",
        title: "Inauguration du dépôt de 9 600 m³",
        description:
          "PGS met en service son nouveau terminal de stockage propane à Lomé, une étape clé de son développement.",
      },
      {
        date: "Mai 2026",
        title: "Le marché régional du GPL en mouvement",
        description: "Analyse du marché du GPL en Afrique de l'Ouest et positionnement stratégique de PGS.",
      },
      {
        date: "Avril 2026",
        title: "Partenariat PGS × KEKELI",
        description:
          "Mise en service des lignes de transfert dédiées entre le dépôt PGS et la centrale électrique KEKELI.",
      },
    ];
    for (const n of seedNews) {
      await pool.query("INSERT INTO news (date, title, description) VALUES ($1, $2, $3)", [
        n.date,
        n.title,
        n.description,
      ]);
    }
  }

  const { rows: jobRows } = await pool.query("SELECT COUNT(*)::int AS count FROM job_postings");
  if (jobRows[0].count === 0) {
    const seedJobs = [
      {
        title: "Technicien HSE",
        department: "HSE (Hygiène, Sécurité, Environnement)",
        location: "Lomé, Togo",
        type: "CDI",
        description:
          "Assurer le respect des standards HSE sur le terminal de stockage et accompagner les équipes terrain au quotidien.",
      },
      {
        title: "Opérateur d'exploitation",
        department: "Exploitation & Opérations",
        location: "Lomé, Togo",
        type: "CDI",
        description:
          "Piloter les opérations de réception, stockage et transfert de propane/butane en salle de contrôle et sur site.",
      },
      {
        title: "Chargé de développement commercial",
        department: "Commercial & Développement",
        location: "Lomé, Togo",
        type: "CDI",
        description:
          "Développer le portefeuille clients industriels et institutionnels et renforcer les partenariats régionaux.",
      },
    ];
    for (const j of seedJobs) {
      await pool.query(
        "INSERT INTO job_postings (title, department, location, type, description, active) VALUES ($1, $2, $3, $4, $5, 1)",
        [j.title, j.department, j.location, j.type, j.description],
      );
    }
  }
}

export async function initDb() {
  await createSchema();
  await seedAdmin();
  await seedContent();
}
