import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ChevronLeft, ChevronRight, Construction, CreditCard, Lightbulb, Phone, X, ZoomIn } from "lucide-react";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { featuredOffer, zenCardOffers } from "../data/site";
import { images } from "../data/images";
import { type BonPlanCard, type BonPlanContent, type BonPlanPoster, useBonPlan } from "../lib/bonplan";

/*
 * « Bons Plans & ZenCard » : même mise en page que la page de Kapi Consult (bandeau avec compteur,
 * affiches avec visionneuse, cartes « bon plan », fenêtre ZenCard), aux couleurs de PGS.
 */

// Contenu local, affiché tant que l'API Bon Plan du groupe n'est pas configurée ou ne répond pas.
const LOCAL: BonPlanContent = {
  posters: zenCardOffers.map((o) => ({ id: o.image, title: `ZenCard — ${o.title}`, image: o.image, badge: "ZenCard", url: null })),
  cards: [
    {
      id: "featured",
      title: featuredOffer.title,
      text: featuredOffer.intro,
      image: null,
      badge: "Bon plan",
      url: "/contact",
      linkLabel: null,
    },
  ],
};

/** Ferme sur Échap et bloque le défilement de la page tant qu'une fenêtre est ouverte. */
function useModal(onClose: () => void, onKey?: (e: KeyboardEvent) => void) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      onKey?.(e);
    };
    window.addEventListener("keydown", handler);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", handler);
      document.body.style.overflow = "";
    };
  }, [onClose, onKey]);
}

function RechargeDialog({ onClose }: { onClose: () => void }) {
  useModal(onClose);
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/80 p-5 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="recharge-title"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="relative w-full max-w-md rounded-md bg-white px-7 pb-8 pt-10 text-center shadow-2xl sm:px-9">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full text-slate-500 transition-colors hover:bg-slate-100 hover:text-navy-950"
          aria-label="Fermer"
        >
          <X size={20} />
        </button>
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-flame-400/20 text-flame-600">
          <CreditCard size={30} />
        </div>
        <h2 id="recharge-title" className="mt-5 font-display text-2xl font-bold text-navy-950">Recharge ZenCard</h2>
        <p className="mt-1.5 text-slate-500">Rechargez votre carte avantages en quelques clics.</p>
        <div className="mt-6 flex items-start gap-3 rounded-md bg-flame-400/15 px-4 py-3.5 text-left text-[#9a4a06]">
          <Construction size={22} className="mt-0.5 shrink-0" />
          <div>
            <b className="block">Service bientôt disponible</b>
            <span className="text-sm">La recharge en ligne est en cours de déploiement. Contactez-nous pour toute urgence.</span>
          </div>
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            to="/contact"
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded-md bg-navy-950 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-navy-800"
          >
            <Phone size={16} />
            Nous contacter
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md border-2 border-navy-950 px-6 py-3 text-sm font-bold text-navy-950 transition-colors hover:bg-navy-950 hover:text-white"
          >
            Fermer
          </button>
        </div>
      </div>
    </div>
  );
}

function Viewer({
  items,
  index,
  onClose,
  onMove,
}: {
  items: BonPlanPoster[];
  index: number;
  onClose: () => void;
  onMove: (step: number) => void;
}) {
  const keys = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") onMove(1);
      if (e.key === "ArrowLeft") onMove(-1);
    },
    [onMove],
  );
  useModal(onClose, keys);
  const item = items[index];
  const nav = "fixed top-1/2 z-[61] flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-flame-500";
  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/92 p-5"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <button type="button" onClick={onClose} className="fixed right-5 top-24 z-[61] flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white transition-colors hover:bg-flame-500" aria-label="Fermer">
        <X size={22} />
      </button>
      {items.length > 1 && (
        <button type="button" onClick={() => onMove(-1)} className={`${nav} left-3 sm:left-6`} aria-label="Affiche précédente">
          <ChevronLeft size={26} />
        </button>
      )}
      <figure className="max-w-[min(640px,92vw)] text-center">
        <img src={item.image} alt={item.title} className="mx-auto max-h-[78vh] w-auto rounded-md" />
        <figcaption className="mt-3.5 font-display font-semibold text-white">
          {item.title}
          <small className="block text-sm font-normal text-white/60">
            {index + 1} / {items.length}
          </small>
        </figcaption>
      </figure>
      {items.length > 1 && (
        <button type="button" onClick={() => onMove(1)} className={`${nav} right-3 sm:right-6`} aria-label="Affiche suivante">
          <ChevronRight size={26} />
        </button>
      )}
    </div>
  );
}

