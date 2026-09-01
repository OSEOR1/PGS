import { useEffect, useState } from "react";
import { Icon } from "../../components/Icon";
import { apiGet, apiSend } from "../../lib/api";
import { AdminModal } from "../components/AdminModal";
import { AdminPageHeader } from "../components/AdminPageHeader";
import { StatusBadge } from "../components/StatusBadge";

interface ContactMessage {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string | null;
  subject: string;
  message: string;
  status: string;
  created_at: string;
}

export function MessagesAdmin() {
  const [items, setItems] = useState<ContactMessage[] | null>(null);
  const [selected, setSelected] = useState<ContactMessage | null>(null);

  async function load() {
    setItems(await apiGet<ContactMessage[]>("/admin/contact-messages"));
  }

  useEffect(() => {
    load();
  }, []);

  async function toggleStatus(item: ContactMessage) {
    const status = item.status === "traite" ? "nouveau" : "traite";
    await apiSend("PATCH", `/admin/contact-messages/${item.id}`, { status });
    setSelected((s) => (s && s.id === item.id ? { ...s, status } : s));
    await load();
  }

  async function handleDelete(id: number) {
    if (!confirm("Supprimer ce message ?")) return;
    await apiSend("DELETE", `/admin/contact-messages/${id}`);
    setSelected(null);
    await load();
  }

  return (
    <div>
      <AdminPageHeader title="Messages de contact" subtitle="Messages envoyés via le formulaire de la page Contact." />

      {!items ? (
        <p className="text-sm text-slate-500">Chargement…</p>
      ) : items.length === 0 ? (
        <p className="text-sm text-slate-500">Aucun message pour le moment.</p>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th className="px-5 py-3">Contact</th>
                <th className="px-5 py-3">Objet</th>
                <th className="px-5 py-3">Reçu le</th>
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
                  <td className="px-5 py-4 text-slate-600">{item.subject}</td>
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
                <p className="mt-0.5 text-slate-700">{selected.phone || "—"}</p>
              </div>
              <div className="col-span-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Objet</p>
                <p className="mt-0.5 text-slate-700">{selected.subject}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">Message</p>
              <p className="mt-1 whitespace-pre-wrap leading-relaxed text-slate-700">{selected.message}</p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
              <button
                onClick={() => toggleStatus(selected)}
                className="flex items-center gap-2 text-sm font-semibold text-navy-950 hover:underline"
              >
                <Icon name="CheckCircle2" size={15} />
                {selected.status === "traite" ? "Marquer comme nouveau" : "Marquer comme traité"}
              </button>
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
