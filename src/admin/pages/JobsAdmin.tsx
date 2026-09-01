import { type FormEvent, useEffect, useState } from "react";
import { Icon } from "../../components/Icon";
import { jobDepartments } from "../../data/site";
import { apiGet, apiSend } from "../../lib/api";
import { AdminField, AdminTextArea } from "../components/AdminField";
import { AdminModal } from "../components/AdminModal";
import { AdminPageHeader } from "../components/AdminPageHeader";

interface JobItem {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  active: number;
}

export function JobsAdmin() {
  const [items, setItems] = useState<JobItem[] | null>(null);
  const [editing, setEditing] = useState<JobItem | "new" | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function load() {
    setItems(await apiGet<JobItem[]>("/admin/jobs"));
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
      title: String(form.get("title")),
      department: String(form.get("department")),
      location: String(form.get("location")),
      type: String(form.get("type")),
      description: String(form.get("description")),
      active: form.get("active") === "on",
    };
    try {
      if (editing === "new") {
        await apiSend("POST", "/admin/jobs", payload);
      } else if (editing) {
        await apiSend("PUT", `/admin/jobs/${editing.id}`, payload);
      }
      setEditing(null);
      await load();
    } catch {
      setError("Impossible d'enregistrer ce poste.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: number) {
    if (!confirm("Supprimer ce poste ?")) return;
    await apiSend("DELETE", `/admin/jobs/${id}`);
    await load();
  }

  return (
    <div>
      <AdminPageHeader
        title="Postes ouverts"
        subtitle="Les postes actifs sont affichés sur la page Carrière du site."
        action={
          <button
            onClick={() => setEditing("new")}
            className="inline-flex items-center gap-2 clip-cut bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
          >
            <Icon name="Plus" size={16} />
            Nouveau poste
          </button>
        }
      />

      {!items ? (
        <p className="text-sm text-slate-500">Chargement…</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-slate-500">Aucun poste pour le moment.</p>
      ) : (
        <div className="space-y-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="flex items-start justify-between gap-4 rounded-xl border border-slate-200 bg-white p-6"
            >
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-display font-bold text-navy-950">{item.title}</h3>
                  {!item.active && (
                    <span className="inline-flex items-center rounded-full bg-slate-200 px-2.5 py-0.5 text-xs font-bold uppercase text-slate-600">
                      Inactif
                    </span>
                  )}
                </div>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-flame-600">
                  {item.department} · {item.location} · {item.type}
                </p>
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
        <AdminModal title={editing === "new" ? "Nouveau poste" : "Modifier le poste"} onClose={() => setEditing(null)}>
          <form onSubmit={handleSubmit} className="space-y-5">
            <AdminField
              label="Intitulé du poste"
              name="title"
              placeholder="Technicien HSE"
              defaultValue={editing === "new" ? "" : editing.title}
              required
            />
            <label className="block">
              <span className="mb-1.5 block text-sm font-medium text-slate-700">Domaine</span>
              <select
                name="department"
                required
                defaultValue={editing === "new" ? "" : editing.department}
                className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-flame-500 focus:ring-2 focus:ring-flame-500/20"
              >
                <option value="" disabled>
                  Sélectionnez un domaine
                </option>
                {jobDepartments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </label>
            <div className="grid gap-5 sm:grid-cols-2">
              <AdminField
                label="Lieu"
                name="location"
                placeholder="Lomé, Togo"
                defaultValue={editing === "new" ? "Lomé, Togo" : editing.location}
                required
              />
              <AdminField
                label="Type de contrat"
                name="type"
                placeholder="CDI"
                defaultValue={editing === "new" ? "CDI" : editing.type}
                required
              />
            </div>
            <AdminTextArea
              label="Description"
              name="description"
              placeholder="Missions et responsabilités du poste…"
              defaultValue={editing === "new" ? "" : editing.description}
              required
            />
            <label className="flex items-center gap-2.5 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                name="active"
                defaultChecked={editing === "new" ? true : Boolean(editing.active)}
                className="h-4 w-4 rounded border-slate-300 text-flame-600 focus:ring-flame-500"
              />
              Poste actif (visible sur le site)
            </label>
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
