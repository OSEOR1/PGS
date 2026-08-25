import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Icon } from "./Icon";

export function PageHero({
  eyebrow,
  title,
  subtitle,
  image,
  crumb,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  image: string;
  crumb: string;
}) {
  return (
    <section className="relative flex min-h-[52vh] items-end overflow-hidden pb-20 pt-28" style={{ clipPath: "polygon(0 0, 100% 0, 100% 92%, 0 100%)" }}>
      <motion.div
        initial={{ scale: 1.12 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="absolute inset-0"
      >
        <img src={image} alt="" className="h-full w-full object-cover" />
      </motion.div>
      <div className="absolute inset-0 bg-navy-950/78" />
      <div className="absolute inset-0 bg-gradient-to-t from-navy-950 via-navy-950/60 to-navy-950/50" />
      <div className="bg-noise absolute inset-0" />
      <div className="pointer-events-none absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-flame-600/25 to-transparent" />

      <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex items-center gap-2 text-xs font-medium text-slate-400"
        >
          <Link to="/" className="transition-colors hover:text-flame-400">
            Accueil
          </Link>
          <Icon name="ChevronRight" size={12} />
          <span className="text-slate-300">{crumb}</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mt-5 flex items-center gap-2.5"
        >
          <span className="h-2 w-2 bg-flame-500" />
          <span className="text-xs font-bold uppercase tracking-[0.2em] text-flame-400">{eyebrow}</span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-4 max-w-3xl font-display text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-5xl"
        >
          {title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-5 max-w-xl text-lg leading-relaxed text-slate-300"
        >
          {subtitle}
        </motion.p>
      </div>
    </section>
  );
}
