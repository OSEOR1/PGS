import { Icon } from "./Icon";

const items = [
  "Propane & Butane",
  "Énergie Solaire",
  "Hydroélectrique",
  "Sécurité",
  "Excellence opérationnelle",
  "Terminal de Lomé",
  "9 600 m³ de stockage",
  "Partenaire de KEKELI",
];

export function Marquee({ label = "Nos activités" }: { label?: string }) {
  const loop = [...items, ...items];
  return (
    <div className="flex flex-col border-y border-navy-900/10 bg-navy-950 sm:flex-row sm:items-stretch">
      <div className="clip-cut flex shrink-0 items-center gap-2 bg-gradient-to-r from-flame-500 to-flame-600 px-6 py-3">
        <Icon name="Sparkles" size={13} className="text-navy-950" />
        <span className="text-xs font-bold uppercase tracking-wider text-navy-950">{label}</span>
      </div>
      <div className="mask-fade-x relative flex-1 overflow-hidden py-3">
        <div className="animate-marquee flex w-max items-center gap-8 pl-8">
          {loop.map((item, i) => (
            <div key={i} className="flex items-center gap-8 whitespace-nowrap">
              <span className="text-sm font-medium text-slate-300">{item}</span>
              <span className="h-1 w-1 rounded-full bg-flame-500/60" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
