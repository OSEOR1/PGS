import { Icon, type IconName } from "./Icon";
import { PartnersMarquee } from "./PartnersMarquee";
import { Reveal } from "./Reveal";
import { images } from "../data/images";

const highlights = [
  {
    n: "01",
    image: images.heroTanker,
    title: "Terminal de Lomé",
    desc: "Dépôt de 9 600 m³ réparti sur 16 réservoirs de 600 m³, au cœur du port de Lomé.",
    icon: "Warehouse" as const,
  },
  {
    n: "02",
    image: images.controlRoom,
    title: "Partenariat KEKELI",
    desc: "Lignes de transfert dédiées reliant notre dépôt à la centrale électrique KEKELI.",
    icon: "GitBranch" as const,
  },
  {
    n: "03",
    image: images.welder,
    title: "Sécurité & HSE",
    desc: "Standards de sécurité et d'excellence opérationnelle sur l'ensemble de nos installations.",
    icon: "ShieldCheck" as const,
  },
  {
    n: "04",
    image: images.solarField,
    title: "Diversification énergétique",
    desc: "Développement actif de projets solaires et hydroélectriques en Afrique de l'Ouest.",
    icon: "Sun" as const,
  },
];

export function HighlightsSection() {
  return (
    <section className="relative overflow-hidden bg-navy-950 py-24">
      <div className="bg-noise absolute inset-0" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="max-w-2xl">
          <span className="flex items-center gap-2.5">
            <span className="h-2 w-2 bg-flame-500" />
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-flame-400">Notre infrastructure</span>
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Des installations à fort impact régional
          </h2>
          <p className="mt-4 text-lg text-slate-400">
            Une infrastructure intégrée, du terminal portuaire à la centrale électrique, au service de la
            sécurité énergétique de l'Afrique de l'Ouest.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {highlights.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.08} className="group relative bg-navy-950">
              <div className="relative h-40 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="h-full w-full object-cover opacity-60 transition-all duration-700 group-hover:scale-110 group-hover:opacity-80"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 to-transparent" />
                <span className="absolute right-3 top-3 font-display text-3xl font-bold text-white/10">
                  {item.n}
                </span>
                <span className="clip-cut absolute bottom-0 left-0 flex h-11 w-11 items-center justify-center bg-flame-500">
                  <Icon name={item.icon as IconName} size={18} className="text-navy-950" />
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{item.desc}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <PartnersMarquee />
      </div>
    </section>
  );
}
