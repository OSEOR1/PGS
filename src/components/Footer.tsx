import { Link } from "react-router-dom";
import { contact, nav } from "../data/site";
import { Icon } from "./Icon";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-navy-950">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
          <div>
            <Link to="/" className="flex items-center gap-3">
              <span className="clip-cut flex h-10 w-10 items-center justify-center bg-flame-500">
                <Icon name="Flame" size={18} className="text-navy-950" />
              </span>
              <span className="font-display text-lg font-bold text-white">PGS</span>
            </Link>
            <p className="mt-4 text-xs font-bold uppercase tracking-widest text-flame-400">
              Opérateur multiénergie
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              Power &amp; Gas Storage SA — Bureau basé à Lomé, Togo. Importation, stockage et distribution de
              propane, butane, et développement de projets solaires et hydroélectriques.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-flame-400">Navigation</h3>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="text-sm text-slate-400 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-flame-400">Opportunités</h3>
            <ul className="mt-5 space-y-3">
              <li>
                <Link to="/bon-plan" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Bons Plans &amp; ZenCard
                </Link>
              </li>
              <li>
                <Link to="/carriere" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Offres d'emploi
                </Link>
              </li>
              <li>
                <Link to="/carriere" className="text-sm text-slate-400 transition-colors hover:text-white">
                  Candidature spontanée
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-bold uppercase tracking-widest text-flame-400">Contact</h3>
            <ul className="mt-5 space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2.5">
                <Icon name="MapPin" size={15} className="mt-0.5 shrink-0 text-flame-500" /> {contact.city}
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="Mail" size={15} className="mt-0.5 shrink-0 text-flame-500" /> {contact.email}
              </li>
              <li className="flex items-start gap-2.5">
                <Icon name="Clock" size={15} className="mt-0.5 shrink-0 text-flame-500" /> {contact.hours}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row">
          <p className="text-xs text-slate-500">
            © {new Date().getFullYear()} Power &amp; Gas Storage SA. Tous droits réservés.
          </p>
          <p className="text-xs text-slate-500">Opérateur multiénergie · Afrique de l'Ouest</p>
        </div>
      </div>
    </footer>
  );
}
