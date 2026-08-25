import { Link } from "react-router-dom";
import { Counter } from "../components/Counter";
import { Icon } from "../components/Icon";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { images } from "../data/images";
import { leadership, stats, timeline } from "../data/site";

const pillars = [
  {
    icon: "Sparkles" as const,
    title: "Mission",
    text: "Garantir un approvisionnement énergétique fiable, sécurisé et compétitif pour les marchés locaux et régionaux.",
  },
  {
    icon: "Globe2" as const,
    title: "Vision",
    text: "Devenir le premier opérateur multiénergie intégré d'Afrique de l'Ouest, combinant gaz liquéfié et énergies renouvelables.",
  },
  {
    icon: "ShieldCheck" as const,
    title: "Engagement",
    text: "Sécurité, excellence opérationnelle et respect de l'environnement guident chacune de nos décisions industrielles.",
  },
];

export function About() {
  return (
    <>
      <PageHero
        eyebrow="Qui sommes-nous"
        title="Bâtir l'énergie de l'Afrique de l'Ouest, en toute confiance"
        subtitle="PGS est née pour répondre aux besoins énergétiques croissants de la région, avec une infrastructure intégrée et des standards internationaux."
        image={images.cityDusk}
        crumb="À propos"
      />

      {/* PILLARS */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-6 lg:grid-cols-3">
            {pillars.map((pillar, i) => (
              <Reveal key={pillar.title} delay={i * 0.1}>
                <div className="h-full rounded-xl border border-slate-200 bg-slate-50 p-8 transition-all hover:border-flame-300 hover:shadow-xl">
                  <span className="flex h-14 w-14 items-center justify-center bg-navy-950">
                    <Icon name={pillar.icon} size={22} className="text-flame-400" />
                  </span>
                  <h3 className="mt-5 font-display text-xl font-bold text-navy-950">{pillar.title}</h3>
                  <p className="mt-3 text-slate-600 leading-relaxed">{pillar.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STORY */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal direction="left">
            <div className="overflow-hidden rounded-xl shadow-xl">
              <img src={images.port} alt="Port et terminal de Lomé" className="aspect-[4/3] w-full object-cover" />
            </div>
          </Reveal>
          <Reveal direction="right">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-flame-600">
              <Icon name="Building2" size={13} />
              Notre histoire
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
              Une infrastructure conçue pour durer
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Basée à Lomé, PGS a construit un terminal capable de stocker 9 600 m³ de propane, réparti sur 16
              réservoirs de 600 m³, avec des systèmes de transfert dédiés vers la centrale électrique KEKELI.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Cette infrastructure — siège social, dépôt principal et dépôt tampon — constitue le socle sur
              lequel PGS développe aujourd'hui ses ambitions dans le solaire et l'hydroélectrique.
            </p>
          </Reveal>
        </div>
      </section>

      {/* TIMELINE */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-5xl px-5 sm:px-8">
          <SectionHeading eyebrow="Notre parcours" title="Les étapes de notre développement" />

          <div className="relative mt-16">
            <div className="absolute left-5 top-0 h-full w-px bg-slate-200 sm:left-1/2" />
            <div className="space-y-12">
              {timeline.map((item, i) => (
                <Reveal key={item.title} delay={i * 0.1}>
                  <div
                    className={`relative flex flex-col gap-4 sm:flex-row sm:items-center ${
                      i % 2 === 1 ? "sm:flex-row-reverse" : ""
                    }`}
                  >
                    <div className="absolute left-5 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full bg-flame-600 ring-4 ring-flame-500/20 sm:left-1/2" />
                    <div className={`pl-12 sm:w-1/2 sm:pl-0 ${i % 2 === 1 ? "sm:pl-12" : "sm:pr-12 sm:text-right"}`}>
                      <span className="text-xs font-bold uppercase tracking-widest text-flame-600">{item.year}</span>
                      <h3 className="mt-1 font-display text-lg font-bold text-navy-950">{item.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                    </div>
                    <div className="hidden sm:block sm:w-1/2" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* INFRASTRUCTURE STATS */}
      <section className="relative overflow-hidden py-28">
        <img src={images.cityBridges} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-navy-950/90" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="En chiffres" title="Une capacité industrielle éprouvée" light />
          <div className="mt-16 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {stats.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.1}>
                <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center backdrop-blur-md">
                  <div className="font-display text-4xl font-bold text-white sm:text-5xl">
                    <Counter value={stat.value} suffix={stat.suffix} />
                  </div>
                  <p className="mt-3 text-sm leading-snug text-slate-400">{stat.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* LEADERSHIP */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Gouvernance" title="Une équipe dirigeante expérimentée" />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {leadership.map((leader, i) => (
              <Reveal key={leader.role} delay={i * 0.1}>
                <div className="group rounded-xl border border-slate-200 bg-white p-8 text-center transition-all hover:-translate-y-1 hover:border-flame-300 hover:shadow-xl">
                  <span className="mx-auto flex h-16 w-16 items-center justify-center bg-navy-950 transition-colors group-hover:bg-flame-500">
                    <Icon name={leader.icon as any} size={26} className="text-flame-400 group-hover:text-navy-950" />
                  </span>
                  <h3 className="mt-5 font-display font-bold text-navy-950">{leader.role}</h3>
                  <p className="mt-1 text-xs uppercase tracking-wider text-slate-400">Direction PGS</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-navy-950 py-24">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-white sm:text-4xl">
              Envie de rejoindre notre développement ?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-slate-400">
              Découvrez nos opportunités de carrière ou contactez notre équipe pour tout partenariat.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link
                to="/carriere"
                className="inline-flex items-center gap-2 clip-cut bg-gradient-to-r from-flame-400 to-flame-600 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-navy-950 shadow-xl shadow-flame-600/25"
              >
                Voir les carrières
                <Icon name="ArrowRight" size={16} />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 clip-cut border border-white/20 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white"
              >
                Nous contacter
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
