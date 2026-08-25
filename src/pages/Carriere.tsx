import { Icon } from "../components/Icon";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { images } from "../data/images";
import { benefits, contact } from "../data/site";

const steps = [
  { title: "Candidature", desc: "Envoyez votre CV et lettre de motivation à notre équipe RH.", icon: "FileText" as const },
  { title: "Entretien", desc: "Échange avec les équipes opérationnelles et RH pour évaluer l'adéquation.", icon: "Users" as const },
  { title: "Évaluation technique", desc: "Selon le poste, une mise en situation ou un test technique.", icon: "Gauge" as const },
  { title: "Intégration", desc: "Un parcours d'accueil et de formation HSE dès votre arrivée.", icon: "ShieldCheck" as const },
];

export function Carriere() {
  return (
    <>
      <PageHero
        eyebrow="Carrière"
        title="Construisez votre carrière au cœur de l'énergie"
        subtitle="Rejoignez une entreprise en pleine croissance qui façonne l'avenir énergétique de l'Afrique de l'Ouest."
        image={images.office}
        crumb="Carrière"
      />

      {/* WHY JOIN */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Pourquoi PGS" title="Une aventure humaine et industrielle" />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="h-full rounded-xl border border-slate-200 bg-slate-50 p-7 transition-all hover:-translate-y-1 hover:border-flame-300 hover:shadow-xl">
                  <span className="flex h-12 w-12 items-center justify-center bg-navy-950">
                    <Icon name={b.icon as any} size={22} className="text-flame-400" />
                  </span>
                  <h3 className="mt-5 font-display font-bold text-navy-950">{b.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{b.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CULTURE SPLIT */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-2">
          <Reveal direction="left">
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-xl shadow-lg">
                <img src={images.hardhatsAerial} alt="Équipe terrain PGS" className="aspect-square w-full object-cover" />
              </div>
              <div className="mt-8 overflow-hidden rounded-xl shadow-lg">
                <img src={images.meeting} alt="Réunion d'équipe" className="aspect-square w-full object-cover" />
              </div>
            </div>
          </Reveal>
          <Reveal direction="right">
            <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-flame-600">
              <Icon name="Handshake" size={13} />
              Notre culture
            </span>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
              Une équipe soudée, exigeante et bienveillante
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-slate-600">
              Chez PGS, chaque collaborateur contribue directement à la sécurité énergétique régionale. Nous
              cultivons l'excellence opérationnelle sans jamais perdre de vue l'humain.
            </p>
            <p className="mt-4 leading-relaxed text-slate-600">
              Aucune offre ne correspond à votre profil aujourd'hui ? Envoyez-nous une candidature spontanée —
              nous étudions chaque profil avec attention.
            </p>
            <a
              href={`mailto:${contact.email}?subject=Candidature spontanée`}
              className="group mt-8 inline-flex items-center gap-2 clip-cut bg-navy-950 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-navy-800"
            >
              Candidature spontanée
              <Icon name="ArrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
            </a>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-navy-950 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Processus" title="Comment se déroule le recrutement" light />
          <div className="relative mt-16 grid gap-8 md:grid-cols-4">
            <div className="absolute top-8 hidden h-px w-full bg-white/10 md:block" />
            {steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 0.1}>
                <div className="relative flex flex-col items-center text-center">
                  <span className="relative z-10 flex h-16 w-16 items-center justify-center clip-cut bg-gradient-to-br from-flame-400 to-flame-600 shadow-xl">
                    <Icon name={step.icon} size={24} className="text-navy-950" />
                  </span>
                  <span className="mt-4 font-display text-xs font-bold uppercase tracking-widest text-flame-400">
                    {i + 1}
                  </span>
                  <h3 className="mt-1 font-display font-bold text-white">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
