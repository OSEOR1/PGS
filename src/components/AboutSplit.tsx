import { Link } from "react-router-dom";
import { Icon } from "./Icon";
import { Reveal } from "./Reveal";

export function AboutSplit({
  eyebrow,
  title,
  paragraphs,
  image,
  badge,
  miniStats,
  ctaLabel,
  ctaTo,
}: {
  eyebrow: string;
  title: string;
  paragraphs: string[];
  image: string;
  badge: { value: string; label: string };
  miniStats: { value: string; label: string }[];
  ctaLabel: string;
  ctaTo: string;
}) {
  return (
    <div className="grid items-center gap-16 lg:grid-cols-2">
      <Reveal direction="left">
        <div className="relative">
          <div className="absolute -bottom-5 -left-5 -z-10 h-full w-full bg-gradient-to-br from-flame-400 to-flame-600 sm:-bottom-6 sm:-left-6" />
          <div className="overflow-hidden">
            <img src={image} alt={title} className="aspect-[4/3] w-full object-cover" />
          </div>
        </div>
        <div className="mt-8 flex items-center gap-4">
          <span className="font-display text-3xl font-bold text-navy-950">{badge.value}</span>
          <span className="h-8 w-px bg-slate-300" />
          <span className="text-sm text-slate-500">{badge.label}</span>
        </div>
      </Reveal>

      <Reveal direction="right">
        <span className="flex items-center gap-2.5">
          <span className="h-2 w-2 bg-flame-500" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-flame-600">{eyebrow}</span>
        </span>
        <h2 className="mt-4 font-display text-3xl font-bold leading-tight tracking-tight text-navy-950 sm:text-4xl">
          {title}
        </h2>
        {paragraphs.map((p, i) => (
          <p key={i} className={`text-slate-600 leading-relaxed ${i === 0 ? "mt-5 text-lg" : "mt-4"}`}>
            {p}
          </p>
        ))}

        <div className="mt-8 grid grid-cols-2 gap-5">
          {miniStats.map((s) => (
            <div key={s.label} className="border-l-2 border-flame-500 pl-4">
              <p className="font-display text-2xl font-bold text-navy-950">{s.value}</p>
              <p className="mt-0.5 text-xs text-slate-500">{s.label}</p>
            </div>
          ))}
        </div>

        <Link
          to={ctaTo}
          className="clip-cut group mt-9 inline-flex items-center gap-2 bg-navy-950 px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-flame-600"
        >
          {ctaLabel}
          <Icon name="ArrowRight" size={15} className="transition-transform group-hover:translate-x-1" />
        </Link>
      </Reveal>
    </div>
  );
}
