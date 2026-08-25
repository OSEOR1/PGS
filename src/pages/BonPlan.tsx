import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";
import { SectionHeading } from "../components/SectionHeading";
import { featuredOffer, zenCardOffers } from "../data/site";
import { images } from "../data/images";

export function BonPlan() {
  const [selectedOffer, setSelectedOffer] = useState<(typeof zenCardOffers)[number] | null>(null);
  const [rechargeOpen, setRechargeOpen] = useState(false);

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedOffer(null);
        setRechargeOpen(false);
      }
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, []);

  return (
    <>
      <section className="relative mt-20 overflow-hidden bg-navy-950 py-16 text-center text-white sm:py-20">
        <img src={images.heroTanker} alt="" className="absolute inset-0 h-full w-full object-cover opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#25245f]/80 to-[#111039]/95" />
        <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.28em] text-flame-400">BON PLAN</p>
          <h1 className="mt-5 font-display text-4xl font-bold leading-tight sm:text-5xl">Bons Plans <span className="text-flame-400">&amp;</span> ZenCard</h1>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-200">Offres spéciales, promotions et avantages exclusifs sélectionnés pour vous.</p>
          <button type="button" onClick={() => setRechargeOpen(true)} className="mt-7 inline-flex items-center gap-3 rounded-full bg-flame-500 px-8 py-3 text-xs font-bold text-white shadow-[0_0_0_7px_rgba(220,154,25,0.18)] transition-transform hover:scale-105">
            <Icon name="Building2" size={18} />
            Recharger ma ZenCard
          </button>
          <div className="mx-auto mt-10 flex max-w-md items-center justify-center gap-8 sm:gap-14">
            <div><p className="font-display text-3xl font-bold">9</p><p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-slate-300">Offres actives</p></div>
            <span className="h-12 w-px bg-white/20" />
            <div><p className="font-display text-2xl font-bold text-flame-400">ZenCard</p><p className="mt-1 text-[9px] font-semibold uppercase tracking-wider text-slate-300">Votre carte avantages</p></div>
          </div>
        </div>
      </section>

      <section className="bg-[#f6f7fb] py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <SectionHeading eyebrow="Offres & Promotions" title="Nos bons plans du moment" align="center" />

          <div className="mx-auto mt-8 grid max-w-5xl grid-cols-4 gap-2 sm:gap-3">
            {zenCardOffers.map((offer, index) => (
              <Reveal key={offer.title} delay={index * 0.06}>
                <article
                  className="group cursor-zoom-in overflow-hidden rounded-md border border-slate-200 bg-white transition-transform duration-300 hover:-translate-y-1"
                  onClick={() => setSelectedOffer(offer)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") setSelectedOffer(offer);
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Agrandir ${offer.title}`}
                >
                  <div className="relative aspect-[0.76] overflow-hidden bg-slate-100">
                    <img
                      src={offer.image}
                      alt={`ZenCard - ${offer.title}`}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 bg-flame-400 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-navy-950">
                      ZenCard
                    </span>
                    <span className="absolute bottom-4 right-4 flex h-9 w-9 items-center justify-center bg-white/90 text-navy-950">
                      <Icon name="ExternalLink" size={16} />
                    </span>
                  </div>
                  <p className="truncate px-2 py-2 text-[8px] text-[#29246d]">ZenCard — {offer.title} <span className="float-right">›</span></p>
                </article>
              </Reveal>
            ))}
            <Reveal delay={0.1}>
              <article className="h-full rounded-md border border-slate-200 bg-white p-3 text-left sm:p-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-50 text-amber-500"><Icon name="Sparkles" size={14} /></div>
                <span className="mt-3 inline-flex bg-flame-400 px-2 py-1 text-[7px] font-bold uppercase text-navy-950">Bon plan</span>
                <h3 className="mt-2 text-[9px] font-bold leading-tight text-navy-950">{featuredOffer.title}</h3>
                <p className="mt-2 line-clamp-5 text-[8px] leading-relaxed text-slate-500">{featuredOffer.intro}</p>
                <Link to="/contact" className="mt-3 inline-flex items-center gap-1 text-[8px] font-bold text-[#29246d]">Voir le détail <Icon name="ArrowRight" size={9} /></Link>
              </article>
            </Reveal>
          </div>
        </div>
      </section>
      {selectedOffer && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/90 p-5" role="dialog" aria-modal="true" aria-label={selectedOffer.title} onClick={() => setSelectedOffer(null)}>
          <div className="relative max-h-[90vh] max-w-4xl" onClick={(event) => event.stopPropagation()}>
            <button type="button" onClick={() => setSelectedOffer(null)} className="absolute -right-2 -top-12 flex h-9 w-9 items-center justify-center bg-white text-navy-950" aria-label="Fermer">
              <Icon name="X" size={18} />
            </button>
            <img src={selectedOffer.image} alt={`ZenCard - ${selectedOffer.title}`} className="max-h-[85vh] w-auto object-contain" />
          </div>
        </div>
      )}
      {rechargeOpen && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-navy-950/75 p-5 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="recharge-title"
          onClick={() => setRechargeOpen(false)}
        >
          <div className="relative w-full max-w-lg rounded-[28px] bg-white px-7 py-10 text-center shadow-2xl sm:px-12">
            <button
              type="button"
              onClick={() => setRechargeOpen(false)}
              className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center text-slate-500 transition-colors hover:text-navy-950"
              aria-label="Fermer"
            >
              <Icon name="X" size={25} strokeWidth={1.5} />
            </button>
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-[22px] bg-[#d29d0d] shadow-[0_10px_25px_rgba(176,125,0,0.25)]">
              <span className="text-3xl" role="img" aria-label="Carte bancaire">💳</span>
            </div>
            <h2 id="recharge-title" className="mt-8 font-display text-2xl font-bold text-[#29289b] sm:text-3xl">Recharge ZenCard</h2>
            <p className="mt-2 text-base text-slate-500">Rechargez votre carte avantages en quelques clics.</p>
            <div className="mt-7 rounded-2xl border border-[#f2c64a] bg-[#fff8df] px-5 py-7 text-[#9d7416]">
              <p className="text-2xl" role="img" aria-label="Travaux en cours">🚧</p>
              <p className="mt-3 text-lg font-bold">Service bientôt disponible</p>
              <p className="mt-2 text-sm leading-relaxed">La recharge en ligne est en cours de déploiement.<br />Contactez-nous pour toute urgence.</p>
            </div>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link to="/contact" onClick={() => setRechargeOpen(false)} className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#29289b] px-7 py-3.5 text-sm font-bold text-white transition-colors hover:bg-[#202079]">
                <Icon name="Phone" size={16} />
                Nous contacter
              </Link>
              <button type="button" onClick={() => setRechargeOpen(false)} className="rounded-xl bg-slate-100 px-7 py-3.5 text-sm font-bold text-slate-500 transition-colors hover:bg-slate-200">Fermer</button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}