const styles: Record<string, string> = {
  nouveau: "bg-flame-500/15 text-flame-700",
  vu: "bg-slate-200 text-slate-600",
  traite: "bg-emerald-100 text-emerald-700",
  retenu: "bg-emerald-100 text-emerald-700",
  rejete: "bg-red-100 text-red-700",
};

const labels: Record<string, string> = {
  nouveau: "Nouveau",
  vu: "Vu",
  traite: "Traité",
  retenu: "Retenu",
  rejete: "Rejeté",
};

export function StatusBadge({ status }: { status: string }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-bold uppercase tracking-wide ${
        styles[status] ?? "bg-slate-200 text-slate-600"
      }`}
    >
      {labels[status] ?? status}
    </span>
  );
}
