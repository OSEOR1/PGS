import { Link } from "react-router-dom";
import { Icon, type IconName } from "./Icon";
import { Reveal } from "./Reveal";

export function ServiceCard({
  icon,
  title,
  tagline,
  description,
  image,
  delay = 0,
}: {
  icon: IconName;
  title: string;
  tagline: string;
  description: string;
  image: string;
  delay?: number;
  accent?: "flame" | "gas";
}) {
  return (
    <Reveal delay={delay}>
      <Link
        to="/nos-energies"
        className="group relative flex h-full flex-col overflow-hidden border border-navy-950/10 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl"
      >
        <span className="absolute left-0 top-0 z-10 h-1 w-full origin-left scale-x-0 bg-gradient-to-r from-flame-400 to-flame-600 transition-transform duration-500 group-hover:scale-x-100" />

        <div className="relative h-48 overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-navy-950/10 to-transparent" />
          <span className="clip-cut absolute left-0 top-0 flex h-14 w-14 items-center justify-center bg-navy-950">
            <Icon name={icon} size={22} className="text-flame-500" strokeWidth={2} />
          </span>
          <span className="absolute right-4 top-4 bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-navy-950">
            {tagline}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6">
          <h3 className="font-display text-xl font-bold text-navy-950">{title}</h3>
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-slate-600">{description}</p>
          <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-bold text-flame-600">
            En savoir plus
            <Icon name="ArrowRight" size={15} className="transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </Link>
    </Reveal>
  );
}
