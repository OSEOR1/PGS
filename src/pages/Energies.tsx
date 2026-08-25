import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { images } from "../data/images";
import { process, services } from "../data/site";

export function Energies() {
  const [propane, solar, hydro] = services;

  return (
    <>
      <PageHero
        eyebrow="Nos énergies"
        title="Un mix énergétique complet, pensé pour la région"
        subtitle="Propane, butane, solaire et hydroélectrique : PGS structure une offre énergétique diversifiée au service de l'Afrique de l'Ouest."
        image={images.solarSky}
        crumb="Nos Énergies"
      />

      {/* PROPANE & BUTANE — DETAIL */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid items-center gap-16 lg:grid-cols-2">
            <Reveal direction="left">
              <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-flame-600">
                <Icon name="Flame" size={13} />
                {propane.tagline}
              </span>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-navy-950 sm:text-4xl">
                {propane.title}
              </h2>
              <p className="mt-5 text-lg leading-relaxed text-slate-600">{propane.description}</p>

              <div className="mt-8 grid grid-cols-2 gap-4">
                {propane.stats.map((s) => (
                  <div key={s.label} className="rounded-lg border border-slate-200 bg-slate-50 p-4">
                    <p className="font-display text-xl font-bold text-navy-950">{s.value}</p>
                    <p className="mt-1 text-xs text-slate-500">{s.label}</p>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal direction="right">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 overflow-hidden rounded-xl shadow-xl">
                  <img src={images.heroTanker} alt="Terminal propane" className="aspect-[16/10] w-full object-cover" />
                </div>
                <div className="overflow-hidden rounded-xl shadow-lg">
                  <img src={images.welder} alt="Maintenance industrielle" className="aspect-square w-full object-cover" />
                </div>
                <div className="overflow-hidden rounded-xl shadow-lg">
                  <img src={images.controlRoom} alt="Salle de contrôle" className="aspect-square w-full object-cover" />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROCESS DETAIL */}
      <section className="bg-navy-950 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Fonctionnement"
            title="Quatre étapes, une chaîne logistique intégrée"
            light
          />
          <div className="mt-16 grid gap-6 md:grid-cols-2">
            {process.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.1}>
                <div className="flex items-start gap-5 rounded-xl border border-white/10 bg-white/5 p-7 backdrop-blur-md transition-colors hover:bg-white/10">
                  <span className="flex h-14 w-14 shrink-0 items-center justify-center clip-cut bg-gradient-to-br from-flame-400 to-flame-600">
                    <Icon name={step.icon as any} size={24} className="text-navy-950" />
                  </span>
                  <div>
                    <span className="text-xs font-bold uppercase tracking-widest text-flame-400">
                      Étape {step.step}
                    </span>
                    <h3 className="mt-1 font-display text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.desc}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SOLAR + HYDRO */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Diversification"
            title="Vers un opérateur multiénergie intégré"
            subtitle="PGS investit dans les énergies renouvelables pour accompagner la transition énergétique de la région."
          />

          <div className="mt-16 grid gap-8 lg:grid-cols-2">
            <Reveal delay={0.05}>
              <div className="group relative overflow-hidden rounded-xl shadow-xl">
                <img
                  src={images.solarField}
                  alt="Énergie solaire"
                  className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <span className="flex h-12 w-12 items-center justify-center clip-cut bg-gradient-to-br from-flame-400 to-flame-600">
                    <Icon name="Sun" size={22} className="text-navy-950" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">{solar.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">{solar.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    <Icon name="Sparkles" size={12} />
                    {solar.tagline}
                  </span>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.15}>
              <div className="group relative overflow-hidden rounded-xl shadow-xl">
                <img
                  src={images.turbines}
                  alt="Énergie hydroélectrique"
                  className="h-80 w-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-8">
                  <span className="flex h-12 w-12 items-center justify-center clip-cut bg-gradient-to-br from-gas-400 to-gas-600">
                    <Icon name="Droplets" size={22} className="text-navy-950" />
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-white">{hydro.title}</h3>
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">{hydro.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 rounded-md bg-white/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur-md">
                    <Icon name="Sparkles" size={12} />
                    {hydro.tagline}
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <h2 className="font-display text-3xl font-bold text-navy-950 sm:text-4xl">
              Une demande d'approvisionnement ?
            </h2>
            <p className="mx-auto mt-4 max-w-lg text-slate-600">
              Notre équipe commerciale vous répond sous 48 heures pour toute demande liée au propane, au
              butane ou à nos projets d'énergies renouvelables.
            </p>
            <Link
              to="/contact"
              className="group mt-8 inline-flex items-center gap-2 clip-cut bg-gradient-to-r from-flame-400 to-flame-600 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-navy-950 shadow-xl shadow-flame-600/25 transition-all hover:brightness-105"
            >
              Faire une demande
              <Icon name="ArrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
