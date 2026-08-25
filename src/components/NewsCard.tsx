import { Reveal } from "./Reveal";

export function NewsCard({
  image,
  date,
  title,
  desc,
  delay = 0,
}: {
  image: string;
  date: string;
  title: string;
  desc: string;
  delay?: number;
}) {
  return (
    <Reveal delay={delay}>
      <article className="group h-full overflow-hidden border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:shadow-xl">
        <div className="relative overflow-hidden">
          <img
            src={image}
            alt={title}
            className="h-52 w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <span className="clip-cut absolute left-0 top-0 bg-flame-500 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-navy-950">
            Actualité
          </span>
        </div>
        <div className="p-6">
          <span className="text-xs font-semibold text-slate-400">{date}</span>
          <h3 className="mt-2 font-display text-lg font-bold leading-snug text-navy-950">{title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">{desc}</p>
        </div>
      </article>
    </Reveal>
  );
}