function OfferCard({ card }: { card: BonPlanCard }) {
  const linkClass = "mt-4 inline-flex items-center gap-2 text-sm font-bold text-navy-950 transition-colors hover:text-flame-600";
  return (
    <article className="h-full rounded-md border-t-4 border-transparent bg-white p-7 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-flame-500">
      <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-md bg-flame-400/20 text-flame-600">
        <Lightbulb size={26} />
      </div>
      {card.badge && <span className="inline-flex rounded-full bg-flame-500 px-3 py-1 text-xs font-bold text-navy-950">{card.badge}</span>}
      <h3 className="mt-3 font-display text-lg font-bold leading-snug text-navy-950">{card.title}</h3>
      {card.text && <p className="mt-2 line-clamp-3 text-[15px] leading-relaxed text-slate-600">{card.text}</p>}
      {card.url &&
        (card.url.startsWith("/") ? (
          <Link to={card.url} className={linkClass}>
            Voir le détail <ArrowRight size={15} />
          </Link>
        ) : (
          <a href={card.url} target="_blank" rel="noopener noreferrer" className={linkClass}>
            Voir le détail <ArrowRight size={15} />
          </a>
        ))}
    </article>
  );
}

export function BonPlan() {
  // Layout set in the Bon Plan admin (texts: null = this site's own text).
  const { posters, cards: allCards, loading, page } = useBonPlan(LOCAL);
  const cards = page.showCards ? allCards : [];
  const t = page.texts;
  const [view, setView] = useState<number | null>(null);
  const [rechargeOpen, setRechargeOpen] = useState(false);
  const closeView = useCallback(() => setView(null), []);
  const closeRecharge = useCallback(() => setRechargeOpen(false), []);
  const move = useCallback(
    (step: number) => setView((i) => (i === null ? i : (i + step + posters.length) % posters.length)),
    [posters.length],
  );

  return (
    <>
      <section className="relative mt-20 overflow-hidden bg-navy-950 py-16 text-center text-white sm:py-20">
        <img src={images.heroTanker} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/70 to-navy-950/95" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-flame-400">{t.heroEyebrow ?? "Bon plan"}</p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">
            {t.heroTitle ?? (
              <>
                Bons Plans <span className="text-flame-400">&amp;</span> ZenCard
              </>
            )}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200">{t.heroText ?? "Offres spéciales, promotions et avantages exclusifs sélectionnés pour vous."}</p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-x-10 gap-y-6">
            {page.showZencardButton && (
            <button
              type="button"
              onClick={() => setRechargeOpen(true)}
              className="inline-flex items-center gap-3 rounded-md bg-flame-500 px-7 py-3.5 text-sm font-bold text-navy-950 transition-colors hover:bg-flame-400"
            >
              <CreditCard size={18} />
              {t.buttonLabel ?? "Recharger ma ZenCard"}
            </button>
            )}
            {page.showCounter && (
            <div className="flex items-center gap-8">
              <div>
                <p className="font-display text-3xl font-bold">{loading ? "…" : posters.length + cards.length}</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">Offres actives</p>
              </div>
              <span className="h-10 w-px bg-white/20" />
              <div>
                <p className="font-display text-3xl font-bold text-flame-400">ZenCard</p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-wider text-slate-300">Votre carte avantages</p>
              </div>
            </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#f6f7fb] py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading
            eyebrow={t.sectionEyebrow ?? "Offres & Promotions"}
            title={t.sectionTitle ?? "Nos bons plans du moment"}
            align="center"
          />

          <div className={`mt-10 grid grid-cols-2 gap-3.5 sm:gap-6 ${page.columns === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
            {loading
              ? Array.from({ length: 4 }, (_, i) => <div key={i} className="aspect-[3/4] animate-pulse rounded-md bg-slate-200" />)
              : posters.map((offer, i) => (
                  <Reveal key={offer.id} delay={(i % 4) * 0.06}>
                    <button
                      type="button"
                      onClick={() => setView(i)}
                      className="group block h-full w-full overflow-hidden rounded-md bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
                      aria-label={`Agrandir : ${offer.title}`}
                    >
                      <div className="relative aspect-[3/4] overflow-hidden bg-slate-100">
                        <img src={offer.image} alt={offer.title} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105" />
                        <span className="absolute left-2.5 top-2.5 rounded-full bg-flame-500 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-navy-950 sm:left-4 sm:top-4 sm:px-3.5 sm:text-xs">
                          {offer.badge || "ZenCard"}
                        </span>
                        <span className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-navy-950 opacity-0 transition-opacity group-hover:opacity-100">
                          <ZoomIn size={18} />
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2.5 px-3.5 py-3 sm:px-4.5 sm:py-3.5">
                        <b className="font-display text-[13px] font-semibold leading-snug text-navy-950 sm:text-[14.5px]">{offer.title}</b>
                        <ArrowRight size={16} className="shrink-0 text-flame-600" />
                      </div>
                    </button>
                  </Reveal>
                ))}
          </div>

          {cards.length > 0 && (
            <div className="mt-8 grid gap-6 md:grid-cols-2">
              {cards.map((card) => (
                <Reveal key={card.id}>
                  <OfferCard card={card} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>

      {rechargeOpen && <RechargeDialog onClose={closeRecharge} />}
      {view !== null && posters[view] && <Viewer items={posters} index={view} onClose={closeView} onMove={move} />}
    </>
  );
}
