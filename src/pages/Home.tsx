import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AboutSplit } from "../components/AboutSplit";
import { HighlightsSection } from "../components/HighlightsSection";
import { Icon } from "../components/Icon";
import { Marquee } from "../components/Marquee";
import { NewsCard } from "../components/NewsCard";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { ServiceCard } from "../components/ServiceCard";
import { StatsBar } from "../components/StatsBar";
import { images } from "../data/images";
import { process, services, values } from "../data/site";
import { publicGet } from "../lib/api";

interface NewsItem {
  id: number;
  date: string;
  title: string;
  description: string;
}

export function Home() {
  const [news, setNews] = useState<NewsItem[]>([]);

  useEffect(() => {
    publicGet<NewsItem[]>("/news")
      .then(setNews)
      .catch(() => setNews([]));
  }, []);

  return (
    <>
      {/* HERO */}
      <section className="relative overflow-hidden bg-navy-950 pb-20 pt-32">
        <div className="bg-noise absolute inset-0" />
        <div
          className="animate-pulse-glow pointer-events-none absolute right-[-14%] top-[-10%] h-[520px] w-[520px] rounded-full bg-flame-600/20 blur-[130px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute left-[-10%] bottom-[-15%] h-[420px] w-[420px] rounded-full bg-gas-600/10 blur-[130px]"
          aria-hidden
        />

        <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-5 sm:px-8 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="flex items-center gap-2.5"
            >
              <span className="h-2 w-2 bg-flame-500" />
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-flame-400">
                Opérateur multiénergie · Lomé, Togo
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="mt-5 font-display text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl"
            >
              Votre partenaire <span className="text-gradient-flame">énergétique</span> de confiance
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mt-6 max-w-lg text-lg leading-relaxed text-slate-300"
            >
              Importation, stockage et distribution de propane, butane, solaire et hydroélectrique — un
              approvisionnement <span className="font-semibold text-white">fiable, sécurisé et compétitif</span>{" "}
              pour les marchés locaux et régionaux.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/nos-energies"
                className="clip-cut group inline-flex items-center gap-2 bg-gradient-to-r from-flame-400 to-flame-600 px-7 py-3.5 text-sm font-bold text-navy-950 shadow-xl shadow-flame-600/20 transition-all hover:brightness-105"
              >
                Découvrir nos énergies
                <Icon name="ArrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 border border-white/25 px-7 py-3.5 text-sm font-semibold text-white transition-all hover:bg-white/10"
              >
                Nous contacter
                <Icon name="ArrowUpRight" size={15} />
              </Link>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative"
          >
            <div className="absolute -right-5 -top-5 -z-10 h-full w-full bg-gradient-to-br from-flame-400 to-gas-500 sm:-right-6 sm:-top-6" />
            <div className="overflow-hidden">
              <img
                src={images.heroTanker}
                alt="Terminal énergétique et navire-citerne"
                className="aspect-[4/5] w-full object-cover sm:aspect-[5/6]"
              />
            </div>
            <div className="clip-cut absolute -bottom-6 -left-6 hidden bg-navy-900 px-6 py-5 shadow-2xl sm:block">
              <p className="font-display text-2xl font-bold text-white">48h</p>
              <p className="mt-0.5 text-xs text-slate-400">Délai de réponse garanti</p>
            </div>
          </motion.div>
        </div>
      </section>

      <StatsBar />
      <Marquee />

      {/* SERVICES */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Nos activités"
            title="Ce que nous faisons"
            subtitle="Des expertises énergétiques complémentaires, de l'importation de gaz liquéfié au développement des énergies renouvelables."
            align="left"
          />

          <div className="mt-14 grid gap-7 md:grid-cols-3">
            <ServiceCard
              icon="Flame"
              title={services[0].title}
              tagline={services[0].tagline}
              description={services[0].description}
              image={images.heroTanker}
              delay={0}
            />
            <ServiceCard
              icon="Sun"
              title={services[1].title}
              tagline={services[1].tagline}
              description={services[1].description}
              image={images.solarField}
              delay={0.1}
            />
            <ServiceCard
              icon="Droplets"
              title={services[2].title}
              tagline={services[2].tagline}
              description={services[2].description}
              image={images.turbines}
              delay={0.2}
            />
          </div>

          <Reveal delay={0.3} className="mt-10 text-center">
            <Link
              to="/nos-energies"
              className="inline-flex items-center gap-2 clip-cut bg-navy-950 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-navy-800"
            >
              Voir toutes nos énergies
              <Icon name="ArrowRight" size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* PROCESS */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow="Notre chaîne de valeur"
            title="De l'importation à la distribution"
            subtitle="Une chaîne logistique intégrée et maîtrisée de bout en bout, connectée à la centrale électrique KEKELI."
          />

          <div className="relative mt-16 grid gap-10 md:grid-cols-4">
            <div className="absolute top-8 hidden h-px w-full bg-gradient-to-r from-transparent via-slate-300 to-transparent md:block" />
            {process.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.12}>
                <div className="relative flex flex-col items-center text-center md:items-start md:text-left">
                  <span className="relative z-10 flex h-16 w-16 items-center justify-center rounded-xl bg-navy-950 text-white shadow-xl">
                    <Icon name={step.icon as any} size={26} className="text-flame-400" />
                  </span>
                  <span className="mt-5 font-display text-xs font-bold uppercase tracking-widest text-flame-600">
                    Étape {step.step}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold text-navy-950">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{step.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT SPLIT */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <AboutSplit
            eyebrow="Qui sommes-nous"
            title="Le partenaire énergétique de référence en Afrique de l'Ouest"
            paragraphs={[
              "Power & Gas Storage SA construit une infrastructure intégrée — du terminal portuaire au client final — pour garantir un approvisionnement fiable, sécurisé et compétitif.",
              "Basée à Lomé, PGS combine gaz liquéfié et énergies renouvelables pour devenir le premier opérateur multiénergie intégré de la région.",
            ]}
            image={images.electrician}
            badge={{ value: "9 600 m³", label: "Capacité totale de stockage" }}
            miniStats={[
              { value: "16", label: "Réservoirs de 600 m³" },
              { value: "48h", label: "Délai de réponse garanti" },
              { value: "3", label: "Filières énergétiques" },
              { value: "1", label: "Partenariat KEKELI" },
            ]}
            ctaLabel="Découvrir notre histoire"
            ctaTo="/a-propos"
          />
        </div>
      </section>

      {/* NEWS */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Nos actualités" title="Dernières publications" align="left" />
          {news.length > 0 && (
            <div className="mt-14 grid gap-6 sm:grid-cols-2">
              <NewsCard image={images.heroTanker} date={news[0].date} title={news[0].title} desc={news[0].description} />
              {news[1] && (
                <NewsCard image={images.port} date={news[1].date} title={news[1].title} desc={news[1].description} delay={0.1} />
              )}
            </div>
          )}
          <Reveal delay={0.2} className="mt-10 text-center">
            <Link
              to="/bon-plan"
              className="inline-flex items-center gap-2 clip-cut border border-navy-950 px-6 py-3 text-sm font-semibold text-navy-950 transition-colors hover:bg-navy-950 hover:text-white"
            >
Découvrir nos bons plans
              <Icon name="ArrowRight" size={15} />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* HIGHLIGHTS / RÉALISATIONS */}
      <HighlightsSection />

      {/* VALUES */}
      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Nos valeurs" title="Les principes qui guident chacune de nos actions" />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
            {values.map((value, i) => (
              <Reveal key={value.title} delay={i * 0.08}>
                <div className="group h-full rounded-xl border border-slate-200 bg-slate-50 p-7 transition-all hover:-translate-y-1 hover:border-flame-300 hover:shadow-xl">
                  <span className="flex h-12 w-12 items-center justify-center bg-navy-950 transition-colors group-hover:bg-flame-500">
                    <Icon name={value.icon as any} size={22} className="text-flame-400 group-hover:text-navy-950" />
                  </span>
                  <h3 className="mt-5 font-display font-bold text-navy-950">{value.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">{value.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden py-28">
        <img src={images.sunsetMountains} alt="" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/95 via-navy-950/85 to-flame-700/30" />

        <div className="relative mx-auto max-w-4xl px-5 text-center sm:px-8">
          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-flame-400 backdrop-blur-md">
              <Icon name="CalendarClock" size={13} />
              Réponse garantie sous 48 heures
            </span>
            <h2 className="mt-6 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl">
              Un projet énergétique ? Parlons-en.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-lg text-slate-300">
              Approvisionnement propane, partenariat énergétique, projet solaire ou hydroélectrique — notre
              équipe vous répond sous 48 heures.
            </p>
            <Link
              to="/contact"
              className="group mt-9 inline-flex items-center gap-2 clip-cut bg-gradient-to-r from-flame-400 to-flame-600 px-8 py-4 text-sm font-bold uppercase tracking-wide text-navy-950 shadow-xl shadow-flame-600/25 transition-all hover:brightness-105"
            >
              Démarrer une demande
              <Icon name="ArrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
