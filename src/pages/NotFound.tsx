import { Link } from "react-router-dom";
import { Icon } from "../components/Icon";
import { Reveal } from "../components/Reveal";

export function NotFound() {
  return (
    <section className="flex min-h-[100svh] items-center justify-center bg-navy-950 px-5 pt-20">
      <Reveal className="text-center">
        <span className="font-display text-8xl font-bold text-gradient-flame">404</span>
        <h1 className="mt-4 font-display text-2xl font-bold text-white">Page introuvable</h1>
        <p className="mx-auto mt-3 max-w-sm text-slate-400">
          La page que vous recherchez n'existe pas ou a été déplacée.
        </p>
        <Link
          to="/"
          className="group mt-8 inline-flex items-center gap-2 clip-cut bg-gradient-to-r from-flame-400 to-flame-600 px-7 py-3.5 text-sm font-bold uppercase tracking-wide text-navy-950"
        >
          Retour à l'accueil
          <Icon name="ArrowRight" size={16} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </section>
  );
}
