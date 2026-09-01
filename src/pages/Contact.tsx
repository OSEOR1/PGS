import { AnimatePresence, motion } from "framer-motion";
import { type FormEvent, useState } from "react";
import { Icon } from "../components/Icon";
import { PageHero } from "../components/PageHero";
import { Reveal } from "../components/Reveal";
import { images } from "../data/images";
import { contact, contactSubjects } from "../data/site";
import { submitContactMessage } from "../lib/api";

const infoCards = [
  { icon: "MapPin" as const, title: "Localisation", value: contact.city },
  { icon: "Mail" as const, title: "Email", value: contact.email },
  { icon: "Clock" as const, title: "Disponibilité", value: `${contact.hours} · ${contact.responseTime}` },
];

export function Contact() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");
  const [error, setError] = useState<string | null>(null);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    setError(null);
    const form = new FormData(e.currentTarget);
    try {
      await submitContactMessage({
        firstName: String(form.get("firstName")),
        lastName: String(form.get("lastName")),
        email: String(form.get("email")),
        phone: String(form.get("phone") ?? ""),
        subject: String(form.get("subject")),
        message: String(form.get("message")),
      });
      setStatus("sent");
    } catch {
      setError("Une erreur est survenue lors de l'envoi. Merci de réessayer.");
      setStatus("idle");
    }
  }

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Parlons de votre prochain projet énergétique"
        subtitle="Une question, une demande d'approvisionnement ou un partenariat ? Notre équipe vous répond sous 48 heures."
        image={images.cityBridges}
        crumb="Contact"
      />

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="grid gap-8 sm:grid-cols-3">
            {infoCards.map((card, i) => (
              <Reveal key={card.title} delay={i * 0.08}>
                <div className="flex items-start gap-4 rounded-xl border border-slate-200 bg-slate-50 p-6">
                  <span className="flex h-12 w-12 shrink-0 items-center justify-center bg-navy-950">
                    <Icon name={card.icon} size={20} className="text-flame-400" />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">{card.title}</p>
                    <p className="mt-1 font-display font-semibold text-navy-950">{card.value}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
            <Reveal direction="left">
              <div className="rounded-xl border border-slate-200 bg-white p-8 shadow-xl sm:p-10">
                <h2 className="font-display text-2xl font-bold text-navy-950">Envoyez-nous un message</h2>
                <p className="mt-2 text-sm text-slate-600">
                  Remplissez le formulaire ci-dessous, notre équipe reviendra vers vous sous 48 heures.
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
                        <p className="font-display text-lg font-bold text-navy-950">Message envoyé !</p>
                        <p className="mt-1 text-sm text-slate-600">
                          Merci pour votre demande. Notre équipe vous répondra sous 48 heures à l'adresse indiquée.
                        </p>
                      </div>
                      <button
                        onClick={() => setStatus("idle")}
                        className="mt-2 text-sm font-semibold text-flame-600 hover:underline"
                      >
                        Envoyer un autre message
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
                        <Field label="Téléphone" name="phone" type="tel" placeholder="+228 00 00 00 00" />
                      </div>

                      <label className="block">
                        <span className="mb-1.5 block text-sm font-medium text-slate-700">Objet de la demande</span>
                        <select
                          name="subject"
                          required
                          defaultValue=""
                          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors focus:border-flame-500 focus:ring-2 focus:ring-flame-500/20"
                        >
                          <option value="" disabled>
                            Sélectionnez un objet
                          </option>
                          {contactSubjects.map((s) => (
                            <option key={s} value={s}>
                              {s}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="block">
                        <span className="mb-1.5 block text-sm font-medium text-slate-700">Message</span>
                        <textarea
                          name="message"
                          required
                          rows={5}
                          placeholder="Décrivez votre demande en quelques lignes…"
                          className="w-full resize-none rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-flame-500 focus:ring-2 focus:ring-flame-500/20"
                        />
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
                            Envoyer le message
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
                  <img src={images.controlRoom} alt="Équipe PGS" className="aspect-[4/3] w-full object-cover" />
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-7">
                  <h3 className="font-display font-bold text-navy-950">Appels d'offres &amp; partenariats</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    Pour toute soumission liée à un appel d'offres, contactez directement :
                  </p>
                  <a
                    href={`mailto:${contact.tendersEmail}`}
                    className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-flame-600 hover:underline"
                  >
                    <Icon name="Mail" size={14} />
                    {contact.tendersEmail}
                  </a>
                </div>
              </div>
            </Reveal>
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
