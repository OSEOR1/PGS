import { type FormEvent, useEffect, useState } from "react";
import { Icon } from "../../components/Icon";
import { apiGet, apiSend } from "../../lib/api";
import { AdminField, AdminTextArea } from "../components/AdminField";
import { AdminModal } from "../components/AdminModal";
import { AdminPageHeader } from "../components/AdminPageHeader";

interface NewsItem {
  id: number;
  date: string;
  title: string;
  description: string;
}

export function NewsAdmin() {
  const [items, setItems] = useState<NewsItem[] | null>(null);
  const [editing, setEditing] = useState<NewsItem | "new" | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setItems(await apiGet<NewsItem[]>("/admin/news"));
  }

  useEffect(() => {
    load();
  }, []);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    const form = new FormData(e.currentTarget);
    const payload = {
      date: String(form.get("date")),
      title: String(form.get("title")),
      description: String(form.get("description")),
    };
    try {
      if (editing === "new") {
        await apiSend("POST", "/admin/news", payload);
      } else if (editing) {
        await apiSend("PUT", `/admin/news/${editing.id}`, payload);
      }
      setEditing(null);
      await load();
    } catch {
      setError("Impossible d'enregistrer cette actualité.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Supprimer cette actualité ?")) return;
    await apiSend("DELETE", `/admin/news/${id}`);
    await load();
  }

  return (
    <div>
      <AdminPageHeader
        title="Actualités"
        subtitle="Ces actualités alimentent la page d'accueil du site."
        action={
          <button
            onClick={() => setEditing("new")}
            className="inline-flex items-center gap-2 clip-cut bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            <Icon name="Plus" size={16} />
            Nouvelle actualité
          </button>
        }
      />

      {!items ? (
        <p className="text-sm text-slate-500">Chargement…</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-slate-500">Aucune actualité pour le moment.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-flame-600">{item.date}</p>
                <h3 className="mt-1 font-display font-bold text-navy-950">{item.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => setEditing(item)}
                  aria-label="Modifier"
                  className="flex h-9 w-9 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-slate-100 hover:text-navy-950"
                >
                  <Icon name="Pencil" size={16} />
                </button>
                <button
                  onClick={() => handleDelete(item.id)}
                  aria-label="Supprimer"
                  className="flex h-9 w-9 items-center justify-center rounded-md text-slate-500 transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <Icon name="Trash2" size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {editing && (
        <AdminModal title={editing === "new" ? "Nouvelle actualité" : "Modifier l'actualité"} onClose={() => setEditing(null)}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <AdminField
              label="Date"
              name="date"
              placeholder="Juin 2026"
              defaultValue={editing === "new" ? "" : editing.date}
              required
            />
            <AdminField
              label="Titre"
              name="title"
              placeholder="Titre de l'actualité"
              defaultValue={editing === "new" ? "" : editing.title}
              required
            />
            <AdminTextArea
              label="Description"
              name="description"
              placeholder="Résumé de l'actualité…"
              defaultValue={editing === "new" ? "" : editing.description}
              required
            />
            {error && <p className="text-sm text-red-600">{error}</p>}
            <button
              type="submit"
              disabled={saving}
              className="inline-flex w-full items-center justify-center gap-2 clip-cut bg-gradient-to-r from-flame-400 to-flame-600 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-navy-950 shadow-lg shadow-flame-600/25 transition-all hover:brightness-105 disabled:opacity-70"
            >
              {saving ? "Enregistrement…" : "Enregistrer"}
            </button>
          </form>
        </AdminModal>
      )}
    </div>
  );
}
