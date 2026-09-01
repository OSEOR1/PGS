import { AnimatePresence, motion } from "framer-motion";
import { type FormEvent, useEffect, useRef, useState } from "react";
import { Icon } from "../components/Icon";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { images } from "../data/images";
import { benefits, contact, jobDepartments } from "../data/site";
import { publicGet, submitApplication } from "../lib/api";

const steps = [
  { title: "Candidature", desc: "Envoyez votre CV et lettre de motivation à notre équipe RH.", icon: "FileText" as const },
  { title: "Entretien", desc: "Échange avec les équipes opérationnelles et RH pour évaluer l'adéquation.", icon: "Users" as const },
  { title: "Évaluation technique", desc: "Selon le poste, une mise en situation ou un test technique.", icon: "Gauge" as const },
  { title: "Intégration", desc: "Un parcours d'accueil et de formation HSE dès votre arrivée.", icon: "ShieldCheck" as const },
];

interface JobPosting {
  id: number;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
}

export function Carriere() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);
  const [fileName, setFileName] = useState("");
  const [jobs, setJobs] = useState<JobPosting[]>([]);
  const [department, setDepartment] = useState("");
  const [position, setPosition] = useState("");
  const formSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    publicGet<JobPosting[]>("/jobs")
      .then(setJobs)
      .catch(() => setJobs([]));
  }, []);

  function handlePostuler(job: JobPosting) {
    setDepartment(job.department);
    setPosition(job.title);
    formSectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const formData = new FormData(e.currentTarget);
    try {
      await submitApplication(formData);
      setStatus("sent");
    } catch {
      setError("Une erreur est survenue lors de l'envoi. Merci de réessayer.");
      setStatus("idle");
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Carrière"
        title="Construisez votre carrière au cœur de l'énergie"
        subtitle="Rejoignez une entreprise en pleine croissance qui façonne l'avenir énergétique de l'Afrique de l'Ouest."
        image={images.office}
        crumb="Carrière"
      />

      {/* OPEN POSITIONS */}
      {jobs.length > 0 && (
        <section className="bg-slate-50 py-24">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <SectionHeading eyebrow="Nos offres" title="Postes ouverts actuellement" align="left" />
            <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {jobs.map((job, i) => (
                <Reveal key={job.id} delay={i * 0.06}>
                  <div className="flex h-full flex-col rounded-xl border border-slate-200 bg-white p-7">
                    <span className="inline-flex w-fit items-center gap-1.5 bg-flame-500/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-flame-600">
                      {job.department}
                    </span>
                    <h3 className="mt-4 font-display text-lg font-bold text-navy-950">{job.title}</h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{job.description}</p>
                    <div className="mt-4 flex items-center gap-4 text-xs font-semibold text-slate-500">
                      <span className="flex items-center gap-1.5">
                        <Icon name="MapPin" size={13} />
                        {job.location}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Icon name="Clock" size={13} />
                        {job.type}
                      </span>
                    </div>
                    <button
                      onClick={() => handlePostuler(job)}
                      className="group mt-5 inline-flex items-center gap-2 self-start text-sm font-bold text-flame-600 hover:underline"
                    >
                      Postuler à ce poste
                      <Icon name="ArrowRight" size={14} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* APPLICATION FORM */}
      <section ref={formSectionRef} className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Postuler" title="Envoyez-nous votre candidature" />
          <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal direction="left">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-8 shadow-xl sm:p-10">
                <h3 className="font-display text-2xl font-bold text-navy-950">Formulaire de candidature</h3>
                <p className="mt-2 text-sm text-slate-600">
                  Que vous répondiez à une offre précise ou souhaitiez déposer une candidature spontanée, remplissez
                  ce formulaire et notre équipe RH reviendra vers vous sous {contact.responseTime.toLowerCase()}.
                </p>

                <AnimatePresence mode="wait">
                  {status === "sent" ? (
                    <motion.div
                      key="sent"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mt-10 flex flex-col items-center gap-4 py-10 text-center"
                    >
                      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100">
                        <Icon name="CheckCircle2" size={32} className="text-emerald-600" />
                      </span>
                      <div>
                        <p className="font-display text-lg font-bold text-navy-950">Candidature envoyée !</p>
                        <p className="mt-1 text-sm text-slate-600">
                          Merci pour votre intérêt. Notre équipe RH étudiera votre profil et reviendra vers vous
                          sous {contact.responseTime.toLowerCase()}.
                        </p>
                      </div>
                      <button
                        onClick={() => {
                          setStatus("idle");
                          setFileName("");
                          setDepartment("");
                          setPosition("");
                        }}
                        className="mt-2 text-sm font-semibold text-flame-600 hover:underline"
                      >
                        Envoyer une autre candidature
                      </button>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="form"
                      initial={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      className="mt-8 space-y-5"
                    >
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Prénom" name="firstName" placeholder="Jean" required />
                        <Field label="Nom" name="lastName" placeholder="Dupont" required />
                      </div>
                      <div className="grid gap-5 sm:grid-cols-2">
                        <Field label="Email" name="email" type="email" placeholder="jean.dupont@email.com" required />
                        <Field label="Téléphone" name="phone" type="tel" placeholder="+228 00 00 00 00" required />
                      </div>

                      <label className="block">
                        <span className="mb-1.5 block text-sm font-medium text-slate-700">Domaine souhaité</span>
                        <select
                          name="department"
                          required
                          value={department}
                          onChange={(e) => setDepartment(e.target.value)}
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

                      <label className="block">
                        <span className="mb-1.5 block text-sm font-medium text-slate-700">Poste visé (optionnel)</span>
                        <input
                          name="position"
                          type="text"
                          value={position}
                          onChange={(e) => setPosition(e.target.value)}
                          placeholder="Ex : Technicien HSE"
                          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-flame-500 focus:ring-2 focus:ring-flame-500/20"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-sm font-medium text-slate-700">Message de motivation</span>
                        <textarea
                          name="message"
                          required
                          rows={5}
                          placeholder="Présentez-vous et expliquez ce qui vous motive à rejoindre PGS…"
                          className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-flame-500 focus:ring-2 focus:ring-flame-500/20"
                        />
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-sm font-medium text-slate-700">CV (PDF, obligatoire)</span>
                        <div className="relative flex items-center gap-3 rounded-xl border border-dashed border-slate-300 bg-white px-4 py-3 text-sm text-slate-500 transition-colors hover:border-flame-500">
                          <Icon name="FileText" size={16} className="shrink-0 text-slate-400" />
                          <span className="truncate">{fileName || "Choisir un fichier…"}</span>
                          <input
                            name="cv"
                            type="file"
                            accept="application/pdf"
                            required
                            onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
                            className="absolute inset-0 cursor-pointer opacity-0"
                          />
                        </div>
                      </label>

                      {error && (
                        <p className="flex items-center gap-2 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                          <Icon name="XCircle" size={16} />
                          {error}
                        </p>
                      )}

                      <button
                        type="submit"
                        disabled={status === "sending"}
                        className="group inline-flex w-full items-center justify-center gap-2 clip-cut bg-gradient-to-r from-flame-400 to-flame-600 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-navy-950 shadow-lg shadow-flame-600/25 transition-all hover:brightness-105 disabled:opacity-70 sm:w-auto"
                      >
                        {status === "sending" ? (
                          <>
                            <Icon name="Clock" size={16} className="animate-spin" />
                            Envoi en cours…
                          </>
                        ) : (
                          <>
                            Envoyer ma candidature
                            <Icon name="Send" size={15} className="transition-transform group-hover:translate-x-1" />
                          </>
                        )}
                      </button>
                    </motion.form>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>

            <Reveal direction="right">
              <div className="h-full space-y-6">
                <div className="overflow-hidden rounded-xl shadow-xl">
                  <img src={images.meeting} alt="Équipe PGS" className="aspect-[4/3] w-full object-cover" />
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-7">
                  <h3 className="font-display font-bold text-navy-950">Une question sur le recrutement ?</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Notre équipe RH est disponible pour répondre à vos questions avant de postuler :
                  </p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-flame-600 hover:underline"
                  >
                    <Icon name="Mail" size={14} />
                    {contact.email}
                  </a>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* WHY JOIN */}
      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Pourquoi PGS" title="Une aventure humaine et industrielle" />
          <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((b, i) => (
              <Reveal key={b.title} delay={i * 0.08}>
                <div className="h-full rounded-xl border border-slate-200 bg-white p-7 transition-all hover:-translate-y-1 hover:border-flame-300 hover:shadow-xl">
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
      <section className="bg-white py-24">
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

function Field({
  label,
  name,
  type = "text",
  placeholder,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-sm font-medium text-slate-700">{label}</span>
      <input
        name={name}
        type={type}
        placeholder={placeholder}
        required={required}
        className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-flame-500 focus:ring-2 focus:ring-flame-500/20"
      />
    </label>
  );
}
