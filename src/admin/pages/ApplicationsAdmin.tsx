import { useEffect, useState } from "react";
import { Icon } from "../../components/Icon";
import { adminCvDownloadPath, apiGet, apiSend, downloadAdminFile } from "../../lib/api";
import { AdminModal } from "../components/AdminModal";
import { AdminPageHeader } from "../components/AdminPageHeader";
import { StatusBadge } from "../components/StatusBadge";

interface Application {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  department: string;
  position: string | null;
  message: string;
  cv_filename: string;
  status: string;
  created_at: string;
}

const statuses = ["nouveau", "vu", "retenu", "rejete"];

export function ApplicationsAdmin() {
  const [items, setItems] = useState<Application[] | null>(null);
  const [selected, setSelected] = useState<Application | null>(null);

  async function load() {
    setItems(await apiGet<Application[]>("/admin/applications"));
  }

  useEffect(() => {
    load();
  }, []);

  async function updateStatus(id: number, status: string) {
    await apiSend("PATCH", `/admin/applications/${id}`, { status });
    setSelected((s) => (s && s.id === id ? { ...s, status } : s));
    await load();
  }

  async function handleDelete(id: number) {
    if (!confirm("Supprimer cette candidature ?")) return;
    await apiSend("DELETE", `/admin/applications/${id}`);
    setSelected(null);
    await load();
  }

  return (
    <div>
      <AdminPageHeader title="Candidatures" subtitle="Candidatures reçues via le formulaire de la page Carrière." />

      {!items ? (
        <p className="text-sm text-slate-500">Chargement…</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-slate-500">Aucune candidature reçue pour le moment.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3">Candidat</th>
                <th className="px-5 py-3">Domaine</th>
                <th className="px-5 py-3">Reçue le</th>
                <th className="px-5 py-3">Statut</th>
                <th className="px-5 py-3" />
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr
                  key={item.id}
                  onClick={() => setSelected(item)}
                  className="cursor-pointer border-b border-slate-100 transition-colors last:border-0 hover:bg-slate-50"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-navy-950">
                      {item.first_name} {item.last_name}
                    </p>
                    <p className="text-xs text-slate-500">{item.email}</p>
                  </td>
                  <td className="px-5 py-4 text-slate-600">{item.position || item.department}</td>
                  <td className="px-5 py-4 text-slate-600">{item.created_at.slice(0, 10)}</td>
                  <td className="px-5 py-4">
                    <StatusBadge status={item.status} />
                  </td>
                  <td className="px-5 py-4 text-right">
                    <Icon name="ChevronRight" size={16} className="text-slate-400" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {selected && (
        <AdminModal title={`${selected.first_name} ${selected.last_name}`} onClose={() => setSelected(null)}>
          <div className="space-y-4 text-sm">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Email</p>
                <p className="mt-0.5 text-slate-700">{selected.email}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Téléphone</p>
                <p className="mt-0.5 text-slate-700">{selected.phone}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Domaine</p>
                <p className="mt-0.5 text-slate-700">{selected.department}</p>
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Poste visé</p>
                <p className="mt-0.5 text-slate-700">{selected.position || "—"}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Message</p>
              <p className="mt-1 whitespace-pre-wrap leading-relaxed text-slate-700">{selected.message}</p>
            </div>

            <button
              onClick={() => downloadAdminFile(adminCvDownloadPath(selected.id), selected.cv_filename)}
              className="inline-flex items-center gap-2 clip-cut bg-navy-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              <Icon name="Download" size={16} />
              Télécharger le CV
            </button>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <label className="flex items-center gap-2">
                <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Statut</span>
                <select
                  value={selected.status}
                  onChange={(e) => updateStatus(selected.id, e.target.value)}
                  className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm outline-none focus:border-flame-500"
                >
                  {statuses.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <button
                onClick={() => handleDelete(selected.id)}
                className="flex items-center gap-2 text-sm font-semibold text-red-600 hover:underline"
              >
                <Icon name="Trash2" size={15} />
                Supprimer
              </button>
            </div>
          </div>
        </AdminModal>
      )}
    </div>
  );
}
